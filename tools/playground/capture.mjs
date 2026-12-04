#!/usr/bin/env node
/* Records a real router into `--recording` for build.mjs to turn into a static site: the raw
 * server document per page (`docs/`), the unauthenticated login form the same way (`docs/login.html`
 * — its OWN context, no cookie from the session below), every `/luci-static/**` GET the pages
 * actually fetched plus the whole icons directory an overlay-driven state can pick from but a
 * container's own state never requested (`static/`), every distinct ubus call keyed by
 * `object.method(args)` (`rpc.json`, `lib.mjs`'s `requestKey`), the ACL-filtered menu (`menu.json`)
 * and the stand's own version info (`meta.json`). Talks to ONE owlab stand (`tools/lib/stands.mjs`),
 * never touches the built site.
 *
 * Needs a booted, installed owlab router (docs/development.md); CI's `playground` job runs it.
 *
 *   node tools/playground/capture.mjs [--recording DIR] [--pages FILE]
 */
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { parseArgs } from 'node:util';
import { stands, login, menuPaths, sealToRouter, requireStands, standStopped, StandDown, unreached } from '../lib/stands.mjs';
import {
	splitBatch, parseLsLines, waitForQuiet, drainReads, missingOverlayKeys,
	createActivityTracker, createGenerationGate, describePendingRequest, describePendingRequests,
} from './lib.mjs';
import { ROOT } from '../lib/root.mjs';
import { writeFile } from '../lib/util.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));

const { values: FLAGS } = parseArgs({ options: {
	help: { type: 'boolean', default: false },
	recording: { type: 'string', default: join(ROOT, '..', 'tmp/playground/recording') },
	pages: { type: 'string', default: join(HERE, 'pages.json') },
} });

if (FLAGS.help) {
	console.log('Usage: node tools/playground/capture.mjs [--recording DIR] [--pages FILE]');
	process.exit(0);
}

/* The stand this records from. Edit to capture a different one. */
const STAND_ID = 'owrt2512';
const OUT = FLAGS.recording;
const PAGES_FILE = FLAGS.pages;
/* A floor, not the wait: a load+settle window before `waitForQuiet` reads ubus
 * traffic, else a page whose lazy includes have not started reads as already quiet. */
const SETTLE_MS = 1400;
/* No same-origin request in flight for this long is "this page is done making the calls it's going
 * to make" — `waitForQuiet`/`createActivityTracker` below. Hard cap per page so a page that never
 * goes quiet fails loudly instead of hanging capture. Picked to be well past a poll tick; not itself
 * measured. */
const QUIET_MS = 750;
const QUIET_TIMEOUT_MS = 30000;
/* A response body read can neither resolve nor reject (one stalled ~148 s on a stand); `drain()`
 * stops waiting at this bound instead of hanging capture — `drainReads`, lib.mjs. An ubus read still
 * outstanding past it is a dropped poll tick, not a capture failure: `missingOverlayKeys` at the end
 * of the run is the actual proof the overlay's keys got captured, and a page whose `L.Poll` never
 * truly stalls asks the same call again on its next tick. */
const DRAIN_TIMEOUT_MS = 15000;
/* Playwright puts no clock on `page.evaluate`: a fetch inside one that a hung uhttpd never answers
 * held capture to the job's timeout. The page aborts it at this bound instead, the same 30 s each
 * navigation's response wait below gets. */
const FETCH_TIMEOUT_MS = 30000;

const pages = JSON.parse(readFileSync(PAGES_FILE, 'utf8'));
/* Read once here (not just inside `applyOverlay` at build time) so a key this stand never actually
 * answers is a capture-time failure naming the page it stalled on, not a build-time one three steps
 * removed from the router that produced — or failed to produce — it. */
const overlay = JSON.parse(readFileSync(join(HERE, 'overlay.json'), 'utf8'));

/* Best-effort: the theme's own package version is not reachable over ubus (no RPC object exposes
 * an installed package's version), only over the stand's shell. A failure here still leaves a
 * usable recording — the banner build.mjs writes from it just says "unknown" instead of a version. */
