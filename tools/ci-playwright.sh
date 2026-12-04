#!/bin/sh
# The browsers a job drives on the runner itself, never through apt.
#
#   sh tools/ci-playwright.sh [engine…]      (default: chromium)
#
# `npx playwright install --with-deps <engine>` is two installs in one: the browser off Playwright's
# CDN and a list of system libraries off apt. On this repository's runners the apt half is what
# stalls — three steps of one tag sat for 68, 68 and 17 minutes — while the CDN half has never been
# the slow one, and Chromium's libraries are already present on GitHub's ubuntu image.
#
# So: fetch the browsers, then PROVE each launches, which is the claim the job needs. An engine
# that does not launch fails the step: apt is never run (tools/ci-playwright-server.sh serves such
# an engine from Playwright's own image). The fetch runs under tools/ci-retry.sh, on a clock.
set -eu

cd "$(dirname "$0")/.."

[ $# -gt 0 ] || set -- chromium

# Chromium's headless shell alone: every launch here is headless and none names a channel, and the
# full browser is 393 MB unpacked.
sh tools/ci-retry.sh 300 npx playwright install --only-shell "$@"

launches() {
	node -e "require('playwright')['$1'].launch().then(b => b.close()).then(() => process.exit(0), e => { console.error(String(e).split('\n')[0]); process.exit(1); })"
}

missing=
for engine in "$@"; do
	if launches "$engine"; then echo "ci-playwright: $engine installed and launches."
	else missing="$missing $engine"
	fi
done
[ -z "$missing" ] && exit 0
# No apt here: an engine whose libraries the image lacks (WebKit on GitHub's image) is driven
# through tools/ci-playwright-server.sh, from Playwright's own image, instead.
echo "ci-playwright:$missing will not launch on this image; use tools/ci-playwright-server.sh for it" >&2
exit 1