function themeVersion(standId) {
	try {
		const out = execFileSync('owlab', [ 'exec', standId, '--',
			'opkg list-installed luci-theme-footstrap 2>/dev/null || apk info -e -a luci-theme-footstrap 2>/dev/null' ],
		{ encoding: 'utf8', timeout: 60000 });
		const m = out.match(/luci-theme-footstrap\s*-\s*([^\s]+)|luci-theme-footstrap-([^\s]+)/);
		return (m && (m[1] || m[2])) || 'unknown';
	} catch (e) {
		return 'unknown';
	}
}

/* uhttpd serves the docroot with no directory index turned on (no uci-defaults here or upstream
 * enables `Options +Indexes`), so a GET on `/luci-static/resources/icons/` itself 404s — the
 * router's own shell is the only place left that can enumerate it. Same `owlab exec` shape as
 * `themeVersion()` above, but loud on failure: a directory this cannot list is a directory whose
 * files silently stay unrecorded, which is the exact bug this function exists to close. */
function listStaticDir(standId, dir) {
	try {
		const out = execFileSync('owlab', [ 'exec', standId, '--', 'ls', '-1', `/www/luci-static/${dir}` ],
			{ encoding: 'utf8', timeout: 60000 });
		return parseLsLines(out);
	} catch (e) {
		/* an exec that never returns, one the daemon refuses (the container paused, stopped or gone;
		 * `owlab exec` passes docker's stderr through), or one its container's stop cut short is the
		 * stand, as in anchor-check.mjs's sh(); a failed `ls` stays loud */
		const refused = String(e.stderr || '').match(/^Error response from daemon.*$/m);
		if (e.code === 'ETIMEDOUT')
			throw new StandDown(`${standId}: owlab exec did not return in 60 s — the stand, not the theme`);
		if (refused)
			throw new StandDown(`${standId}: ${refused[0]} — the stand, not the theme`);
		if (standStopped(standId))
			throw new StandDown(`${standId}: the router stopped during owlab exec — the stand, not the theme`);
		throw new Error(`playground/capture: could not list /www/luci-static/${dir} on ${standId}: ${e.message}`);
	}
}

/* What `page.evaluate` rethrows when a fetch inside it got no answer, as measured against a hung
 * and a reset socket: Chromium's network failure, the timeout signal on the request, and the abort
 * that signal puts on a body still arriving. `unreached` reads navigation errors only. Anything
 * else (a menu that is not JSON) is a bug and keeps its stack. */
const NO_FETCH = /^page\.evaluate: (TypeError: Failed to fetch|TimeoutError: signal timed out|AbortError: )/;
const fetchCause = (e) => String(e.message).split('\n')[0].replace(/^page\.evaluate: /, '');
const unfetched = (e, id, url) => (e && NO_FETCH.test(String(e.message)))
	? new StandDown(`${id}: ${url} did not answer (${fetchCause(e)}) — the stand, not the theme`) : e;

/* Whether uhttpd answers at all, asked from node for a file it serves from disk (the one
 * tools/ci-stand-state.sh asks for), any status counting. A page that never goes quiet, or a body
 * read that failed, is the stand's only when this is silent too: a template of the theme that
 * holds LuCI's handlers busy leaves uhttpd's files answering, a paused or hung stand does not. */
const answers = (origin) => fetch(`${origin}/luci-static/resources/luci.js`,
	{ method: 'HEAD', signal: AbortSignal.timeout(10000) }).then(() => true, () => false);

async function main() {
	const [ stand ] = requireStands(stands(STAND_ID), 'playground/capture');
	const origin = new URL(stand.base).origin;
	function isSameOrigin(url) {
		try { return new URL(url).origin === origin; } catch (e) { return false; }
	}

	const browser = await chromium.launch();

	/* Keyed by lib.mjs's requestKey: the LAST response for a given call wins, which is also what a
	 * live page would show if it made the same call twice (a poll tick, a re-render). Declared here,
	 * ahead of login, so the SAME set/file tree also catches the static assets the login page's own
	 * <head> loads (luci.js, the theme's CSS) — recorded once, not twice, if the logged-in pages
	 * below happen to load them again. */
	const rpc = {};
	const staticSeen = new Set();

	/* Playwright never awaits a route handler for the caller, so a recording still in flight at the
	 * next `goto` or `browser.close()` would fail unseen and drop its data. `track` files the
	 * promise here; `drain` runs before every navigation or close and decides what a rejected read
	 * is worth. */
	let pending = [];
	function track(label, promise) {
		promise.catch(() => {}); /* drain() below decides what a rejection means; this only stops
			node's unhandled-rejection warning from firing before drain gets to look at it */
		pending.push([ label, promise ]);
	}
	/* `drainReads` (lib.mjs) never throws by itself; the policy lives here because only capture.mjs
	 * knows what a read WAS. An ubus POST's label always starts "POST " (`describePendingRequest`,
	 * used at both call sites below — a GET, static or the document, never does), so a lost or a
	 * failed ubus read is dropped rather than fatal: `missingOverlayKeys` at the end of the run is
	 * the actual correctness check for what the overlay needs. A document or static-asset read still
	 * throws — nothing else re-fetches it if this read was the only place it gets recorded. */
	const UBUS_LABEL_RE = /^POST /;
	async function drain(phase) {
		const batch = pending;
		pending = [];
		const { settled, abandoned } = await drainReads(batch, DRAIN_TIMEOUT_MS);
		for (const label of abandoned)
			console.warn(`playground/capture: ${phase}: abandoned after ${DRAIN_TIMEOUT_MS}ms, dropped — ${label}`);
		const fatal = [];
		for (const { label, status, reason } of settled) {
			if (status !== 'rejected') continue;
			const detail = `${label}: ${reason?.message || reason}`;
			if (UBUS_LABEL_RE.test(label))
				console.warn(`playground/capture: ${phase}: read failed, dropped — ${detail}`);
			else
				fatal.push(detail);
		}
		if (!fatal.length) return;
		const what = `${phase}: ${fatal.length} response read failure(s) — ${fatal.join('; ')}`;
		if (!await answers(origin))
			throw new StandDown(`${stand.id}: ${origin} stopped answering; ${what} — the stand, not the theme`);
		throw new Error(`playground/capture: ${what}`);
	}

	/* Every body is recorded from `route.fetch()` and only then handed to the page (`route.fulfill`).
	 * Reading `response.body()` off a `response` event asked CDP for its copy instead, which
	 * Chromium drops once its page navigates away: in run 47174100700 login()'s landing dashboard
	 * was still loading view/dashboard/lib/history.js when teardown() left it, and staticSeen had
	 * already claimed the file, so the overview page's own load of it was skipped too. Fetching the
	 * file again from node would record a second request, not the one the page got, and leave the
	 * ubus replies and the documents on the old read. Here the page cannot receive a byte
	 * this recorder was not given first, so there is no copy left to lose. `pick` names what to
	 * record of a request, or returns nothing to let it pass untouched. */
	async function recordThrough(ctx, pick) {
		await ctx.route((url) => url.origin === origin, (route) => {
			const take = pick(route.request());
			if (!take) return route.fallback();
			const done = (async () => {
				let response;
				/* maxRedirects 0: the browser follows a redirect itself, so its URL stays honest */
				try { response = await route.fetch({ maxRedirects: 0, timeout: FETCH_TIMEOUT_MS }); }
				catch (e) { await route.abort().catch(() => {}); throw e; }
				const body = await response.body();
				take.save(body);
				/* the body above is already decoded; a page that navigated away has no request left
				 * to fulfil, and its recording is complete either way */
				const headers = { ...response.headers() };
				delete headers['content-encoding'];
				delete headers['content-length'];
				await route.fulfill({ status: response.status(), headers, body }).catch(() => {});
			})();
			track(take.label, done);
			return done.catch(() => {});
		});
	}

	function pickStatic(request, prefix = '') {
		if (request.method() !== 'GET') return null;
		const url = new URL(request.url());
		if (!url.pathname.startsWith('/luci-static/')) return null;
		const rel = url.pathname.slice('/luci-static/'.length);
		if (staticSeen.has(rel)) return null;
		staticSeen.add(rel);
		return {
			label: `${prefix}${describePendingRequest('GET', request.url(), null)}`,
			save: (body) => writeFile(join(OUT, 'static', rel), body),
		};
	}

	/* The raw server document of each navigation, by URL, for the page loop to write out. */
	const docs = new Map();
	function pickDocument(request, prefix = '') {
		if (request.method() !== 'GET' || request.resourceType() !== 'document') return null;
		return {
			label: `${prefix}${describePendingRequest('GET', request.url(), null)}`,
			save: (body) => docs.set(request.url(), body),
		};
	}
	function takeDocument(url) {
		if (!docs.has(url)) throw new Error(`playground/capture: no document recorded for ${url}`);
		return docs.get(url);
	}

	/* Unauthenticated on purpose, in its OWN context so no cookie from the logged-in session below
	 * leaks in. LuCI answers a bare GET with the login form itself — 403 + X-LuCI-Login-Required
	 * (dispatcher.uc:967) — and `page.goto` does not throw on a non-2xx status, so the raw body is
	 * there to read once the load settles. */
	const loginContext = await browser.newContext();
	await sealToRouter(loginContext, stand.base);
	await recordThrough(loginContext, (r) => pickDocument(r, 'login ') || pickStatic(r, 'login '));
	const loginPage = await loginContext.newPage();
	/* on the pair, not the goto: against a hung uhttpd the response wait may time out first */
	await Promise.all([
		loginPage.waitForResponse((r) => r.request().resourceType() === 'document', { timeout: 30000 }),
		loginPage.goto(stand.base, { waitUntil: 'load' }),
	]).catch((e) => { throw unreached(e, stand.id, stand.base); });
	await loginPage.waitForTimeout(SETTLE_MS);
	await drain('login page');
	writeFile(join(OUT, 'docs', 'login.html'), takeDocument(loginPage.url()));
	await loginContext.close();

	const context = await browser.newContext();
	await sealToRouter(context, stand.base);
	const page = await context.newPage();

	/* `gate` numbers each page's generation, so an ubus reply that lands after its own page was
	 * torn down is told from a current one (`pickUbus`); `activity` is `waitForQuiet`'s in-flight half, now tagged and read by the
	 * SAME generation (`lib.mjs`'s `createActivityTracker` doc comment) so a request the outgoing page
	 * abandons on navigation cannot hold the NEXT page's quiet window open forever. `teardown()` below
	 * (`about:blank` + `bump()` + `prune()`) runs right before each page's `goto`; `login(page, …)`'s
	 * OWN navigation runs at generation 0. The listeners and the recorder are wired BEFORE `login()` so the dashboard
	 * `login()` lands on is covered from its very first request, not just the pages this loop below
	 * explicitly asks for. */
	const gate = createGenerationGate();
	const activity = createActivityTracker();
	page.on('request', (request) => {
		if (isSameOrigin(request.url())) activity.start(request, gate.current());
	});
	const settleActivity = (request) => { if (isSameOrigin(request.url())) activity.finish(request); };
	page.on('requestfinished', settleActivity);
	page.on('requestfailed', settleActivity);

	/* Playwright drops `requestfinished`/`requestfailed` for a request its own page abandons on
	 * navigation, so `activity`'s in-flight set never sees one settle (root cause, `lib.mjs`'s
	 * `createActivityTracker` doc comment). `about:blank` is a navigation CDP fully waits out, unlike
	 * `goto()`'s own `load` racing a still-firing XHR, so whatever the outgoing page never finished is
	 * gone by the time the NEXT generation's quiet window starts being measured — `bump()` first so an
	 * ubus reply still arriving for the torn-down page is not recorded (`pickUbus`), `prune()`
	 * after so it stops counting toward `activity.quiet()` either. */
	async function teardown() {
		await page.goto('about:blank', { waitUntil: 'load' });
		gate.bump();
		activity.prune(gate.current());
	}

	/* `ubuspath` is only known once `login()` has run (it comes off `window.L.env`); an ubus POST
	 * that lands before then (the landing page's own boot calls) is simply not matched below — the
	 * SAME calls run again, and get recorded then, the moment the loop below reloads that page for
	 * real. Not a gap: `pages.json`'s entries are always freshly navigated to, cache cleared first. */
	let ubuspath = null;
	function pickUbus(request) {
		if (!ubuspath || request.method() !== 'POST' || new URL(request.url()).pathname !== ubuspath)
			return null;
		const postData = request.postData();
		/* the generation the call was made in: a reply landing after `teardown()` is the previous
		 * page's state and must not overwrite this page's */
		const generation = gate.current();
		return {
			label: describePendingRequest('POST', request.url(), postData),
			save: (body) => {
				if (generation !== gate.current()) return;
				let resBody;
				try { resBody = JSON.parse(body.toString('utf8')); }
				catch (e) { return; /* not a JSON-RPC exchange, or the router answered with something else */ }
				const resEntries = Array.isArray(resBody) ? resBody : [ resBody ];
				splitBatch(postData || '{}').forEach(({ key }, i) => {
					if (resEntries[i] !== undefined) rpc[key] = resEntries[i];
				});
			},
		};
	}
	await recordThrough(context, (r) => pickDocument(r) || pickStatic(r) || pickUbus(r));

	await login(page, stand.base, stand.id);

	/* Every LEAF the router's own menu resolves to, not the list in pages.json: a page this build
	 * asks for that the router does not offer is a stale pages.json entry, and failing loudly here
	 * beats shipping a 404 the tester finds three steps later. `menuPaths()` walks the tree
	 * `action_menu` returns (dispatcher.uc:153), which is rooted ABOVE admin, not at it — its
	 * leaves come back as `/admin/…`, the same shape `pages.json` entries already have. */
	const known = new Set(await menuPaths(page, stand.id));
	for (const p of pages) {
		const leaf = `/${p}`;
		if (!known.has(leaf))
			throw new Error(`playground/capture: "${p}" is not a page in ${stand.id}'s menu`);
	}

	const menu = await page.evaluate(async (ms) => {
		const res = await fetch(`${window.L.env.scriptname}/admin/menu`,
			{ credentials: 'same-origin', signal: AbortSignal.timeout(ms) });
		return res.json();
	}, FETCH_TIMEOUT_MS).catch((e) => { throw unfetched(e, stand.id, `${stand.base}/admin/menu`); });
	ubuspath = await page.evaluate(() => window.L.env.ubuspath);

	for (const p of pages) {
		const url = `${stand.base}/${p}`;
		/* `luci.getFeatures` and the boot `list()` probe cache themselves in sessionStorage on the
		 * FIRST real call (luci.js:1882 getLocalData, :2604 probeSystemFeatures) — this loop reuses
		 * one `page` across every URL, so without this every page after the first silently answers
		 * from cache and this recorder's response listener never sees the call to save. */
		await page.evaluate(() => window.sessionStorage.clear());
		/* Tears down the previous page (on the FIRST iteration, whatever `login()`'s own landing
		 * dashboard was still doing) and starts THIS page's generation — a response or an in-flight
		 * request tagged before this point is the previous page's and is dropped by the `response`
		 * listener above / no longer counted by `activity.quiet()` (`teardown()`). */
		await teardown();
		const [ response ] = await Promise.all([
			page.waitForResponse((r) => r.url() === url && r.request().resourceType() === 'document', { timeout: 30000 }),
			page.goto(url, { waitUntil: 'load' }),
		]).catch((e) => { throw unreached(e, stand.id, url); });
		await page.waitForTimeout(SETTLE_MS);
		try {
			/* Quiet = no same-origin request in flight AND QUIET_MS idle since the last one started or
			 * finished — not "no ubus POST": a still-loading lazy include
			 * (view/status/include/*.js) or a slow ubus reply both hold this open exactly like a POST
			 * would (`createActivityTracker`, lib.mjs). `L.Poll`'s own repeat calls still let this
			 * return, at the first gap between ticks wider than QUIET_MS; QUIET_TIMEOUT_MS is the hard
			 * cap for the page whose poll interval never opens one. */
			await waitForQuiet({
				isQuiet: () => activity.quiet(QUIET_MS, gate.current()),
				quietMs: QUIET_MS,
				timeoutMs: QUIET_TIMEOUT_MS,
				describe: () => {
					const pending = activity.pendingEntries(gate.current());
					const list = describePendingRequests(pending.map((r) =>
						({ method: r.method(), url: r.url(), postData: r.postData() })));
					return `${pending.length} request(s) still in flight: ${list}`;
				},
			});
		} catch (e) {
			/* a request a hung stand never answers holds the page open as surely as a busy poll */
			if (!await answers(origin))
				throw new StandDown(`${stand.id}: ${origin} stopped answering; page "${p}" ${e.message}`
					+ ' — the stand, not the theme');
			const missing = missingOverlayKeys(rpc, overlay);
			throw new Error(`playground/capture: page "${p}" ${e.message}; overlay key(s) still `
				+ `missing: ${missing.length ? missing.join(', ') : 'none'}`);
		}
		await drain(`page "${p}"`);
		writeFile(join(OUT, 'docs', `${p}.html`), takeDocument(url));
	}

	/* `overlay.json` can turn a radio "up" or hand it a signal reading the container never had, and
	 * the client then asks for an icon the recorded page loads never triggered (`wifi.svg`, a
	 * `signal-NNN-NNN.svg`) — a state-driven directory a page picks FROM, not a fixed list any one
	 * page load can be trusted to exercise. Fetched through the logged-in `page` so the `response`
	 * listener above files each one under `static/` exactly like a page-triggered GET would. */
	const iconFiles = listStaticDir(stand.id, 'resources/icons');
	/* One clock for the batch, the bodies read under it so a transfer that stalls is bounded too. No
	 * catch: a fetch rejects only when nothing answered, and the icon it swallowed went unrecorded
	 * without a word. */
	await page.evaluate(async ([ files, ms ]) => {
		const signal = AbortSignal.timeout(ms);
		await Promise.all(files.map((f) => fetch(`/luci-static/resources/icons/${f}`,
			{ credentials: 'same-origin', signal }).then((r) => r.arrayBuffer())));
	}, [ iconFiles, FETCH_TIMEOUT_MS ])
		.catch((e) => { throw unfetched(e, stand.id, `${origin}/luci-static/resources/icons/`); });
	await drain('icons');

	await browser.close();

	/* The same check `applyOverlay` (build.mjs) runs, moved here: a key this recording never got is
	 * now a capture-time failure at the page that should have produced it, not a build-time one the
	 * quiet-window wait above should already have prevented — this is the backstop for a key that
	 * isn't tied to ubus traffic on any recorded page at all (a stale overlay entry). */
	const missing = missingOverlayKeys(rpc, overlay);
	if (missing.length)
		throw new Error(`playground/capture: recording is missing overlay key(s) the build needs: ${missing.join(', ')}`);

	writeFile(join(OUT, 'menu.json'), JSON.stringify(menu, null, 2));
	writeFile(join(OUT, 'rpc.json'), JSON.stringify(rpc, null, 2));
	writeFile(join(OUT, 'meta.json'), JSON.stringify({
		captured_at: new Date().toISOString(),
		stand: stand.id,
		distro: stand.distro,
		release: stand.release,
		package_manager: stand.pkg,
		theme_version: themeVersion(stand.id),
		luci_version: rpc['luci.getVersion({})']?.result?.[1] ?? null,
		pages,
		login: true,
		host: new URL(stand.base).host,
	}, null, 2));

	console.log(`playground/capture: wrote ${pages.length} page(s) to ${OUT}`);
}

main().catch((e) => {
	/* a stand that does not serve LuCI is named, not a stack: the capture is not at fault */
	console.error(e instanceof StandDown ? e.message : String(e && e.stack || e));
	/* 75 (EX_TEMPFAIL): the stand stopped answering, which the CI step restarts and records once
	 * more; every other failure is the recording's or the theme's and fails at once. */
	process.exit(e instanceof StandDown ? 75 : 1);
});
