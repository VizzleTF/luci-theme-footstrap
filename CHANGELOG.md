## [Unreleased]

### Fixed

- **An app's page keeps its layout when another page has already loaded its stylesheet.** With some AmneziaWG packages, opening Edit on an interface under Network → Interfaces and then going to Status → AmneziaWG showed that page as plain text, until a reload. The theme switched the app's stylesheet off on every page but the first one that added it.

## [0.14.25] — 2026-12-28

### Added

- **The theme speaks Simplified Chinese.** The translation ships as `luci-i18n-footstrap-zh-cn`. On OpenWrt 25.12 it installs itself where LuCI is already in Chinese; on 24.10 `install.sh` fetches it.

### Fixed

- **The Users tab of luci-app-ksmbd shows its table again.** The table was 0px wide, with one letter per line, because the app puts a second form inside an option and the theme let that form shrink to nothing. It now fills the section.

## [0.14.24] — 2026-12-26

### Fixed

- **A page that takes more than 15 seconds to load no longer draws over the page you opened after it.** If you clicked another page meanwhile, the slow one still finished later and replaced its content, so the menu said DHCP and the page showed Overview. The theme now opens the next page with a full load when the previous one has not finished within 15 seconds.

- **A dialog that the page you are leaving opens while it finishes loading closes when the next page appears.** It used to stay open over the next page.

- **A page you leave while it is still refreshing opens nothing over the next one ([#110](https://github.com/VizzleTF/luci-theme-footstrap/issues/110)).** With luci-app-attendedsysupgrade installed, going from Overview to another page sometimes opened "Check online for firmware upgrades", although the preference was saved. The theme dropped LuCI's config cache while Overview was still loading or refreshing, so the check found no preference. The next page now waits for that refresh to end, and opens with a full load if it takes more than 2 seconds.

- **The "No password set!" notice disappears as soon as you set a password.** It stayed on System → Administration beside "The system password has been successfully changed", and on every page opened after it, until a reload.

- **A dropdown shows the groups of its list again ([#111](https://github.com/VizzleTF/luci-theme-footstrap/pull/111)).** A native `<select>` with `<optgroup>` lost its group headings in the theme's dropdown. They are back as headings with the options indented under them; a click, the arrow keys and type-ahead skip them.

- **The help text in a rich dropdown and the captions of radio buttons use the interface font.** They were set in the monospace font, which is for values.

- **The dropdown under a list of values is as wide as the list.** In a list with predefined choices it was 210px wide under 440px rows.

- **Text fields show the underscore on Linux again ([openwrt/luci#9028](https://github.com/openwrt/luci/issues/9028)).** Where the monospace font is DejaVu Sans Mono, Chromium cut the bottom of the line off, so at 80–90% zoom `aaa_bbb` read as `aaa bbb`. The fields keep their size.

- **Firefox no longer moves you up by 35px at the bottom of the dashboard.** On a phone-wide window on OpenWrt 24.10, the first refresh of luci-mod-dashboard shortened the page for a moment, because its icons had no height yet when the theme measured the box, and Firefox pulled the page up. The box is now measured once its icons have loaded.

## [0.14.23] — 2026-12-20

### Changed

- **Navigation without page reloads keeps working once LuCI removes its deprecated `L.dom`, `L.Poll`, `L.Request` and `L.view` aliases.** The theme used these aliases, which luci-base has marked deprecated since 2020, and checks for them at startup. Without them it switches navigation without page reloads off and every click becomes a full page load. It now loads the classes with `require` directives, which work on 24.10 and newer.

### Fixed

- **The Submenus row added in 0.14.22 for hover or click is called Open submenus.** It sat under the Keep open / Auto-collapse row, which is also called Submenus, so the Interface tab showed two identical labels for different settings.

- **An interface's description shows as a small dimmed line under its name on Network → Interfaces.** LuCI added the `.ifacebox-descr` class for the interface and port views and styled it in every theme; footstrap now carries the same rule, so a sync to openwrt/luci no longer drops it.

- **DAWN's Network Overview no longer breaks words in the middle ([#108](https://github.com/VizzleTF/luci-theme-footstrap/issues/108)).** Its Clients table sits inside a cell of another table, and the theme let values break at any letter, so HT and VHT shrank to about 40px and "Available" took four lines. A table that holds another table now breaks between words, and scrolls sideways when the window is too narrow for it.

## [0.14.22] — 2026-11-28

### Added

- **System → Footstrap → Interface gains a Submenus row with On hover and On click ([#93](https://github.com/VizzleTF/luci-theme-footstrap/issues/93)).** On hover is the default and behaves as before. On click keeps the top bar's dropdowns and the collapsed rail's flyouts shut until you click a section, as a tap on a phone does; a click on the section again, a click elsewhere or Escape closes it, and moving the pointer over the other sections no longer opens or closes anything. Saved per browser, and for the whole router when saved as the default.

### Fixed

- **The expanded sidebar unfolds a section on a click again, not when the pointer passes over it.** Since 0.14.19, pointing at Status or System unfolded the section, and moving past it folded it back, so the entries below jumped up and the pointer landed on a different section (forum.openwrt.org/t/251930 post #176). The 0.14.19 build shortened the accordion's hiding rule to a lower specificity than the top bar's hover rule, (0,4,2) against (0,4,3), so the bar's hover won inside the sidebar too. The hover rule now applies only where the menu is a bar; measured in Chromium, a hovered closed section stays `display: none`.

## [0.14.21] — 2026-11-13

### Fixed

- **After an install, upgrade or removal in System > Software, the next page you open loads in full.** The theme switches pages without reloading, so an app you had already opened kept running the code it had before the update until you pressed F5, and a new or removed app's menu entry stayed as it was. Package Manager announces such a change when you dismiss its log, and the theme now loads the next page from the router, as Bootstrap does on every click.
- **The package manager's log holds about 108 characters per line, up from 70.** Its dialog was 600px wide and the theme's monospace font is wider than Bootstrap's, so apk and opkg output wrapped earlier than under Bootstrap. A dialog that shows a command log is now up to 900px wide; on a phone it still fits the screen.
- **Safari no longer throws you back to the top of luci-mod-dashboard on every refresh.** Scrolled down the dashboard in Safari 27.2 (macOS and iPadOS), the page jumped to the top each time the WAN traffic and System load graphs updated, about every 5 seconds. The dashboard rebuilds its KPI row, charts and tabs on each refresh, and the theme's guard that keeps a page from getting shorter mid-refill didn't cover those boxes. It does now; a reader 526px down at 1280px wide stays there instead of landing at 0, and at 820 and 390px likewise. The dashboard keeps its container queries.
- **Safari before 27 keeps your place on a phone when a refresh adds a lot above you.** Safari and iOS before 27 have no scroll anchoring, so the theme moves the page back itself, and it refused any move longer than the screen plus 200px. Five new DHCP leases on Status > Overview at 390px wide add 1290px above the reader, past an 844px screen's 1044px, so the page jumped by all of it. The limit now also allows as much as the page itself grew or shrank; a view that swaps its whole content without changing height is still not followed.
- **The spinner's moving segment sits exactly on its ring.** It was drawn as a curve that only approximated a quarter circle, so it bulged past the ring near the top and the glyph looked lopsided as it turned. It is now a quarter of the ring's own circle. Idea from Fire's [openwrt/luci#9210](https://github.com/openwrt/luci/pull/9210).

## [0.14.20] — 2026-11-02

### Changed

- **On a phone, a table row's buttons are as wide as their labels.** When a table folds into cards, a plain button such as Wireless's Disconnect stretched across the card while a button with a menu arrow, in the next row, stayed as wide as its label. Both now keep their label's width.
- **The menu takes the material the cards take.** The bar and the sidebar ignored it: Flat and Frosted blurred them alike, and Acrylic only blurred harder. Now Flat leaves the menu unblurred, as it leaves the cards, so the page's text shows through the bar as it scrolls under it; Frosted blurs it; Acrylic adds the grain, the lit edge and the shadow the cards have.

### Fixed

- **Transparent cards and menu stay transparent after a reload ([#89](https://github.com/VizzleTF/luci-theme-footstrap/issues/89)).** Since 0.14.19 the page drew the glass while you moved the opacity slider and lost it on the next load: the code that applies settings before the first paint wrote the opacity under the property's long name, which the 0.14.19 build shortens everywhere else. The build now stops when a theme property name is left unshortened.
- **With reduced motion turned on, a change of density or text size lays the page out as a reload would.** The rule that cuts animations short gave every element a tiny transition, so a new font size crept down the page over about 200ms. In Safari a form card kept up to 3px of its old height, and in Chrome a sticky table header sat 7px under the bar after a switch to Large, both until the next reload.

## [0.14.19] — 2026-11-01

### Added

- **A Text size slider ([#88](https://github.com/VizzleTF/luci-theme-footstrap/issues/88)).** System → Footstrap → Interface gains Text size: 80–150% of the browser's own font size, default 100%, in steps of 5. The text, the controls and fields that hold it, the menu and the sidebar grow or shrink together; spacing stays as it is. Save to router stores it as `text_size`; an existing `/etc/config/footstrap` keeps working unchanged.

### Changed

- **The theme now needs Chrome 120, Firefox 121 or Safari 17.2 (was 108, 101 and 15.4).** Below that the page breaks. The shipped stylesheet nests rules that share a selector prefix, and these are the first versions that read such nesting; it takes 11334 bytes off every page load. The static stand-ins for `color-mix()` colours that older browsers needed are gone too, 641 bytes more. About 3% of browsers worldwide in October 2026 (caniuse, StatCounter) sit between the old floor and the new one: mostly iPhones left on iOS 16, Chrome 111–119 builds and Firefox 115 ESR on Windows 7 and 8.
- **Glass is blurred from Safari 18 on.** Safari 17.2–17.x reads the blur only under its `-webkit-` name, and that copy is gone: about 2% of iPhones in 2026 now see the wallpaper through cards and the menu unblurred.
- **The theme follows the browser's font size ([#88](https://github.com/VizzleTF/luci-theme-footstrap/issues/88)).** The text sizes were fixed pixels, so a larger font size in the browser settings left the theme at 13px while other sites grew. They are now rem, and so is everything that holds text: control heights, the menu's line heights, the label column, field, dropdown and dialog widths, table column widths, the sidebar, the chrome icons and the widths at which a card's rows fold onto two lines. At the default 16px nothing changes: a computed-style diff of the component gallery in Chromium, Firefox and WebKit found no difference. A browser set to a smaller size (Chrome's "Small" is 12px) now shows smaller text too.

### Fixed

- **Glass works in Chrome and Edge on Windows with Transparency effects turned off ([#87](https://github.com/VizzleTF/luci-theme-footstrap/issues/87)).** Windows passes that switch to Chromium as a request for less transparency, and the theme kept every surface solid whatever the opacity sliders said. An opacity set in this browser now wins over it; one that comes from the router still yields, and more contrast or forced colours still keep the surfaces solid. System → Footstrap says which of these holds the glass back.
- **The Palette row says when your own surface colours override it ([#87](https://github.com/VizzleTF/luci-theme-footstrap/issues/87)).** A card, control, bar or border colour set on the Colours tab outranks every palette, so switching palettes changed the background and text but left those surfaces as they were. A button next to the note hands them back to the palette.
- **A long label in Overview's Memory and Storage cards no longer runs under its value.** The label kept 230px free for the value, or half the row if that was less, while a value such as `239.12 GiB / 1006.85 GiB (23%)` is 235px wide, so in the two-column layout (windows of about 800–1100px) a mount path ran under it. The label now keeps the widest value's width free (258px) and breaks a long path anywhere. On a phone, where the value has its own line, that line is 3px taller, the height the value's font needs.
- **A value typed into a dropdown's "custom" field shows the red invalid frame.** Two rules for that field (one in the dropdown sheet, one in the shared text-input list) outranked `.cbi-input-invalid`, so a datatype error drew the plain border.
- **An invalid native select (SQM's Queueing discipline, for one) shows the red invalid frame.** The select box rule's `select.cbi-input-select` outranked `.cbi-input-invalid`, so only the dropdown that replaces a select turned red.
- **A focused checkbox or radio button draws a single focus ring.** The fallback ring for inputs also caught the 24px hit box around the drawn 16px box, which has its own ring, so a second ring stood around the first.
- **An invalid checkbox or radio button draws its red ring around the box.** The ring went on the 24px hit box around the drawn 16px box, so it stood clear of the box at rest and a second ring appeared on focus.
- **A collapsed sidebar's indicators are 30px tall again, one step under the buttons beside them.** The rail's "Refreshing" glyph and its count badge asked for `--fs-ctl-h-sm` (30px at Normal density), but the indicator's own 34px `min-height` overrode it, so both rendered 34px tall.
- **Removing the theme leaves nothing in `/www/luci-static/footstrap`.** The `bg` and `fonts` links that uci-defaults points at `/etc/footstrap` belong to no package, so the removal deleted their target and left them dangling, and the directory stayed behind.
- **`set-font.sh` and `set-pattern.sh` download on a router whose first downloader cannot speak TLS.** They used the first of uclient-fetch, curl and wget that existed, so uclient-fetch without libustream failed the download while wget or curl would have worked. They now try each one in turn, as `install.sh` already does. Certificates are still verified by every tool.

### Performance

- **The stylesheet a router serves is 20795 bytes smaller (125152 → 104357).** Declarations that changed nothing are gone: colours the rule's own `border` already set, a `clear` on a flex item, a `cursor` on elements that take no pointer events, padding and margins set twice, rules for markup the theme never emits. Longhand pairs became shorthands, and five rules that only hid elements now share two selector lists. The 59 rules of the vertical sidebar test one attribute, `data-sb`, instead of spelling out the layout and the narrow check each time. The package build runs lightningcss after its own squeeze, nests rules that share a selector prefix (see Changed), shortens every internal token and the theme's own `fs-*` class names to one or two letters (names other packages read keep their full form), and writes `transparent` as `#0000`. The inline icon masks use shorter paths and paint in `red`, the shortest opaque colour, since a mask keys on alpha only; the refresh icon moves by at most 4/255 on a few edge pixels. Screenshots of all 99 menu pages of a 25.12 router at 1280 and 390px match 0.14.18 pixel for pixel, apart from the Overview fix above and pages whose data moves on its own.
- **Every page's `<head>` is 1.5–1.8 KB smaller (5216 → 3398 bytes on a router with no saved Footstrap defaults, 5344 → 3856 with all of them).** The router defaults block carries only the settings that are set, and is left out when none are. The pre-paint script shares small helpers for attributes, properties and storage keys instead of spelling each call out, and drops branches that removed attributes and inline properties, which a fresh `<html>` never has. The templates keep less indentation. The System → Footstrap page's script is 956 bytes smaller: its 82 translation calls share one wrapper for the `footstrap` context.
- **The menu starts one request earlier on a cold load.** `menu-footstrap.js` was an 11-line entry that only required `menu-footstrap-common.js`, and LuCI's loader fetches a module's dependencies only after the module itself arrives. The two files are now one. Time to the first menu item over a 20 ms link, median of 9 cold loads: 264 → 163 ms. The three helpers of `fs-widgets.js` moved into `fs-chrome.js`, which every page loads anyway, so a cold load fetches one file fewer.
- **The cats pattern is 5635 bytes smaller (76751 → 71116).** `set-pattern.sh cats` writes it to the router's flash; the Inkscape editor state it carried is gone, and it renders pixel for pixel the same.

## [0.14.18] — 2026-10-28

### Fixed

- **Opening a ComboButton menu (the Wi-Fi client's Disconnect) no longer turns the table into cards.** Since 0.14.17 the open list reached past the table's edge, and the theme read that as a table too wide for the page.
- **The Status badge in an interface's settings stays inside the dialog on a phone.** A long IPv6 address did not wrap, and the badge ran past the card's edge.

## [0.14.17] — 2026-10-27

### Added

- **Cards and the menu can let the wallpaper show through (#87).** System → Footstrap → Background gains Card opacity and Menu opacity (0–100%, default 100) and a Material: Flat keeps each colour at that opacity, Frosted blurs the wallpaper under each card, Acrylic adds a stronger blur, grain and a lit edge, and Blur (0–200%, default 100) scales Frosted's and Acrylic's blur. Everything on a card goes with it, the Overview port tiles and an app's own tiles included, and the menu's dropdowns and flyouts follow Menu opacity; modals, open lists and tooltips stay solid. It acts only under a wallpaper, stays off when the system asks for less transparency or more contrast, and Save to router stores it as `card_opacity`, `bar_opacity`, `material` and `blur`; an existing `/etc/config/footstrap` keeps working unchanged.

### Changed

- **System → Footstrap is four tabs instead of two sections and two folds.** Colour scheme, Interface, Background and Colours are LuCI's own tabs, the open one kept for the session, and Saving stays under them. Two- and three-way choices are pills instead of dropdowns, a contrast line shows only when a colour fails AA, and the colour rows' labels line up with the field. Every uci option keeps its name and values.

### Fixed

- **A ComboButton (the Wi-Fi client's Disconnect / Add to Blacklist) is the width of its label, with a divider before the arrow, a button's font, and a menu that opens.** On a phone it stretched across the whole card, its label was 16px beside 13px buttons, and the row and the card clipped its open list to the button's height.
- **An open ComboButton menu shows its items in normal weight, like a plain dropdown.** The list inherited the button's 600 weight and tight line height.
- **On Safari and every WebKit browser, a page that grows above the reader while it refreshes no longer moves them off what they were reading.** On Status > Overview new DHCP leases pushed the reader 1913 px at 390 px and 172 px at 1280 px; now 0, as under bootstrap.
- **The installer's closing hint names the System > Footstrap page.** It pointed to a "Footstrap" tab of System > System that does not exist.
- **A stylesheet a browser extension injects before the page's own (Dark Reader does) no longer breaks the theme's styles.** It made the theme's layer the weakest one: in Firefox, Status > Overview at 390 px came out 2125 px shorter, with LuCI's base table styles over the theme's.
- **A reader who scrolls while a poll removes rows above them is no longer thrown back by the whole removal when they stop.** On Status > Overview with 4 DHCP leases gone the reader jumped 172 px at 1280 px and 1032 px at 390 px in every engine; now 0, as under bootstrap.

### Security

- **`wallpapers/set-pattern.sh` no longer links the pattern into `/www`.** It re-created `/www/luci-static/footstrap/pattern.svg`, the same-origin link the theme removes since 0.14.11 because an SVG opened there runs as a script with the admin's session. The theme serves the pattern through its CGI under CSP `none` and a sandbox, and the script now only writes `/etc/footstrap/pattern.svg`. Its closing hint also names the right page and button: System → Footstrap → Reset to router.

## [0.14.16] — 2026-10-18

### Added

- **A gate fails when the gallery lacks a widget in a container the styles lay out differently.** `gallery-coverage` reads every (widget, container) pair the selectors in `styles/` distinguish and checks `docs/gallery.html` shows each one, so the gates that measure the gallery cannot miss a layout no fixture exercises: the split Disconnect button in a stacked action cell reached users that way. Its first run found 14 such pairs; the gallery now carries fixtures for them in upstream markup (a dropdown and a text input in a config-table cell, the tooltips in a zone badge and a field, the password field with its reveal button, a meter in a carded table, a tab menu in a section), and 6 pairs LuCI never emits are listed with the reason. In `check:fast`, 0.2 s.

### Changed

- **The release gates run in CI on the release sha instead of again on the maintainer's machine.** The local pre-tag matrix took 67 min over nine stands, six of them twins of the same three images, and every live gate in it was a subset of what CI had already run on that commit (`scroll-anchor` locally on one engine without `--full`, in CI on three with it). A new `deep` job (tag and manual dispatch) runs `live-audit` and `spa-parity` over every page, one shard per router, and uploads the signatures it reproduced for the baseline prune; a new `audit-ru` slice runs `live-audit --lang ru` on every push, where nothing ran it before although its baseline existed; `scroll-jank` now runs on firefox and webkit in the `anchors` shards, where a CI comment had claimed a local run covered them and none did; `computed-diff` reports on every pull request; `release-assets` checks the published release resolves to one asset per format per package. `tools/ci-local.sh` runs the same jobs, and `docs/releasing.md` reads them job by job before the tag, with `deep` dispatched on `main` first.
- **`/admin/dashboard` in Russian is a recorded app finding, not a theme failure.** `luci-mod-dashboard` 26.288 (75a306d) draws KPI cards whose value has no `overflow-wrap` while the line under it has one; "Подключён" at 22px/700 is 149px in a 123px column at 768 and 1024px. The new `audit-ru` CI slice found it on its first run; it is in the `owrt2512@ru` baseline until the app wraps the value.
- **A stand trap and the firefox anchoring flake are written down with their numbers.** A local stand keeps the app versions it was built with while CI boots today's feed, so a CI-only `live-audit` finding can be an app that moved (`luci-mod-dashboard` 26.251 locally, 26.288 in CI). The one red firefox `anchors` cell on `/admin/network/dhcp` read 0 of 30 locally.

### Fixed

- **Re-running the installer upgrades the theme alone, not every package on the router.** On apk (25.12+) it ran `apk add --upgrade luci-theme-footstrap`, and apk-tools makes that flag inheritable: every dependency down from `luci-base` — ucode, rpcd, uhttpd, libc — was upgraded along with the theme whenever the feed had something newer. It now runs `apk add "luci-theme-footstrap<26"` (fresh install, and the `world` constraint that keeps the official-feed build out) followed by `apk upgrade luci-theme-footstrap`, which upgrades the named package only; a dependency moves only when the new theme requires it. The translation catalogues take the same two steps. The opkg leg (24.10) already upgraded the theme alone.
- **The "Disconnect" button with a dropdown in the phone layout of the wireless clients list is one line again.** Status shows a split Disconnect / "Add to Blacklist" button when the SSID has a MAC filter; in the stacked card its arrow wrapped under the label (65.6px tall instead of 40px) because the action-cell rule set `flex-wrap: wrap` on the dropdown itself. It now spans the card like the plain buttons (212px at 360px), and a long selected label ellipsizes instead of pushing the cell 127px past the card. The gallery carries the case so `computed-diff` sees it.
- **`live-audit --all` judges a twin stand against its core stand's baseline, and a prune can no longer drop what CI still sees.** The baseline is keyed by core id, but a twin (`owrt2512b`/`d`) was looked up under its own id, so a full sweep read **412** NEW findings, every one on a twin, against 0 on the core stands; it now reads 0 over 675 renders on 9 routers, with each twin still named in the output. `--seen-out` writes what a run reproduced and `--prune --seen-in` drops an entry only when neither the local sweep nor any given CI file saw it; a page that never rendered blocks a prune instead of losing its entries, and a flag set that cannot prune (`--prune` without `--update` or `--pages-all`) is a usage error before the browser starts.
- **A path or another single word in the first column of a table shown as cards on a phone stays whole instead of breaking mid-word.** The first cell is half the row, so "/dev/mtdblock6" (110px) broke as "/dev/mtdbloc|k6" in the 94px it had at 360px, and "myddns_ipv4" likewise; the theme now marks a first cell whose text has no break opportunity — no space, no hyphen or dash — and lets only that cell take the row it needs. Multi-word names and hyphenated hostnames ("esp-sensor-hall") keep the half cell and wrap where they always did, so no other card grows.

## [0.14.15] — 2026-10-15

### Changed

- **The login card now leads with the router name instead of "Authorization Required".** The hostname is the title at 20px (was 16px, dimmed), the heading stays in the page for screen readers but is clipped, and the "Please enter your username and password." line that repeated the field labels is gone.
- **Agent guardrails close the gaps ten sessions hit.** A commit, push or rebase anywhere in a command — after `;`, inside a script, behind `env`/`timeout`/`xargs` — now asks, and `--no-verify` or a `core.hooksPath` override is refused (295 unit cases); stands take a `flock` so two runs no longer produce false findings (12 in one session); `computed-diff` now sees `user-select`, `pointer-events`, `cursor` and `touch-action`; a broken `fs:probe` export fails `npm test` instead of the package build; a released changelog section edited after its tag fails `npm run changelog`; the upstream PR flow builds from the release tag and runs a read-only `upstream-reviewer` before the first push; `tools/pr-watch.sh` and `tools/rate.sh` replace per-session scratch scripts.
- **The README is half as long and leads with what the theme does.** One paragraph on scope (24.10+, `luci-base` only, third-party apps, phone, 22 live settings) and the playground link replace the badge row, browser floor and 23.05 note, which live in `docs/`; 127 lines out, 61 in.
- **The dynamic-list drop indicator no longer depends on rule order to beat the focus ring.** `.item.drag-over` tied `.item:focus` at (0,3,0) and won only by sitting later; `[draggable]` lifts it to (0,4,0), computed styles unchanged.
- **The smoke harness and the playground verifier no longer carry a dead stub and a wrong note.** `tools/smoke.mjs` stubbed `dom.callClassMethod`, which nothing has called since the `dom` require was dropped (0 callers); `tools/playground/verify.mjs` now finds the Palette control by the `aria-label` on its inner `<select>` instead of describing it as sitting on the wrapper div.
- **The router is simpler: a background tab stops LuCI's poll first, hover and click share one link filter, and its dead guards and boot-contract names are gone.** A background tab now stops LuCI's poll before anything else, even if the menu is still loading or failed to load. The router no longer reads the private `L.Poll.timer` or keeps a second `visibilitychange` listener; the poll is stopped first, so its 1 s tick leaves the interval registry on its own and the view-timer pause and navigation sweep need no exclusion. Hover prefetch and click routing share one link filter, and the hover latch is gone. `linkUrlFrom()` now rejects ?query/#hash itself, so `prefetchView()`, the click handler's duplicate check and the `_lastHovered` DOM reference (which `navigate()` had to null to avoid retaining the detached tree) are removed, about 18 lines; `warmClass()` still dedupes. The router no longer switches itself off over luci-base surfaces it never calls. The boot contract drops `ui.instantiateView`, `ui.addNotification` and `L.Class` (nine names left of twelve), and the prefetch skips an already-required root by its `_seen` set instead of a dotted `L.*` walk that matched only 2-segment `view.X` names. Router drops guards for states the call graph rules out. One-shot latches (`_wired`, `_sessionWired`), the lazy title init, the unread `fsnav` history flag, the second `.fs-content[data-page]` write that header.ut already makes (65-138 ms), and try/catch around `ui.hideModal`, `ui.hideIndicator`, `fetch` and `discard()` that cannot throw are gone; about 30 lines fewer in `fs-router.js`.
- **The chrome and the menu wire themselves from fewer places: one renderer in `fs-chrome.js`, one grid observer, one listener each for the search and one set of shared helpers.** The main menu renderer now lives in `fs-chrome.js` and the chrome wires itself. `menu-footstrap-common.init()` makes two calls (`wireMenu()`, `start()`) instead of injecting a renderer and assembling five internal steps; `menu-footstrap.js` shrinks from 369 lines to an 11-line footer entry, with no change to what the menu does. The overview grid wires from one `body[data-page]` observer, not two. The loader in `menu-footstrap-common` now calls `wire()` on every arrival and `fs-overview` drops its own route observer and spells its page once; about 35 lines gone, no behaviour change. The search button, Ctrl/Cmd+K and `/` each have one listener, and the recents key and cap are stated once. `menu-footstrap-common.js` binds all three and calls `fs-search`, which binds none, so the `loaded` stand-down flag that stopped two toggles from fighting (open/close/open read open/open/open) is gone; `fs-prefs.js` owns `fs-recent`, its cap of 8 and `recentPaths()`, replacing 3 copies of the string filter and 2 copies of the constants. The menu trigger, the sidebar chevron and the search palette icon reuse the shared helpers. The trigger now uses `wireActivate` instead of a twin Space handler, the chevron comes from `svgIcon` (stroke 2 → 1.9, about 0.06 px at 14 px) and the palette clones the button's own SVG, so none of the three can drift from its original again. The tab menu is found through the menu tree module, not a second hand-written walk. `renderChrome()` repeated the three-level `node.children &&` descent of `fs-menutree.nodeForSegs()`; it now calls the exported function, 8 fewer lines in `fs-chrome.js`. The menu renderer no longer walks every leaf a second time. `renderMainMenu` recursed to level 2 for each leaf only to return an empty fragment, and `closeFlyouts` took an `except` argument none of its 6 callers passed; submenu ids are now `fs-sub-<index>` instead of a code-point escape of the node name that could collide. The chrome fit pass reads the content gutter from one place. `shellGeometry()` no longer probes `--fs-content-pad` (a forced style resolution per memo miss whose answer was never used: `fs-chrome` only loads where `.fs-content` exists, so the measured gutter always wins), and the bar/menu null branches, the saved-then-restored bar pin and the doubled `fs-bar-actrow` removal go with it; the indicator pill rewrites `title` and `data-fs-badge` through `syncAttr`, so a poll tick that finds the label unchanged writes no attribute.
- **Appearance saves, resets and reads its router settings through one place each: one save helper, one table of the 22 axes, one server read and a page builder without no-op code.** Appearance saves router settings through one helper. `uci set` + `commit` and their `reject: true` rationale were declared verbatim in both `fs-axes` and `fs-assets`; `fs-axes.saveSettings` now owns them, ~10 lines and ~700 raw bytes less. Reset to router, Reset to built-in, the Save button and Save-as-default now read one table of the 22 Appearance axes. Each axis was listed four times (AXIS_KEYS, snapshotAxes, the router-default snapshot, resetToBuiltin), and dropping one from two lists left every gate green; now one list drives all four and `npm run axes` goes red when an axis leaves it. fs-axes.js minifies 5761 → 4777 B. A router-default Appearance axis can no longer be dropped from the server read. `header.ut` now hands the whole `footstrap.settings` section to the pre-paint instead of copying 27 listed keys, so `head.ut` is the one place that names an option; the axes gate checks its 27 reads both ways against Save-as-default. System → Footstrap page builder loses seven no-op constructs. A Math.round over Uint8ClampedArray ints, an alias, two dead `|| ""`, a doubled `fs-ap-tint` class, a redundant `.then` and a Map that never held more than one entry; about 12 lines fewer, no behaviour change.
- **fs-fit and the table fit ladder lose dead code: one per-frame coalescer, one offset writer and the branches and guards no supported browser reaches.** fs-fit keeps one per-frame coalescer, one offset writer and one ordered box set. `schedule` is now `frame(run)`, `writeOffset()` resolves its own scroller, and `holdFloor()` collects its boxes in a single `Set`; about 15 fewer lines, no change in behaviour. Table fit ladder lost its unreachable branches. `fitTables()` no longer carries a no-op un-stack, a dead break-column reset, null-guards on a slot home that is always set, or a `slotHome()`/`slotKey()` pair used once; `fitScrollables()` states its four cases directly. Behaviour is unchanged, about 16 lines fewer in `fs-select.js`. fs-fit drops guards and fallbacks no supported browser reaches. About 30 lines gone: a dead frame flag, write-only observer handles, null checks on values that are never null, and feature checks for `elementsFromPoint`, `Element.closest` and `CSS.supports`, which every engine at the 24.10 floor (Chrome 80, Firefox 72, Safari 13.1) already has.
- **The page header renders from one template, and the page heading is one `<h1>`.** The brand, search, logout and notices partials had a single includer each; they are inlined into `header.ut`, which saves four `access()` + compile passes per full page load, and `/etc/shadow` is now read only on pages that render the shell, not on login. The `<body>` litter recorder no longer runs on the login page: it ran on every `blank_page` render although its only reader, fs-router, loads on chrome pages only, and its `!body`/`__fsBodyHooked`, `typeof orig` and try/catch guards covered states an inline script in `<body>` cannot meet (14 lines gone from header.ut). `.fs-title` had no CSS rule and no JS reader and `name="content"` on the login `<h1>` is invalid and unread, so the wrapper div is gone; the manifest `short_name` equalled `name` and `scope` equalled the default derived from `start_url` (7 lines gone).
- **The token mangle has one mode, and the SDK build now renames the seam names too.** `mangle-tokens.sh <css> <rewrite-dir>...` replaces the reserve mode and the ignored reserve directories; the Makefile passes its build copies like `stage.sh` does, so an SDK build and a staged one ship the same sheet. The size ratchet now measures the renamed sheet.
- **Repeated CSS now lives in one rule each, with no computed-style change on the pages.** The `#indicators` strip is styled by the id alone: the `.fs-indicators` class sat on the same element, so every arm was a lower-specificity copy (12 duplicate lines, 0 differences). Identical declaration bodies under one guard share a selector list: the disclosure chevron, the Appearance button rows and the dense tab strips (rule count 415 → 413, @mirror groups 11 → 9; computed-diff 0 differences at 1280 and 390). Six declaration groups were copied word for word and are one shared rule each: the `.cbi-select` shell (12 declarations), `.fs-themerow`/`.fs-logout` (9), `.fs-skip`/`.fs-sr` (6), the two wallpaper transparency rules and the GridSection name column (3, its `:has()` arm kept inside `:is()` so Firefox <121 still drops only that arm). The rail and the vertical sidebar share a single `@media (min-width: 521px)` block (their guards were byte-identical copies, and drifting 768 vs 521 was a recorded bug), and the open-list popover rule moved into `65-dropdown.css`, so `90-responsive.css` keeps one `@media (max-width: 767px)` block; computed styles unchanged at every viewport.
- **Gate scripts carry one copy of what two had, and no state that never changed a verdict.** `tools/pseudo-loc.mjs` runs a single `MEASURE` for the English and the pseudo-localised pass (self, parent and clip shapes once each) and walks its placeholder/title/aria-label attributes in one loop; findings and exit code are identical to before on the clean sheet and on a 40px-wide button that overflows (7 self findings), with the string count at 574. `fs-orphans` derives its 25 localStorage keys from the scan `axes` uses (`tools/lib/axes.mjs`), so a new Appearance axis needs no hand-edited ignore list, and drops 3 `IGNORE_EXACT` names nothing emits; `mirror` drops an unread `bad` counter, `css-dup` a `@layer` guard entry stripped on read, `axes` a duplicated key scan; 5 gates read files through `read()` from `lib/root.mjs`, and the `say`, `writeFile` and `settle` helpers (the weaker `pseudo-loc` copy waited on fonts alone) live once in `tools/lib`. Output of all 8 touched state gates is byte-identical.
- **The size budget is tight again and counts nested resources JS: the ceilings are cascade.css 118,060 B, shipped JS 88,430 B and a cold page 54,820 B.** Limits sit 2 % over the current build because the old ones left 8-11 % slack, which stops the ratchet catching growth. `tools/size-budget.mjs` listed only top-level files, so `view/footstrap/appearance.js` and its siblings escaped the on-flash ceiling; they count now, and the sheet and the JS are measured after the token mangle, as `stage.sh` ships them. A re-pin down between releases is allowed when a refactor shrinks the build (`docs/conventions.md` and the script header say so); raising a ceiling is the maintainer's call.
- **The 0.14.12 note that the Software page disk-space bar is now annotated was wrong; the dead parse behind it is removed.** `annotateMeter` runs only on Status -> Overview and from `window.progressbar`, and the package manager sets its own `title` and never calls either, so that bar never got `role`, `aria-*` or colour and nothing emits a title that leads with a percentage. The start-anchored pattern and its two tests are gone, 21 minified bytes lighter.
- **The width of the content column no longer carries a cap of its own.** The model stops at the window, not at `--fs-content-max`: the slider floor (1280px) keeps a capped column at >= 1216px, above the 500px fold and the 568px cramped threshold, so no decision changed; the memo is keyed on density alone and `live-audit` skips a column held at its max-width.
- **`npm run computed-diff` finishes in about 8.7 s instead of 40 s.** Its settle step waited out a 2 s cap three times per pass on the gallery's 13 endless `fs-spin` spinners (~6 of 6.4 s a pass, 39.7 s for six passes); it now waits only on finite animations, `--control` still reports 0 and both red proofs keep their counts (104 forced-colors, 76 RTL).
- **`npm run smoke` no longer carries stubs no module calls.** Dropped the `E`, `String.prototype.format`, `ui.tabs/Select/RangeSlider`, `poll`/`request`/`uci`/`fs` stand-ins (53 lines) and the `tabs-api` entry of `tools/upstream-contract.mjs`, which the theme no longer uses; the `used_by` of two contract entries now names the files that really read them, and `RESOURCES` lives in `tools/lib/root.mjs`.
- **Comments in shipped files state the code as it is, the docs follow one form, and a gate holds every JS module under 40 % comment bytes.** 16 of 17 modules were over it (fs-sheets 70 %, fs-router 66 %, fs-overview 65 %, fs-select 63 %, fs-chrome 61 %); `npm run comment-share` now fails on any module at or over 40 %, and the shipped menu JS is 2.9 KB smaller before minification. Templates, the Makefile, `luci-upstream.pin` and the pattern CGI lose 6-14 points of comment share (the Makefile rpcd note 49 → 7 lines, 14,309 → 8165 B; `head.ut` 28,580 → 24,799 B). False claims corrected: the login background is inert because uhttpd serves the extension-less symlink as `application/octet-stream` (the canvas re-encode is compression, not a boundary); `BG_SRC_MAX` is a byte cap, not a decode-bomb guard; `head.ut` does not migrate legacy palettes; the ICMP count is 70, not ~65; the 24.10 ipk keeps its removal cleanup (owfeed has packed `postrm` since v0.1.0); `computed-diff` takes ~8.7 s and `smoke` ~2.1 s, not ~4 s and ~1.4 s. The dead `.fs-themerow ~ .fs-themerow` rule is gone (0 computed-style changes at any viewport) and the print rules now outrank the sidebar scroll frame (0,5,0 against 0,4,0) instead of tying on source order. `sync-luci-fork.sh` fails when a shipped file names `../tmp/`, a stand, a `tests/` or `tools/` file or a commit hash (56 such references in the PR, now 0), takes file modes from the index so the CGI keeps `+x`, and `strip-build.sh` drops the comment above each `/* fs:probe */` export. The build scripts share one frame (`set -eu`, an INT/TERM trap, `<script>: ` on every refusal, exit 2 for a usage error), gates parse flags through one `parseFlags` helper, and a run that measured nothing says so in one form.

### Removed

- **A sheet is judged once, after the owner and silenced checks, with no sticky verdict cache.** Every sheet the cache held ended up owned or silenced, so its cached `true` never decided anything; 40 lines of cache and never-throwing try/catch around `el.sheet` reads are gone, and `documentPoisoned` no longer walks the CSSOM of sheets it already skips.
- **The 0.14.14 note that the postinst no longer re-ran `uci-defaults` was wrong; the re-run is removed now.** The package does not run `uci-defaults` a second time in `postinst`: `default_postinst` has already run and removed the script before the body (dead on all four build paths); `postinst` loses 2 lines.
- **Base, shell and bar declarations that never reach a computed style are gone, and the stacked top bar now takes the base bar as is.** About 35 lines of base margins, colours, `inherit`/initial restatements, the `em` rule and the never-matching `:root[data-palette="footstrap"]` selector arms, and about 40 more declarations (same value at a higher specificity, or always beaten) in the shell, tables, alerts and search sheets, with the `.fs-bar-stack` block that restated the base bar. A later layer or an earlier rule on the same element already sets every one of them, so computed-diff reports 0 differences on 1037 elements x 67 properties.
- **A hand-set `luci.main.footstrap_layout` is no longer read.** The unused fallback is gone; set the layout with `uci set footstrap.settings.layout=sidebar` instead.

### Fixed

- **`live-audit --widths 320,1440` no longer reports every arrival finding as NEW.** The arrival pass diffs against the resize pass at 768px; a narrowed `--widths` left that baseline empty, so every `768a` finding was new. 768 is now always swept.
- **Rapid clicks on an Overview card's hide/show header no longer select the card's text.** `fs-overview.js` promotes the whole `<h3>` to `role="button"`, and unlike a native `<button>` it stayed selectable, so 2-3 quick clicks on 25.12.5 were read as a double/triple-click and highlighted the placeholder and the whole key/value table (#64). The header is `user-select: none` now; the pill's click forwarding is unchanged.
- **A page that raises its own banner while rendering keeps it, and a click that supersedes another no longer strips the page on screen of its stylesheet.** `commitStage()` swept every `.alert-message` child of `#maincontent`, and the incoming view renders into the stage BEFORE the commit, so a banner added by `render()` or `load()` (`status/nftables` "Legacy rules detected", the `dmesg`/`syslog` load errors) went the instant the page appeared; `navigate()` now records the banners `#maincontent` holds at the start of staging and the commit discards exactly those, which also leaves the outgoing page undisturbed while it is read. Known ceiling: a banner the outgoing page adds after that snapshot, from an in-flight RPC, survives the commit. Separately, the page whose stylesheets staging spares was read from `L.env.dispatchpath` at click time, which the previous `navigate()` had already re-pointed: on A, click B, click C before B committed, `scopeToCurrentPage` was called as `(c, b)` and darkened A's foreign sheets under a reader still on A for C's whole window. The router now keeps the page that last reached `commitStage()` (or was served) and spares that one. `tests/router-navigation.test.mjs` drives `navigate()` and the popstate handler against a hand-built DOM; each of its six tests goes red alone with its fix undone, this one included. A refused navigation no longer cancels the one in flight: `navigate()` moved `_navGen`, `_curPath` and `_pendingRestore` before it checked for the `.fs-content` column, so a refusal still superseded the navigation in flight.
- **luci-app-dockerman's container Stats tab draws again on 24.10.** The theme overwrote the page's own global `progressbar(v, m, pc, np, f)` on every admin page, so its 3 s poll called the theme's version with a number as a selector and threw a SyntaxError each tick; the global now keeps a page's earlier definition, as `renderBox` and `renderBadge` already did. A unit test fails the suite when the page's own `progressbar()` is overwritten.
- **An enhanced `<select>` fires `onchange` once per pick with the new value, shows a failed validator, lists its options in the native order, and the Palette select keeps Footstrap first.** The styled dropdown re-dispatched its own bubbling `widget-change` before the native select was synced, so `form.js` ran the handler with the OLD value and then again with the new one on the first pick, once more on every open+close with no pick, and on every programmatic `setValue()` resync; luci-app-ddns' provider change ran its async check twice, and the theme's own Appearance selects applied 3 times per pick. The dropdown's node now stops that event, so the form hears only `ui.Select`'s own `widget-change` from the `change` the theme dispatches on the select: one per pick, none otherwise. `ui.Select` attaches the validator to the native `<select>`, which the theme hides (`display: none`), so a failure set `cbi-input-invalid` and `data-tooltip` on an element nobody could hover or focus: the tab badge counted "1 invalid field" and Save refused, with nothing on screen to fix. The tooltip attributes are now mirrored onto the widget on `validation-failure`/`validation-success`, the border follows the select's own class at specificity (0,5,1), above the dropdown border (0,3,0) and its hover (0,4,0), and the widget wears the same red ring as an invalid text field (`--fs-focus-ring-invalid`, a 3px halo); the gallery carries one invalid enhanced select so `computed-diff` sees it. `ui.Dropdown` was handed an object with `sort: false`, so `Object.keys` hoisted integer-like keys: System > Logging "Log output level" (8..1) rendered reversed, "Cron Log Level" (7,9,5) as 5,7,9, and a `driver default` option sorted last; the Appearance Palette put `2020` ahead of Footstrap, the default. Both now pass an explicit order, the stored `2020` value is unchanged, and the Palette's choices and order come from one list of [value, label] pairs, so a palette added there always shows (`ui.Select` renders only the keys in `sort`).
- **Tabbing through an Appearance colour field no longer pins the palette colour, and the colour rows follow an OS dark-mode flip.** Each of the 9 colour rows shows the palette's own colour in its hex field while the axis is off, and blur or Enter committed that valid `#rrggbb` as an explicit colour: a bare Tab-through lit the Palette button and Save to router, and the next dark-mode flip left the cards light. Only a field that was typed in now commits (a typed value equal to the shown colour still pins). The rows' swatches, hex fields and contrast grades went stale when the theme was Auto and the OS switched `prefers-color-scheme` (nothing in the form listened); one observer on `:root`'s `data-darkmode`, `data-palette` and `data-wallpaper` now refreshes them, and the per-select refreshes it replaces are gone. The `:root` observer behind these readouts ended only at the next relevant stamp after the page was left, so N visits kept N observers and N-1 detached forms; it now ends with the next navigation.
- **A `#` link on a page opened with a `?query` (package-manager Reset, the skip link) no longer reloads it, and Back no longer opens a page at the offset of the one just left.** `popstate` ran the query check before the fragment check, so the two page-owned `#` links reloaded `?query=luci-proto` and put the filter back; compared against the boot query, a fragment move is now the same page and its history entry is adopted, so the next click saves the offset under the right id. On Back, a page left at the top saved `{win:0,main:0}` and `restoreScroll()` returned at once, so the sidebar layout's surviving `#maincontent` kept the previous page's offset (A left at 0, B scrolled to 2000, Back: A opened at 2000); each axis the saved position does not carry is now reset. The same file holds it: a fragment-only popstate stays on the page. Back also keeps its scroll restore when a script scrolls a textarea or a table: the restore listener took every element's `scroll` for `#maincontent` and gave up.
- **Network → Routing no longer highlights Status → Routing as the current page too.** Every section's submenu is rendered, and a leaf was marked `active` and `aria-current="page"` on its name alone, so same-named leaves (Status/Network "Routing" on 24.10, mwan3, dawn, keepalived) showed two filled plates and a screen reader announced two current pages; now only the active section's leaf is marked. A unit test fails the suite when both same-named leaves are marked `aria-current`.
- **Type-ahead works again in multi-select dropdowns.** The create-row filter matched the per-item checkbox that a `multiple` dropdown puts in every row, so it dropped all of them (70 ICMP types on Traffic Rules, 0 reachable by typing); it now skips only the create-row input.
- **With site data blocked or the storage quota full, Save to router writes the look on screen, and dark mode and Submenus apply; the pre-paint OS-scheme listener keeps the router dark/light default when storage is unreadable.** A write the browser refused was dropped and every read returned the router default, so a page set to palette forum, dark mode, tint #ff0000 and radius 0 saved palette footstrap, darkmode auto, tint 0 and rounding 12 to the router and stamped itself light; `fs-prefs.js` now keeps what storage refused in memory until the page is reloaded, and a failed Save keeps its own error on screen instead of having the storage note overwrite it. The two remaining "default" messages (the storage note and the failed-save note) say "the router" like the buttons, in English, Russian and Spanish, and the stale Russian and Spanish wording no longer ships. `tests/prefs-storage.test.mjs` makes every `localStorage` call throw and checks `lsSet` then `lsGet` returns the value written, so Save to router sends the look on screen, not the router default; it fails 1 of 3 cases with the `fs-prefs.js` half of the fix reverted. The pre-paint is one IIFE with one `lsGet` (every read already guarded) and no restated validation: the numeric fallbacks, the `_sd_color`/`_sd_hex` copy and the second `login_bg` token check are gone, and the inline script drops from 3863 B to 3589 B per page load.
- **The System → Footstrap page is reachable by a screen reader: the six sliders and the selects have an accessible name, and "Colours" and "Background" stay in the heading list without a jump from h1 to h4.** The `aria-label` sat on the wrapper `div` that `ui.RangeSlider` and `ui.Select` return, which a screen reader does not announce, so all 6 `input[type=range]` (Content width, Rounding, Tint strength, Scale, Strength, Dim) read as unnamed; it now sits on the inner `input`/`select`. The two folded groups put an `<h4>` inside a `<button>`, which is invalid (a button holds phrasing content only) and made the heading presentational, so 2 of the page's 5 group headings were unreachable by heading navigation; the other 3 sat at h4 straight under the hidden h1, which axe's heading-order flags. Every group title is now an `h2` (the fold's button sits inside it, per the APG accordion pattern) and the Surfaces sub-heading is an `h3`; the look is unchanged.
- **After a client navigation to a view node with no title, the screen-reader-only page heading reads the hostname, as a full load renders it, instead of the page that was left.** `navigate()` wrote `.fs-title-main` only when the node had a title, so Back onto stock LuCI's untitled `admin/status/nftables/iptables` (the one node on 24.10, 25.12 and master; 3 more in luci-app-olsr on 24.10) left the clicked page's title in the `<h1>`; the heading, the tab title and the live region now come from one `title` value.
- **The bar re-fits when an indicator pill's text changes, not only when a pill appears or leaves.** The observer on `#indicators` ran the fit only for a pill added or removed, so a label that grew while the poll was paused ("刷新" to "已暂停", "更新中" to "一時停止中") left the menu wrapped until something else woke the pass (a label change ran `fitChrome()` 0 times, a pill arriving once); `ui.showIndicator` writes the label only when it differs, so the fit runs per real width change, not per poll tick. A unit test holds it: `fitChrome()` runs 1 time on a `characterData` record in `#indicators`, 0 before the fix.
- **Uploading a pattern or a login photo no longer pins this browser's Wallpaper mode, and a mode picked during the upload stays as picked.** The forced apply wrote `fs-wallpaper` to localStorage (pinning a browser that was following the router default) and, for the photo, re-stamped `data-wallpaper` with no dropdown update when the user changed it during the upload; the Choose row is only visible once that mode is already picked, so the forced apply changed nothing on screen.
- **Escape in the search palette closes only the palette, not a menu flyout opened by keyboard under it, and a held Space or Enter activates an Overview card header, an indicator pill or a menu section header once, not at the key-repeat rate.** The menu's document keydown handler ignored that the palette had already handled the key, so one Escape dismissed two layers (palette and flyout) and moved focus to the flyout trigger instead of the search button; it now skips an Escape that is already `defaultPrevented`, and a second Escape closes the flyout. The keydown handlers in `wireActivate` and `wireSpaceKey` called `activate()` on every auto-repeat (~30/s), so a held Space toggled a card open and shut about 30 times a second; `preventDefault` still runs on every repeat, so a held Space does not scroll the page. Unit tests fail the suite when a held key activates more than once.
- **The navigation progress bar no longer sticks full-width and then runs backwards after two quick navigations in a row.** The 300 ms fade cleanup shared one timer slot with the 150 ms show-delay, so a navigation started inside the fade cancelled the only timer that removes `data-state="done"`; if it also ended in under 150 ms the bar stayed `done`, and the next slow navigation animated it from `scaleX(1)` down to `scaleX(.8)`. The cleanup now has its own timer that `progressStart()` does not clear. A slow navigation that starts while the bar is still fading also restarts it from zero instead of shrinking it from full width to 0.8 over 2 s (scaleX 1, 0.915, 0.863, 0.842 … before; 0, 0.372, 0.547, 0.634 … now). The same file holds the fade cleanup.
- **A polled table (DHCP leases, connections) or a table whose header is a `<thead><tr>` or parsed `<tr><th>` row no longer misses the fit cache, so it stops outgrowing its column and no longer re-measures every tick.** `ui.Table.update` keeps the `<table>` and replaces its `.tr` rows, but `markBreakColumn` returned at once while the cached column matched, so the new cells stayed unmarked: the table overflowed, the fit cache missed, and every tick re-ran the strip plus 3 or more `overflows()` reads and the per-column `getComputedStyle` walk, and mid-scroll the table was clipped by `.fs-main` with no scrollbar until 400 ms after the scroll stopped. The guard is gone (`classList.toggle(token, force)` on an unchanged cell queues no mutation), and the mid-scroll pass now re-writes the mark on a fitted table without reading layout. The scroll-jank gate now goes red on this: it read the table's `_fsBreakCol` expando, which survives a row swap, and now reads which cell carries `.fs-td-break` and swaps the rows itself mid-scroll on Processes at 768px; with the fix reverted it reports 1 re-decision and 0.1013 layout-shift, with it none. Tables whose header is a `<thead><tr>` (luci-app-lldpd filter, luci-app-filemanager) or a parsed `<tr><th>` row missed the cache too: the slot-cache key counted the `<thead>`'s one child (`1`), a `<caption>` (`0`) or the table's row count instead of the title row's columns (4 columns read as `1`); `shapeOf()` now shares the header lookup and title-row rule with `tagDataTables()`.
- **An app stylesheet's `@import`ed rules can no longer repaint the chrome, and a re-hosted `<link>` keeps its `media`, `alternate` and `disabled` gating.** The fence walked a sheet's own rules and never followed an `@import` to the sheet behind it, so `* { padding: 0 !important }` imported by an app's `<style>` stayed unfenced and unlayered and beat every layered chrome rule; it follows `CSSImportRule.styleSheet` now. A re-hosted `<link>`'s import was fenced by a 1 s `requestAnimationFrame` deadline, so one landing later on a slow link stayed bare for the life of the document; the fence now runs on the shim's `load` event, which fires once the import is readable in Chromium, Firefox and WebKit, and a fence that cannot read the loaded import still says so in the console. An import still loading when a `<style>` is re-hosted stays unfenced on its own page in Chromium, Firefox and WebKit (it is still switched off on other pages). The shim also appends the link's `media` after `layer(theme)` and leaves `rel="alternate"` and `disabled` links alone, where a print-only or colour-scheme-scoped sheet used to become always-on. A real-CSSOM smoke check holds the import fence and unit tests the re-hosted link (media kept, alternate and disabled links left alone). A page no longer loses its own copy of a stylesheet that another app also injects: the duplicate-sheet cleanup compared bytes only, so when app Y injected the same CSS as app X, Y's live copy was removed and X's copy, disabled on Y's page, stayed (0 sheets painted on Y, 1 disabled copy of 2); the key now starts with the sheet's owner, so copies of one owner, and unowned copies, still collapse while each owner keeps its own, and a unit test holds the per-owner dedupe. A view stylesheet link the app marks `rel=alternate` or `disabled` and enables later is re-hosted and fenced at once: enabling adds no node, so the childList observers never saw it and its unlayered CSS painted over the chrome until the next navigation; each skipped link is now watched for `rel`/`disabled`, and the smoke gate checks both flips gain exactly one shim (Firefox, suspected of keeping two `@import` shims on a re-added link, measured 1 shim, same as Chromium).
- **`contentWidth()` follows the Content width slider instead of answering the old cap until a reload.** `shellGeometry()` keyed its memo on `data-content-width`, which nothing writes, so after a drag to 2000px it still reported 1224 where the column is 1944. The key is now the inline `--fs-content-max` the slider and `head.ut` write. No fold or card threshold moves: 500 and 568 both sit under the 1280 minimum cap.
- **An upgrade no longer logs out a restricted admin whose login lists the Footstrap group only in `read` and whose session already has the read scope.** The postinst session sweep counted the group in either `read` or `write` as a grant, but rpcd hands a login the group's write table only when it lists the group in `write`, so a re-login gave such a session nothing. On owrt2512 the old sweep ended 5 of 6 stale restricted sessions, one of them a read-only login that already held `uci/footstrap/read`. It now ends a session only when a fresh login grants more: the group in `write` while write is denied, or in `read` while read is denied (the case that hides the Footstrap menu item) — 4 of 6 ended, the read-only session with the scope kept.
- **A failed build step, a path with a space, a malformed `fs:probe` export, a bad version stamp or a multi-line template string can no longer ship green, and `dev-sync.sh` installs what the package installs.** `strip-build.sh` sent its "not a whole export entry" warning down the stderr channel it read its drop counter from, so the text landed in a `$((…))` and the build died with `arithmetic expression: expecting EOF` (exit 2); it now counts drops with `grep -c`, prints file and line, and exits 1 (a stray `bar /* fs:probe */` with no comma: exit 1 on gawk, mawk and busybox awk, file untouched). `mangle-tokens.sh --rewrite` passed its map path to awk with `-v`, which expands escapes, so a path holding `\t` read 0 map lines (CSS renamed 2 names, JS kept `--fs-accent`, exit 0); it now uses `ENVIRON`. Its seam rewrite ran as `awk … > tmp && mv` inside `for f in $(find …)`: a failed awk left a green build with `*.tmpNNN` in the package, and a path with a space split in two; it now walks a list file and exits non-zero on the first failure. The four `strip-*.sh` scripts are one `strip-build.sh <mode> <dir>` (the staged package is byte-identical, -45 lines); it refuses a shell file that lost its `#!`, a `#` line inside a quoted string (naming `file:line`) and, for templates, a quoted string spanning lines inside `{% %}` or `{{ }}` (0 of 5 templates have one). A `/` after `return`, `case`, `in`, `delete`, `else`, an operator or `=>` starts a regex literal, as in ucode's lexer (7 of 8 such shapes were refused by the first version). `build-css.sh` ignores a `{` inside a comment or string when it finds the end of the `@layer` wrapper. `stage.sh` ends with `chmod -R u=rwX,go=rX` (5 files at 0600 and 4 directories at 0700 left the package unreadable, and uhttpd answers 403) and refuses a version or tag outside `[0-9A-Za-z._-]` before it wipes `dist/` (6 hostile shapes, all refused). `Build/Prepare` copies `LICENSE` where `PKG_LICENSE_FILES` resolves it and `makefile-contract` fails on a named file with no copy line. `dev-sync.sh` writes `footstrap.<lang>.lmo` and removes the old `footstrap-theme.*.lmo`.
- **A working button draws its spinner in its own label ink and keeps its label colour, and the apply/rollback dialogs keep their button fills.** The glyph was masked with `--on-color`, which still held the pre-theme role colour, so it came out the colour of the fill under it: Save #fff on its #deeaf7 tint 1.22:1 (1.44:1 in dark), GridSection Edit 1.00:1 light and 1.22:1 dark, FileBrowser Delete danger on danger 1.00:1. Separately `.spinning { color: var(--fs-dim) }` out-ranked the solid fills on source order and dimmed their labels to 2.24:1 in light and 1.00:1 in dark (modal Save, FileBrowser Delete). The glyph is `currentColor` on `.btn`/`.cbi-button` now, the dim rule skips buttons, and `--on-color` is gone (no reader left); a bare `.spinning` paints its glyph in the palette ink `--fs-text` instead of the old black/white pair, so a foreign `:root { color-scheme }` cannot turn it against the theme. `.cbi-button-action.important` and `.cbi-button-negative.important` stay in the fill rules because they out-rank the neutral `input[type=button]` paint that dockerman's buttons meet. `docs/gallery.html` renders the spinning Save, Save & Apply, Edit, Delete and filled variants, none of which it did. `.alert-message .btn` (0,2,0, after the fill rules) repainted every button inside the modal panel2/text, so the destructive "Apply unchecked" read as the same grey as "Cancel"; it now sets size only and the accent hover skips the filled variants. The hover lift list also gains `.btn.primary` and `.cbi-button-remove` (both filled, neither lifted) and loses neutral Apply/Save, whose hairline vanished on hover (System "Sync with browser", Connections lookup toggle).
- **The Table Filters row stays visible when a config table cards at 992px and narrower.** The card hid the whole `<thead>`, and the filter row (opt-in under System → Language and Style) lives inside it, so on firewall rules, forwards, zones, Network → Interfaces and dockerman every filter field was gone on a phone and in the 968px-wide zones column; in the gallery all 4 controls of the row rendered at 0x0. The title and description rows stay hidden, a card repeats every label; each filter field now takes one line of the card.
- **The brand no longer jumps 12px sideways (10px on a phone in the sidebar layout) once the page finishes loading, and the mode switcher no longer shows in the collapsed rail.** An id rule (`.fs-sidebar #modemenu`, specificity 1,1,0) forced the mode list to `display: flex` and out-ranked every `.fs-modemenu` hide rule (0,1,0 to 0,6,0): the still-empty list was a flex item adding one gap ahead of the brand until `menu-footstrap` rendered, and a multi-mode strip stayed visible in the rail. The strip now shows only at two or more modes, and its 4px top margin in the sidebar, dead behind the same rule, applies.
- **On a phone every text field the theme sizes, native select and the search palette input is 16px or more, so iOS Safari no longer zooms the page on focus, and a form dropdown no longer overflows a field narrower than 210px.** The phone rule `font-size: var(--fs-type-lg)` was (0,0,1) and lost to `select.cbi-input-select`, `.cbi-value-field select`, `.cbi-select select` and `.cbi-select select:focus` (13px; the System Log facility/severity selects; a view's own inline size stays: the read-only System Log textarea keeps 12px), and at Compact density the token itself is 14.4px; it is now `max(16px, var(--fs-type-lg))` on those selectors, on `.fs-search-input`, on the 11px Appearance hex field and on the 11px Table Filters inputs (`.table.cbi-section-table .cbi-section-filter`, 0,3,0). The phone dropdown cap sat in a `@media` that adds no specificity, so the 210px floor of `.cbi-dropdown:not(.btn):not(.cbi-button)` stayed at 320px; the floor is now `min(210px, 100%)` there.
- **Windows High Contrast keeps keyboard focus visible, a closed dropdown no longer shows its value as a selected row, and the poll glyph, help icon, spinner and checkbox and radio marks no longer vanish.** Forced colors drops the box-shadow ring, and 15 themed rules set `outline: none` at up to (0,4,1) or in the page layer, so the 2px `Highlight` outline at (0,1,0) lost everywhere: buttons, fields, selects, dropdowns, tabs and search showed no focus at all. It now carries `!important` (`#maincontent`, which the router and skip link focus, keeps its deliberate none), and the selected-row repair is scoped to `.cbi-dropdown[open]` so every closed CBI select stops painting its value as a `Highlight` fill. A glyph drawn as a background fill cut out by a mask went Canvas on Canvas: the poll glyph kept 0 of the 103 ink pixels its pill shows at rest (the collapsed rail button 0 of 97), and a checked checkbox or radio was pixel-identical to an unchecked one. The fill is now a system colour, with `forced-color-adjust: none` on exactly those boxes: ButtonText while polling and GrayText when paused for the poll glyph, so the paused state still reads.
- **Software's Available/Installed/Updates strip no longer prints, the fixed pattern wallpaper no longer prints, and the strip now follows the density escalation like every other tab strip.** `ul.cbi-tabmenu.mode` (0,2,1) and its `> li > a` (0,2,3) variants outranked the print hide `.cbi-tabmenu.cbi-tabmenu` (0,2,0) and the `.cbi-tabmenu.fs-dense1`/`.fs-dense2` pill rules (0,2,2), so the strip kept its card on paper and `fitTabStrips` escalated it with no effect; the variants duplicated the `.cbi-tabmenu` declarations exactly and are removed from `40-tabs.css` and `95-a11y-media.css` (only `ul.cbi-tabmenu.mode > li` stays, in the `max-width` rule, to beat `.cbi-tabmenu > li`). The pattern layer's print hide was `.fs-pattern.fs-pattern` (0,2,0) against `:root[data-wallpaper="pattern"] .fs-pattern { display: block }` (0,3,0) and relied on source order; it is `.fs-pattern` four times now, (0,4,0).
- **A button label wraps between words, not inside them, wherever the theme lets it wrap, and the wrap-anywhere body is held once.** The reset gave every button `word-break: break-all`, set in `base/10-reset.css`; it is inert while the label cannot wrap and breaks it at the first letter that overflows once it can — on a phone, in an alert’s action row (`.fs-main .alert-message .btn`, `white-space: normal` at ≤767px), `Применить без проверки` printed as `Применить бе` / `з проверки` and `Apply unchecked` as `Apply uncheck` / `ed` in a 170px alert; now `Применить ` / `без проверки`. The reset line and the two hand-written undos (the 360px container rule and the assoclist button) are gone. `overflow-wrap: anywhere` on those alert buttons keeps the escape for one word wider than the alert, which `break-all` was there for: `break-word` was tried first and does not hold, because the button is `inline-flex` and keeps its min-content under it — a 496px word overflowed a 320px button and was clipped by `.fs-main`. In a container of 360px or less the same `anywhere` lets a single over-long word break instead of overflowing: a 561px label that stayed 561px in a 340px column under `break-word` is 340px. `#modal_overlay .modal label.btn` and the `fs-view` 360px button rule carried the same 3 declarations unpinned, which turned `css-dup` red; both copies are now one `@mirror btn-wrap/anywhere` group, computed styles unchanged.
- **Dragging an entry over a dynamic list now shows where it will drop.** The 1px `border-top` drop line was written in the base layer, so the theme's `border` shorthands on the chip, the add field and the add button overrode it in all 3 targets (computed `border-top` stayed hairline / `0` / `0`); one theme rule at (0,3,0)/(0,4,0) now paints it in `--fs-text`.
- **A disabled checkbox, radio button or toggle switch now paints at the same 0.6 (0.45 in the dark modes) as every other disabled control instead of 0.36 (0.20).** `base/30-forms.css` set `--fs-disabled-opacity` on the `<input>` and again on its `::before`/`::after`, and the theme draws the box, the tick and the switch knob with exactly those pseudo-elements, so the two multiplied: 0.6 x 0.6 = 0.36 light, 0.45 x 0.45 = 0.203 dark, against 0.600 and 0.450 on a disabled text input or `button.cbi-button`. The four pseudo-element selectors are dropped; `pointer-events` and `cursor` are inherited from the host, so nothing else changes. Measured with a computed-style probe on a disabled checkbox, radio and toggle switch, HEAD against the worktree: effective opacity 0.360 to 0.600 light and 0.203 to 0.450 dark, the host and a disabled text input unchanged. A disabled switch also no longer repeats the opacity `base/30-forms.css` already sets.
- **The Search row in the sidebar and the rail shows its hover plate and its open plate again.** A `background: transparent` on the full-width footer rows sat at specificity (0,4,0) and out-ranked the shared `.fs-themerow:hover` and `[aria-expanded="true"]` plates at (0,2,0), so Search stayed bare while the menu items and Log out lit up; the base is already transparent, so the declaration is gone.
- **The 25.12 PoE power line on Overview port tiles is readable in dark mode.** `29_ports.js` writes `style="color:#000"` on the "⚡ 15.4 W" and "searching" spans, which is 1.65:1 on the dark tile (#2d333b) where AA wants 4.5; a flagged rule now paints them with the text token. The port name's `font-weight` is dropped as well: the stock inline `font-weight:bold` always won, so the declaration never applied and names render at 700 as before.
- **An anchor jump or `scrollIntoView` in the top layout and the narrow bar no longer stops under a bar taller than 46px.** `scroll-margin-top` read the designed `--fs-bar-h` (46px) while the bar grows when the brand wraps or the menu or cluster takes a row; inside `.fs-main` it now reads the measured `--fs-bar-live`, the value the sticky table header already used. The search list, the modal and the sidebar before the first fit keep 46px.
- **Right-to-left pages mirror their dropdown clamp, select chevron, indents, toggle knob and chip remover, and Hausa no longer renders right-to-left.** A bar dropdown clamped only the right edge, but under `dir=rtl` the panel is anchored at `right:0`, so it overflowed the left one (a 220 px panel on a 390 px viewport started at -130 px); it now clamps at the inline-end edge through `inset-inline-start` (unchanged in LTR). The move to logical properties had converted every longhand and left the four-value `margin`/`padding` shorthands, the table corner radii and the sticky first column on physical sides, so help text, list chips, lists, tables and the sidebar accordion kept their indent on the left, the rounded table corners landed on the inner ones, and the pinned name column of a wide table (`.fs-xscroll`, `left: 0`) did not stick at all. They now use `margin-inline`, `padding-inline`, `inset-inline-start` and the four logical corner radii (Chrome 89, Firefox 66, Safari 15, all below the floor; classified in `tools/css-floor.mjs`). Measured on the gallery at 1280 px: with `dir=rtl` 117 of 1026 elements now mirror their margin, padding or radius, and with `dir=ltr` 0 of 1026 change. The dropdown label's inline-start margin and the multi-select checkbox's inline-end margin mirror too (`margin-left` 12px → `margin-right` 12px on 3 labels, `margin-right` 4px → `margin-left` 4px on 6 checkboxes in the gallery; LTR unchanged). `background-position` has no logical keyword, so the select chevron stayed on the right and the text ran under it; `:root[dir="rtl"]` now flips the position, swapping the two bands' offsets (mirrored as they were, the chevron draws as an inverted V), and the clearance is `padding-inline-end`; the `rtl` pass of computed-diff shows 7 selects changing (`padding-left` 12px → 32px, `padding-right` 32px → 12px), 9 elements changing `background-position` (those 7 and the 2 `.cbi-select` DIV shells) and 0 differences at 1280, 390 and forced-colors. The checked toggle knob's travel was a physical `translateX(+18px)` from an inline-start origin, so on ar/fa/he pages it left the pill; it is now `--sw-travel`, negated under `[dir="rtl"]`, and the dynamic-list chip remover rounds its outer corners with logical radii instead of a physical `0 sm sm 0` that faced the text. The `dir` list in `partials/head.ut` held `ha`, which CLDR gives the Latin script (`Intl.Locale("ha").maximize().getTextInfo()` is `ltr`), and lacked `ug`, which is `rtl`; it is now the 13 base subtags whose CLDR default script is right-to-left (ar, arc, ckb, dv, fa, he, khw, ks, ps, sd, ug, ur, yi), and its comment names that criterion and the four catalogues (ar, fa, he, ur) luci-base ships instead of "three".
- **Engines without `color-mix()` (Chrome 108-110, Firefox 101-112, Safari 15.4-16.1) or relative colour (below Chrome 119 / Firefox 128 / Safari 16.4) keep the palette: dark-mode accent tint, Increase Contrast borders and focus ring, primary buttons and button ink.** The dark palette blocks and the `prefers-contrast` block re-declared `color-mix()` tokens at a higher specificity or in a later layer than their static twins, so the tokens were invalid at use: 69 `var(--fs-hairline)` borders and the focus ring vanished, and so did the Dropdown row's keyboard focus. `--fs-accent-soft` now keeps its formula on `:root` and the dark blocks only re-state `--fs-accent-soft-mix` (15%, 14% in hicontrast); the contrast block is wrapped in `@supports (color: color-mix(…))`. Values with `color-mix()` are unchanged; the twin count was 26 tokens, 28 declarations, not 33. Appearance's hue and hex axes (accent, good, warn, danger, tint) derive their tokens with `oklch(from …)`, above the 108 / 101 / 15.4 floor; below it the declaration is invalid at computed-value time, `--fs-accent` and the three status fills go unset, and a primary button became a transparent fill under white `--fs-on-accent` ink, invisible on a light panel. `03-palettes.css` now wraps the tint and hue rules in `@supports (color: oklch(from red l c 40))` and the hex-ink rules, which do math on channel keywords, in their own `@supports (color: oklch(from red clamp(0, (l - .62) * -100, 1) 0 0))`, so an older engine keeps the palette's own colours and the axes are plainer, not broken; modern engines are unchanged, specificity and source order do not move. The black-or-white ink for a `#rrggbb` Accent, Good, Warn or Danger is computed from its OKLab lightness (threshold .62) in `fs-axes.js` and in the `head.ut` pre-paint, where the hex is applied, instead of by a CSS relative-colour rule: `#ffcc00` kept the palette white at about 1.5:1 where AA wants 4.5.
- **The System → Footstrap sliders can no longer offer a value the page clamps.** Each of the six sliders (content width 1280-3840, rounding 0-20, tint 0-200, pattern size 40-1600, pattern strength 0-100, photo dim 0-100) now reads its range from the axis that validates it, so the 12 range literals in the Appearance page are gone.
- **`fsFit = off` now really stops the floors.** `holdFloor()` ran from every scroll stop even with the fitters switched off, so the dev switch left `data-fs-floor` boxes behind; it now returns first, and docs/anchoring.md is true again.
- **The component gallery now sits under `#view` like a LuCI page, so the phone-width button wrap rule reaches it and `npm run pseudo-loc` is clean again.** The rule is scoped `#view .cbi-button` on purpose (it outranks `.cbi-section-actions .cbi-button`'s nowrap), but `.g-wrap` was no `#view`, so long pseudo-localised labels stayed one unbroken line: 13 overflow findings at 320px (up to 50.8px past the row in the Buttons section, 19px in the alert action row); now 0 across 320/390px and all three densities. The Modal section moved after the wrapper, outside `#view` like the real `#modal_overlay`, so its `#view`-or-`#modal_overlay` fixtures keep testing the id. No stylesheet change.
- **`spa-parity` no longer reports a missed staging window on a freshly booted 24.10 router.** Overview paints at 3.1-6.4 s there and the router queues a click behind that first render, so the fixed 1400 ms wait clicked before any stage existed; the gate now waits for the origin page to paint (and flags one that never does) before each staging and navigation attempt.
- **The gates measure what they claim: more pages, more properties, forced colors and RTL, and the sheet a router gets.** `spa-parity --pages` compares the Overview and an untitled page such as `/admin/status/nftables` (it compared 0 pages) and the page heading, so a click that paints a different `.fs-title-main` or `document.title` than a load is a finding, and a run that compares 0 pages exits 1. The axes gate fails when any slider limit or default drifts between the JS, head.ut and the CSS token (all 6 sliders, min, max and default in 4 places each, plus the colour pre-paint's ink stamp; proven red on 5 mutated copies), sees a storage key with a digit, and looks for the head.ut ink call only in the hex or hue branch of `colour()`; the `select-shape` stub models a table whose first child is its `thead` (it fails 4 of 7 against the pre-fix `shapeOf`). The gallery draws the disabled toggle, checkbox and radio, the Appearance fold and action rows and the dense tab strips: `computed-diff` read 0 on `.cbi-checkbox > input:disabled`, `.fs-ap-actrow .btn` and `.fs-dense1/2` tab padding, and deleting each rule now shows 2, 60 and 284 differences. `computed-diff` gained a forced-colors pass (1280) and an RTL pass (390), `a11y` fails when a forced-colors repair selector reaches no element (23 checked) or keyboard focus loses its Highlight outline (186 elements), and `pseudo-loc` gained a mirrored RTL point; each was proven red on a real defect in a scratch copy (104 `computed-diff` differences for the pre-fix dropdown selector, 14 `pseudo-loc` self-overflows at 390/rtl and 0 at the LTR points for a nowrap flex label title). `computed-diff` measures the sheet a router gets, so a fault in `mangle-tokens.sh` (one `}` dropped) reads 22,812 differences instead of 0; it also measures `::before`/`::after` (deleting `.cbi-progressbar::after` reads 66; 105 pseudo-elements beside 1,129 elements), `vertical-align` (a deleted switch rule reads 42), `mask-image` (an edited data URI reads 12) and `background-position` (72 properties in all; deleting the RTL select chevron rule reports 9 in the `rtl` pass, where all six passes read 0 before). Each side is its own document, since two sheets can map the private tokens differently; `--control` still reads 0. `smoke --staged` runs the nine modules, `header.ut` and the axis order on what `tools/stage.sh` leaves, so a module cut at half or a dropped `require` pragma fails it. CI's ucode compile reaches `partials/*.ut` (2 templates no gate compiled), `pr-watch.sh` no longer reports "CI passed" for a head with zero check-runs, and `makefile-contract` catches `reload rpcd` and `restart rpcd` as well as `rpcd reload`.
- **Gate tools leave no scratch directory in /tmp or flock behind, `computed-diff --against` builds its ref without a shell, and `install-check` no longer installs on a stand another gate is measuring.** Each build of `cascade.css`, `size-budget` and `build-icons` left an `fs-css-*`, `fs-js-*` or `fs-icons-*` directory behind and the test suite left `git-guard-*`; all are removed on exit now, and the reference sheet goes through `git archive` as an argv entry, so a ref such as `$(touch x)` is rejected instead of executed. A lock wait that gave up killed only the `sh` wrapper, so the waiting `flock` survived and later wrote a dead pid; now `flock -w` ends the wait itself, and a test with a fake `flock` fails if it ever kills the wrapper instead. `install-check` takes the stand lock and trusts a lock `ci-local` hands down only when the pid is alive, the lock file names it and the flock is really taken, so a stale `STANDS_LOCK_HELD` with a live unrelated pid no longer lets it install on a stand another gate is measuring; its log goes to `../tmp` and is removed on a pass. `jsmin-verify` runs from any directory, and `changelog.mjs add` computes both files before writing either.
- **The chrome, specificity, floor, drift and colour gates read their facts from libraries and source files, not hand-kept tables, so a new palette cannot be skipped.** `chrome-fence` takes "inherited" from mdn-data (the hand list wrongly allowed non-inherited `text-decoration-color`), the 1,7,0 specificity cap moves to stylelint's `selector-max-specificity` (about 60 lines of `css-metrics` gone), `css-floor` detects `:has()` outside `:is()` in one walk, and `audit.py` strips comments and strings in one regex pass so a `"/*"` string no longer hides the rest of a file. `fork-drift` reads its not-sent list from `sync-luci-fork.sh`; the lint rule trusts only a bare `iconSvg()` call; `jsmin-verify` is plain text; `devkit-build` drops an inliner that never inlined. `matrix()` reads the palette list from `03-palettes.css` instead of a hand list, the two gallery gates that rasterise (export-tier, placeholder-ink) share one canvas rasteriser (`installRgba`), and the a11y gate checks the gallery fixture once on a probe page (node floor, both exclude selectors) instead of 30 times, one per combination.
- **live-audit no longer loses a page error thrown while resizing or arriving, and prints a new finding once.** The `console` record now runs after the resize and arrival passes, and `noname` is signed at width 0 (a missing accessible name does not depend on width), so one unnamed control is one baseline entry: `noname` rows shrink from 648 to ~108.
- **Gates and the CSS build no longer pass or fail open when they measured less than asked.** `--only` with a stopped stand id exits 2 instead of dropping it; live-audit exits 1 on a page whose goto failed or whose CHECK threw, and refuses `--update`/`--prune` then; pseudo-loc fails on a gallery under the shared 200-node floor (853 measured) as a11y and computed-diff already did; `computed-diff --max abc` exits 2 instead of passing on NaN, and it bounds its animation wait at 5 s and fails on a timeout; the floor gate fails when it measured no floor at all; `scroll-jank` exits 1 on 0 scrolls measured and reports shift -1 where the engine has no `layout-shift` (Firefox); `spa-parity` prints each stand's own page count; axes counts listAxis (3) and surfaceAxis (4) calls; smoke reads only the keys of an `extend({…})` and bounds the `@import` load wait at 3 s. `build-css.sh` dropped the last line of a file instead of its wrapper's closing `}`, so a balanced rule after the `@layer` block died with "unbalanced braces (1021 { vs 1022 })", and a rule after a file's `@layer` wrapper is now rejected with its `file:line` instead of being silently moved into the layer; a failed `flock` in wait mode exits 2 instead of running unlocked. Live gates list running OpenWrt stands only, and `scroll-anchor` try-locks each `-b` twin (`stands-<id>.lock`) and measures the base alone when it is taken (`--quick` locks only the stand it keeps). Smaller: the floor gate no longer waits 13 s per page for a release that lands within 600 ms; `fit-quiet --engine` launches the engine it names (firefox included) and rejects an unknown one; `devkit-build` accepts `url( 'data:x')`; `pseudo-loc` stops counting empty attributes; dead probe fields and two unreachable pinned pages (`system/flash`, `status/iptables`) are gone from the anchoring gates; the icon, gallery and playground comments fit 15/8 lines.
- **`live-audit --prune` no longer drops an entry another stand still reproduces.** With several stands in one run it keeps every baseline entry that any stand reproduced, removes only those none did, and prints each dropped key instead of a count.
- **The rail's collapse arrow turns again instead of flipping.** Moving its rotation from `transform` to the `rotate` property (for right-to-left) left the 200 ms transition on `transform`, so the arrow snapped, and the earlier right-to-left note that `rotate` "already animates" it was wrong. The transition is on `rotate` now: 9-12 intermediate angles per engine over 320 ms in Chromium, Firefox and WebKit (one sample per frame, so the count follows the frame rate; the 180° end angle is not counted), against none before, and none under `prefers-reduced-motion` like every other `--fs-dur-move` user.
- **A dropdown carrying `.hidden`, or a dropdown or page-action button carrying `.hide-sm` or `.hide-xs`, is now hidden, and the iOS zoom floor is one token.** About 35 control declarations that restated an earlier rule are gone; the `display: inline-flex` on the dropdown out-ranked `.hidden`, and the one on the dropdown's `.btn` form and the page-action button out-ranked `.hide-sm` and `.hide-xs`. The 16px iOS zoom floor is `--fs-type-field` instead of `max(16px, …)` spelled three times and a seven-selector list in `theme/90-responsive.css` that repeated rules only to outrank them; the shared disclosure chevron moves from `pages/20-overview.css` to `theme/45-misc.css`. Computed styles are otherwise unchanged (computed-diff 0 at 1280 and 390 px, 4 points).
- **A refused or malformed delete reply no longer reads as a removed upload.** `fs-assets.js` dropped the `parseInt`/`isNaN` normalisation of the `file.remove` reply, which is always a number on 24.10+, so an unexpected null now rejects instead of passing; also dropped 8 defensive branches (a `try` around `DOMParser`, `localName || nodeName`, two `!file` guards) that no DOM state or caller reaches.
- **A div-based `.table.fs-dt` outside a section no longer puts its sticky header 46px over the first row.** A bare table with no `id` (luci-app-roamd) kept the generic `overflow: hidden` and became its own scroll container; every `.fs-dt` now shares one frame (GitHub #67).
- **The photo wallpaper no longer disappears on Edge, Vivaldi and Opera when the OS reports reduced transparency.** The `prefers-reduced-transparency` block set the photo scrim to the opaque page colour, so the shell rendered as one flat colour (Chromium 1400x800: photo gone with the query emulated, visible without). The photo is the admin's explicit choice and every card is already opaque, so the block is deleted (#66).
- **A browser extension that replaces the global `_` no longer breaks every page after the first.** `navigate()` now takes a full load when `_('')` is not a string (a lodash/underscore `_` returns an object, so LuCI's `_(…).format` threw `is not a function` on each following view); a full load restores LuCI's `_`.
- **Installing on OpenWrt 24.10.0-24.10.2 is refused with a clear message, and Appearance there shows a notice instead of "ui.RangeSlider is not a constructor".** `ui.RangeSlider` reached openwrt-24.10 by backport in 24.10.3, so the floor is now 24.10.3; run sysupgrade.
- **A div-based `.table.fs-dt` outside `.cbi-section` (luci-app-roamd) gets the same cell padding as a real table, and an app's own column padding on a real table still wins.** Its `.th` sat at 8px where every other data table has 10px, because the padding rule still keyed on `table.fs-dt`. The cell-padding, frame, corner and placeholder rules now key on `:is(table, div).fs-dt`, which scores like `table.fs-dt`, so luci-app-filemanager's `.table td:nth-child(1)` keeps its 5px instead of losing to a 12px cell rule (Name padding-left 5 -> 12px, the 70px Permissions column clipping more); `npm run tables` fails if any of those keys goes back to `.table.fs-dt`.

### Security

- **Uploading the login background or pattern no longer needs `file.exec` rights.** The upload form now sends `filemode=644` and cgi-io sets the mode itself, so the ACL drops `exec` and both `/bin/chmod 644 …` grants (2 exec grants → 0) and one rpc round trip per upload; a failed chmod still rolls the upload back.
- **An uploaded SVG is sanitised by an allowlist and keeps its internal `<style>` and raster `data:` images; the session-cookie read through `<h:frame src="javascript:…">` is closed.** `_sanitizeSvg()` deleted every `<style>` and every `data:` href, so an Adobe Illustrator export came back as black blobs and an embedded bitmap lost its source. A `<style>` now stays unless its text holds `@import`, `expression(`, an image function taking a bare string (`image-set(`, `src(`) or a `url(` that is not a same-document `#fragment` (hex escapes and entities resolved first). An href (or `ping`) stays only as a `#fragment` or a png/jpeg/gif/webp/avif/bmp `data:` on an `<image>`; that replaces a denylist that missed `https:host`, `https:/host` and `\\host`, which fetch on Chromium, Firefox and WebKit. Elements are an allowlist too: only SVG-namespace elements stay, so `<h:frame src="javascript:…">` (it read the session cookie on a direct open without the CSP in all three engines), `<h:img>`, `<h:meta refresh>`, MathML and editor metadata go. Any other attribute that reaches off the document by the `style` test is removed (`fill="url(http://host/x)"` fetched on Chromium, `mask` and `cursor="image-set(…)"` on all three), as is an animation whose `attributeName` is `href`, `xlink:href` or `ping` (WebKit followed `<animateTransform attributeName="href">` on a click). A `<style>` with an element inside is removed whole, since `@imp<x>z</x>ort` is `@import` to the CSS engine. A hex escape ended by CR LF is one whitespace, an href loses Tab, LF and CR as the URL parser drops them, and the CSS test uses CSS whitespace, so `u\72`+CR LF+`l(`, `da&#9;ta:` and `url(<NBSP>#a)` no longer slip through. An out-of-range CSS escape (`\FFFFFF`) no longer aborts the upload with "Invalid code point 16777215": zero, a surrogate and anything above U+10FFFF decode to U+FFFD (4 escapes asserted). Both relaxations hold only because the file is painted as an image and a direct open is answered with CSP `default-src 'none'; sandbox`.
- **The login template escapes every attribute of a backend's `auth_fields`.** An attribute value from a backend's `auth_fields` is no longer written into the form unescaped.

### Performance

- **Polled table refreshes no longer wake the select scan.** The select observer scheduled two document-wide `querySelectorAll` calls plus a `choicesKey()` pass over every enhanced select for each `.table` a poll added, and for `value`/`selected` attribute records its check always dropped; it now wakes only for selects and `disabled` flips.
- **The installed package is smaller: the maintainer scripts carry no comments (1984 of the 3239 B postinst and 1075 of the 1592 B postrm), the 24.10 `.ipk` is 6,974 B smaller and the signed 25.12 `.apk` about 2.8 KB.** The reasons moved above the `define` in the Makefile, where make drops them; the bodies are code only, so no router stores them in `control/postinst` or the apk scripts (apk keeps the postinst twice). The `.ipk` goes 69,065 → 62,091 B and the signed `.apk` 65,812-65,818 → 62,968-63,053 B, with identical contents. owfeed 0.5.5 writes the `.ipk` streams at the best deflate level (-3,767 B) and `compression: zopfli` on all three packages takes another 3,207 B; the three `.ipk` together go 77,363 → 69,692 B. The `.apk` shrinks inside `owfeed sign`, which the release job runs, so the file on the release page is smaller and a feed that re-signs it re-compresses it; the random ECDSA signature moves the signed file by up to 85 B between signings (10 each), so only the unsigned build (65,707 B) is byte-reproducible. Packing takes 2.7 s instead of 0.05 s and two builds stay byte-identical; the unpacked data and control trees match the old packages file for file. CI had also been running owfeed 0.5.1 and owlab 0.6.1 under refs that said 0.5.4 and 0.6.5, because the `version:` inputs Dependabot never moves outranked them; the inputs are gone and the refs are owfeed 0.5.5 and owlab 0.6.5.
- **Mid-scroll tables read the window width once per pass, not once per unanswered table.** On classic-scrollbar engines each `chrome.contentWidth()` call forced a layout that the previous table's class write had just dirtied; N fresh tables cost N forced layouts, now one.
- **The playground tarball is a third smaller (671,751 → 444,559 B, -33.8 %).** The recorded ubus/menu data ships once as `pg-data.js` instead of inlined into every page, `replay.js` reuses lib's `requestKey` instead of its own copy, and each replay blob URL is revoked on `loadend` instead of leaking.
- **Cold admin pages load less JS: the release JS is 2,687 B smaller, and the diagnostic trails, meter annotation and axis code stay out of the pages that never use them.** Meter annotation ships with the Overview module only, not on every admin page. The role, aria-value and warn/danger code (~1.1 KB minified) moved out of the module every page loads into `fs-overview`, and inverted bars now share the one threshold rule applied to `100 - level`. Every admin page downloads a smaller `fs-prefs.js`, and a second OS dark-mode listener is gone. The axis factories and Density moved into `fs-axes.js`, which only the System → Footstrap page loads, and the duplicate `prefers-color-scheme` listener (`head.ut` already registers one that stamps in every state) was removed; 3 exports and ~60 lines left the module every page fetches. The release build no longer ships the two diagnostic trails in `fs-fit.js` (8987 → 8175 B, -812 B; 3549 → 3207 B gzipped; the .ipk is 351 B and the .apk 335 B smaller). The 28 `why()`/`awhy()` calls filled arrays that only the probe exports read, and the package carries none of them, so every cold admin page wrote about 812 B of strings nobody could look at. The minifier treats the trail writers as pure for that one file and refuses to ship a build where the reason strings came back. The release JS is 2,687 B smaller (88,982 → 86,295 B, 260 B gzipped), 1,968 B of it on every cold admin page, and the inline pre-paint scripts 121 B smaller (105 B per admin page, 119 B on the login page). The modules, `fs-version.js` and the pre-paint blocks are now minified by uglify-js 3.19.3, pinned exact, in place of terser, which is dropped: uglify merges variables, turns `const` into `var` and hoists object properties where terser left them, and the .ipk is 71 B and the .apk 136 B smaller. uglify folds `FS_VERSION` into its readers, so `fs-version.js` runs with `evaluate` off (258 B, the declaration the version sed matches stays) and the minifier still refuses a file that loses it.
- **Every admin page is 327 B lighter and the login page 124 B from template indentation, and 300 B lighter from one stroke rule for the chrome SVGs.** The release build drops the leading blanks of a template line unless the line above ends in `%}` (ucode eats that newline), and drops the lines left empty; every whitespace run keeps its newline, and the build refuses a multi-line template literal, a trailing backslash, `<pre>` and `<textarea>`. uhttpd sends HTML uncompressed and never caches it: -307 B per admin page and -124 B on login (24.10.8 and 25.12.4), plus -20 B from the footer loading `menu-footstrap` and `fs-select` in one `<script>` instead of two; the installed package loses 791 B (231,049 → 230,258), the .ipk 158 B and the .apk 163 B. Separately, the installed package loses 169 B (228,037 → 227,868 B, one file fewer; the .apk is 124 B and the .ipk 132 B smaller). The three chrome `<svg>` in `header.ut` and every one `svgIcon()` builds repeated `fill`, `stroke`, `stroke-width`, `stroke-linecap` and `stroke-linejoin` (100 B each); they are now one `.fs-ico, .fs-chevron` rule in `theme/20-shell.css` (+110 B in the sheet), and `partials/icon.ut`, left a one-line wrapper, is inlined into `header.ut`. A class outside the rule would draw a filled black glyph, so `tests/icon-stroke.test.mjs` holds the classes the header and `svgIcon()` emit against the rule. Each figure is measured against its own base, so they are not summed; the staged root tree ends this release at 224,353 B in 33 files.
- **The shipped stylesheet is 2,651 B smaller (118,389 → 115,738 B) with no computed-style change.** Build-time steps alone take 2,283 B (207 B gzipped). The package step that renames the private tokens joins the rules onto one line (-1,023 B, 118,389 → 117,366): 1023 of the sheet's 1035 newlines sat after a rule's closing brace, dead bytes on every cold page, the login page included; the `/*!` attribution banner keeps its lines. The build writes an attribute value that is a whole ident unquoted (362 of 394 sites), drops the space before `!important` (35) and spells `::before`/`::after` in the one-colon form (93): -852 B, 117,366 → 116,514. It drops the spaces beside `*` and `/` inside a declaration (73 and 10 sites, 166 B) and writes `flex` triples in their keyword form (`0 0 auto` -> `none`; 64 sites, 242 B): -408 B, 116,146 → 115,738. Selectors, conditions, strings, comments, `--` values, `+` and `-` in `calc()`, a bare `0` and anything with a flag or an escape stay as written, and a rule nested in a declaration block fails the build. A sheet parsed in Chromium, Firefox and WebKit serialises identically before and after each step (cssText and selectorText per rule), with 0 computed-style differences across the gallery. Six declarations no state reads are gone (-177 B, 116,514 → 116,337): `textarea` in the reset's `vertical-align` list, the first invalid-dropdown `color` selector, a repeated `opacity: 0` on `#fs-nav-progress[data-state=done]`, `vertical-align: middle` on the toggle switch, `#modemenu li:last-child span.divider` (no emitter on 24.10, 25.12 or snapshot) and the `%3C`/`%3E` escapes in `--fs-icon-refresh` (pixel-identical in 36 of 36 renders that paint it). Fourteen pairs of neighbouring rules with the same declarations under the same guard share one selector list (-301 B, 116,447 → 116,146), no style moved. Gallery element rects over 38 viewport, density, palette, RTL, forced-colors, print and reduced-motion configurations: 0 differences. The finished sheet of this release measures 115,927 B (22,975 B gzipped), the difference being later fixes.
- **The web manifest and the SVG favicon ship 88 B smaller (manifest.json 264 → 219 B, logo.svg 593 → 550 B; 33 B less gzipped; the .ipk is 18 B and the .apk 17 B smaller).** The manifest drops `"id"`, which only repeated the default (`start_url`, `/cgi-bin/luci/`), and names its icon relative to itself (`app-icon-192.png`), so the install identity, scope, icon URL and colours are the ones Chromium resolved before. `logo.svg` states the cyan fill once on the root `<svg>` instead of on three paths and squeezes its `<style>` block; the ring keeps its own fill and the dark-scheme rule is unchanged, so the favicon paints the same pixels.
- **The two PNG icons are 169 B smaller, the `.ipk` 152 B and the `.apk` 187 B, with identical pixels, and the build no longer re-packs them.** `app-icon-192.png` is 1,341 B (1,481 B before the repack, 1,613 B as first committed) and `logo_48.png` 291 B (320 B; 172 B less after gzip -9). `tools/build-icons.mjs` writes the PNG with ImageMagick's zlib level 9 and `Z_FILTERED` (1,481 B against 1,489, 1,554, 1,748 and 6,187 B for the other strategies), then repacks with `oxipng -o 6 --zopfli --zi 255 --strip safe`: IHDR, PLTE, tRNS and the inflated IDAT are unchanged and `magick compare` reads 0. `tools/repack-png.mjs` and its `stage.sh` step are gone, and `build-icons.mjs` exits 1 without oxipng instead of silently committing ImageMagick's larger file, which the pixel-only `npm run icons` gate would not have caught; `--check` still needs only the browser.

## [0.14.14] — 2026-10-02

### Changed

- **The playground is recorded from a real stand on every release, and runs the theme's own `fs-*.js` against a real router's ubus answers instead of a hand-written imitation of them, with a login page that accepts anything.** `tools/playground/{capture,build,verify}.mjs` replace the 475 KB hand-maintained `docs/playground.src.html`, which had gone 28 releases stale (last touched at v0.12.0, before the Appearance rebuild it still shows) because nothing forced it to track the theme it was meant to demonstrate. CI's new `playground` job captures `owrt2512` on every tag, pull request and manual dispatch and proves the recording offline in a real Chromium; `pages.yml` now fetches the tag's built site from the release instead of assembling one from a committed source file. The site opens on the router's own login form (`root`/empty, prefilled) and takes any credentials — there is no server left on a static site to check them against — with `.fs-logout` sending the reader back to it and a direct link to an admin page remembering itself across the round trip. `build.yml`'s `workflow_dispatch` gained `publish-pages`, so a maintainer can deploy Pages straight from a single run's own recording (`pages-manual`, `playground-source: artifact`) rather than waiting on a tag; the next Pages deploy — a tag, or a push to `main` touching `pages.yml`'s paths — refreshes the site from the latest release and overwrites it. The overlay stands one fictional ARM router (CPU, 512 MiB, no swap, low load, four 1 GbE ports) in for whatever machine records it, so a GitHub runner's 64-core EPYC never reaches the page. Capture waits on the page's own requests rather than a fixed 1.4 s — the lazy status includes had not yet asked for `system.board` on a fresh runner — and a poll reply still unread after 15 s is dropped with a warning, the overlay-key check at the end deciding whether the recording is complete.

- **The four crew roles answer in caveman full, the mode the lead runs in.** A subagent inherits no SessionStart hook, so `/caveman full` reached the lead and stopped there: the four role prompts kept returning full prose into a thread that was itself compressed, and the lead quotes those blocks verbatim. Each role file carries its own "Voice" section now, covering every line the role emits and not the block alone — a question back to the lead, a `BLOCKED` line, a note on a gate that did not run. Compress the prose around the data, keep commands, flags, paths, numbers, quoted errors and every negation exact, and never add a word to sound caveman. What a role writes to disk is untouched by this: code, comments, a changelog line and a handoff stay normal English prose. `docs/crew.md` and the delegation contract in `CLAUDE.md` say the same, so a hand-written delegation carries it too. `docs/development.md` gains the host trap this session hit on the way: `npm test` fails `resolveUnderRoot` on Windows and 154 of 154 pass in WSL, because `path.resolve` is `path.win32.resolve` there — the suite is re-run under WSL before a red case is read as a defect.

- **`fonts/set-font.sh` removes the `--mono-bold-file` CLI option: the theme assigns `<strong>` the sans face, so a bold mono face was never read by anything, and the flag is now refused like any other unknown option instead of silently accepted.** The `add_slot`/`SLOTS`/newline-`IFS` staging loop is also replaced with three direct `[ -n "$X_FILE" ] && stage …` lines — `stage()` was already only reached for a slot whose file variable was non-empty, so checking that variable directly reproduces the loop's behaviour for every option that remains. 360 to 336 lines; `sh -n fonts/set-font.sh` passes.

- **Shipped JS carries less duplicate logic.** `fs-axes.js` exports each axis as the object itself (`tint: TINT`, …) instead of a `currentX`/`applyX` alias pair per axis; the idempotent attribute-writer and the Enter/Space activation handler, each copied into three modules, move into one `fs-widgets.js` export apiece; `partials/footer.ut`, with one includer, is inlined into `footer.ut` and the partial file is gone. No behaviour change — `npm run smoke`'s export and ordering contracts hold unmodified — and the flash-served bundle drops from 94.5 KB to 93.0 KB.

- **`build-css.sh` strips comments and squeezes whitespace in one string-aware awk pass instead of two chained ones, and `mangle-tokens.sh`'s O(n²) awk selection sort is replaced by a `count name` list piped to `sort -k1,1nr -k2,2`.** `cascade.css` and the mangled token map build byte-identical to the two-pass version; the fixed 80 KB `FS_CSS_FLOOR` guard is gone, replaced by the brace-balance-plus-rule-count check the build already ran, proven to still catch a truncated sheet before the guard was dropped.

- **CI and `tools/ci-local.sh` run the same `npm run check:fast`/`check:mid`/`check:slow` scripts instead of restating each gate step by hand, and two standalone checks fold into `stylelint`.** The `!important` allowlist (`tools/bang-ok.mjs`) is now `declaration-no-important` plus its existing override list, and the `[data-title]`-safe selector check (`tools/css-i18n.mjs`) is now a `selector-disallowed-list` regex; both replacements were proven equivalent by planting a violation the old tool caught and confirming stylelint still catches it.

- **11 `tools/*.mjs` scripts parse CLI flags with `node:util`'s `parseArgs` instead of hand-rolled `arg()`/`argv.includes()`, `tools/lib/stands.mjs` gains one shared `owlabRouters()`/`toStand()` pair instead of two copies, and `tools/css-metrics.mjs` walks the sheet with `css-tree` instead of the `@projectwallace/css-analyzer` dependency, now removed from `package.json`.** `css-metrics`'s importants/emptyRules/specificity counts are unchanged from the dependency's own numbers on the current tree; the orphaned `tools/readme-shots.py`, called from nowhere, is deleted.

- **`styles/**`'s comments are cut to the invariant, its measured number and one pointer, per `docs/conventions.md`'s 40% cap.** History and rationale prose that was only ever going to be read once moved into `docs/css.md`, `docs/design-system.md`, `docs/chrome.md` and `docs/third-party-apps.md`. Aggregate comment share across every `styles/**/*.css` file drops from roughly 78% to 37.7% of bytes (98,011 of 260,062 bytes); `cascade.css` builds byte-identical, checked per file against a before/after build.

- **The 11 `tools/*.mjs` scripts that already used `parseArgs` drop the `const arg = (name, dflt) => FLAGS[name] ?? dflt` indirection in favour of `default:` on the option itself, `.claude/tooling/lib.mjs` reads `PORTS`/`login` from `tools/lib/stands.mjs` instead of a hand-kept port map, `tools/playground/build.mjs` inlines `lib.mjs`'s `stableStringify`/`ubusKey`/`stripBase`/`isSafeReturn` into the built page via `fn.toString()` so `replay.js` stops carrying hand-copies of them, `tools/lib/css.mjs` and `gallery.mjs` stop re-exporting `ROOT` (5 callers now import it from `tools/lib/root.mjs` directly, matching `tools/lib/page-modules.mjs` and `tests/lib/luci-module.mjs`, fixed the same way), and the `.github/workflows/build.yml` boot step duplicated across jobs `live` and `anchors` (identical but for one env var only `live` set) is now one `tools/ci-boot.sh`.** No behaviour change: `npm test` (154 tests) and `npm run smoke` pass unmodified.

- **Dead extension seams and their pre-24.10 fallbacks are cut from the shipped chrome.** The plugin/search-source hooks — `loadPlugins()` and the `fs_plugins` whitelist, `header.ut`'s/`head.ut`'s `window.__fsPlugins` emission, `fs-search.js`'s `globalSources`/`pool`/`window.__fsSearchSources`/`window.__fsSearchGen`/`onTake`/`keyOf`, and the exported `remember`/`nodeForSegs` — go, along with `pageOf()`'s now-unreachable `#`-section split: `git grep` across this repo and every sibling checkout (`../luci`, `../luci-app-footstrap-files`, `../luci-app-footstrap-updater`, `../luci-app-gitbackup`, `../owfeed`, `../podkop_autoupdater`) found zero readers of any of the three globals outside the theme's own copies. `fs-appearance.js`'s `parseColor()` drops its string-parse fallback for "no 2D context" (canvas 2D is universal on 24.10+) and `colorControl()` drops its single-caller `current`/`opts` defaulting; `fs-router.js` drops the `typeof L.Poll.active`/`!L.Poll` fallback and two `typeof dom.content` guards (`L.Poll.active`/`L.dom.content` are unconditional on the supported floor); `fs-select.js` drops its `typeof inst.setFocus` fallback (`ui.Dropdown.setFocus` ditto); `fs-axes.js`'s `snapshotAxes` stays module-private, its only reader being internal; `menu-footstrap.js`'s single-caller `wireDismiss()` is inlined. No behaviour change: `npm test` (153 of 154 — the one case driving the removed `!L.Poll` branch is gone with it), `axes`, `chrome-fence`, `page-modules` and `css-orphans` all pass unmodified.

- **A second round on the same shipped JS and templates cuts stale documentation, a duplicate loop and null-guards for elements the chrome always emits.** `fs-prefs.js` drops three comment blocks documenting axes that already moved to `fs-axes.js` (`colorAxis`/`surfaceAxis`/`propAxis`, Save-to-router), the unused `require rpc` pragma, and two branches whose result already matched the fallthrough right beneath them. `fs-assets.js`'s three "verified NOT exploitable" SVG-sanitizer findings move to `docs/architecture.md` behind a one-line pointer each (sanitizer code itself unchanged), and `_readText`'s FileReader wrapper is replaced by `file.text()` at its one caller, `.catch()` keeping the same localised error message. `fs-select.js` merges its two identical table-role loops into one and calls the theme's own `widgets.syncAttr` instead of a private `setRole` copying the same body, drops `inRoots`'s `roots` parameter (every call already passed `liveRoots()`), and drops a `sb.querySelector('ul')` fallback openwrt-24.10's `ui.js` never needs — `ul.dropdown` and `sb[open]` are set and cleared together in the same function. `fs-chrome.js`, `menu-footstrap.js` and `menu-footstrap-common.js` drop null-guards on `#tabmenu`/`#modemenu`/`#topmenu`/`#fs-rail-toggle`/`#indicators`/`#fs-search-btn`: all six are emitted by `header.ut`/`notices.ut`/`search.ut` whenever these modules load at all (`!blank_page`), and `menu-footstrap-common.js`'s module-list comment now names what `fs-widgets.js` actually exports. `fs-overview.js` drops a dangling comment, a `data-page` check `watch()`'s only caller had already made, and the `_observedRoot` re-attach machinery — `#maincontent`, unlike `#view`, is never replaced by an SPA swap. `fs-sheets.js`'s `currentKey()` drops its `location.pathname` fallback: `L.env.dispatchpath` is stamped by luci-base's own `header.ut` before any theme script runs, on every page including the login form. `head.ut` folds six `(v != '' && n>=a && n<=b) ? n : -1` range clamps and three `/^[a-f0-9]{6,64}$/` token checks into two ucode helpers, and `sysauth.ut` replaces a 4-line manual-focus script with `autofocus` on `#luci_password`. No behaviour change: `npm test` (153), `axes`, `chrome-fence`, `page-modules`, `i18n` and `smoke` all pass unmodified, and `computed-diff` reports 0 of 905 elements x 62 properties changed; roughly 9.5 KB removed across the ten files touched.

- **A third CSS round: five light-palette values shared once instead of repeated per palette, four small structural merges, and two build-script self-checks a later step already covers.** `styles/03-palettes.css`'s `--fs-panel-base` and the four `--fs-on-*` inks are `#fff` in every LIGHT palette block; hicontrast/bootstrap/2020/forum's light blocks now inherit them from the default `:root, :root[data-palette="footstrap"]` block instead of restating them, `docs/design-system.md` "Adding a palette" documented accordingly — proved with a scratch `getComputedStyle` probe over the 5 tokens across all 5 palettes x 2 modes, worktree vs HEAD, 0 mismatches. `theme/20-shell.css`'s, `theme/55-buttons.css`'s, `theme/60-inputs.css`'s and `theme/65-dropdown.css`'s `background-image: none` right after a `background:` shorthand in the same rule is dropped (7 sites): the shorthand already resets it. `theme/20-shell.css`'s three adjacent `@media (max-width: 767px)` blocks merge into one. `--fs-bar-ctl-bg`, `pre`'s local `--border-color` and `--fs-port-min` — each read only where it is declared — are inlined at their one call site. `theme/70-modal.css`'s `.modal` box-shadow rule merges into `theme/45-misc.css`'s existing `.modal` rule (same layer). `build-css.sh`'s two error-path `rm -f "$body"` calls drop (the EXIT trap already covers them); the success-path one stays — measured: dropping it too left `$OUT.tmp.<pid>.layer` behind on every clean build, since the trap is disabled before that point. `mangle-tokens.sh` drops its sort line-count self-check and a `[ -d "$d" ]` check `--rewrite` had already run one loop earlier; the collision check stays. `npm run computed-diff --full` (10 palette x mode points, 2 viewports): 0 differences; `./tools/stage.sh && owfeed build`: 6 packages, mangled map 0 collisions.

- **A second round on workspace tools, tests and CI cuts a dead browser-support classification, a redundant CI step, a thin wrapper and its own test, and four hand-rolled argv parsers.** `tools/css-floor.mjs` drops the `view-transition`/`view-transition-old`/`view-transition-new` pseudo-element and `aspect-ratio` property classifications — `grep -rn` found neither anywhere under `styles/`, so they could never be reached from the built sheet — and `--update` now writes the baseline from what the current build actually uses (`known = [...seen]`) instead of a set union, which never shrinks; `tools/baselines/css-features.json` loses two stale entries (`backdrop-filter`, `word-wrap`) no longer emitted by any rule. `.github/workflows/build.yml`'s `check` job drops its standalone `build-css.sh /tmp/cascade.css` step — its own comment already said "nothing downstream reads this copy", and the same script's brace-balance/short-file check already runs inside `check:mid`'s `css-metrics`/`css-floor`/`css-dup`, in the `lint` job every push and PR also runs; `tools/ci-local.sh`, which otherwise restates that step so a local run matches the workflow, drops its three mentions of it (the job-description line, the `build-css` step call, and the `--list` matrix row) to match. `tools/playground/lib.mjs`'s `rewriteHostname` wrapper (one line, calling `rewriteLiteral` with the same three arguments) is gone; `build.mjs` calls `rewriteLiteral` directly and `tests/playground.test.mjs` drops the now-redundant `rewriteHostname` test, since `rewriteLiteral`'s own covers the same shape. `tools/computed-diff.mjs` and `tools/pseudo-loc.mjs` parse their CLI flags with `node:util`'s `parseArgs` instead of a hand-rolled `ARGV.indexOf`/`.includes()` pair, same flags and defaults. `tools/smoke.mjs` and `tests/lib/luci-module.mjs` import `RESOURCES` from `tools/lib/page-modules.mjs` instead of each restating `join(ROOT, 'luci-theme-footstrap/htdocs/luci-static/resources')`. `package.json`'s `lint:js` is one `eslint` invocation over both `htdocs` and `ucode` instead of two. Four tests (`interval-pause`, `session-expiry`, `router-contract`, `poll-status`) drop a `window.L = L`/`win.L = luci` assignment ahead of `loadModule('fs-router', …)`, which already sets `win.L = win.L || luci` from the same `L` it is handed — every caller passes a freshly built `window`, so the fallback and the manual assignment always agreed. `SHAPE_PROBE`/`PROBE_DEADLINE_MS` (`tools/lib/page-shapes.mjs`), `extractScripts`/`assertDataOnly` (`tools/lib/ut-scripts.mjs`) and `makeRule` (`tools/lib/eslint-no-unsanitized.mjs`) drop `export`: each is read only inside its own file. `.github/workflows/pages.yml`'s push-trigger paths name `tools/lib/gallery.mjs`, which `tools/devkit-build.mjs` does not import; replaced with the four files it does reach — `tools/lib/css.mjs`, `tools/lib/tokens.mjs`, `tools/lib/root.mjs` and, through `css.mjs`'s `buildCss()`, `luci-theme-footstrap/build-css.sh` — so an edit to any of them now triggers the portal rebuild it should have all along. The `FS_SHAPES` page-shape cache (`tools/lib/page-shapes.mjs`, set by `.github/workflows/build.yml`'s `live` job) is gone: `parity`/`audit`/`motion` are three matrix jobs on three separate runners, and `docs/ci.md` already said the split "gave that saving back" — at most one of the three calls `classify()` per stand, so the cache's own write, at the end of a runner's one and only walk, had nothing left in the same process to read it back; classification itself is unchanged, only the on-disk write/read and the env var around it are gone. `docs/ci.md`'s "three jobs, not one" section is reworded to match: the 421s/303s figures are named as measurements of the combined job the split replaced, not a claim about the current one. Two stale comments are corrected: `tools/build-usign.sh`'s header named two CI jobs as callers, of which the release job (now owfeed's own reusable workflow) has not called it since the SDK build left CI — `build-apk.sh`'s local, non-CI SDK path is the one remaining caller; `tools/playground/lib.mjs`'s `isSafeReturn` comment said it was duplicated verbatim in `replay.js`, which `build.mjs` has inlined by `fn.toString()` since the round above. `npm test` (152), `lint:js`, `css-floor` all pass unmodified.

- **Stale counts, a dead docs entry and a dead permissions changelog fixed across the docs.** `docs/conventions.md` and `docs/development.md` stop citing "four routers"/"four palettes" (`owlab.yaml` is now the count of record) and fix "eight" to the real ten palette x mode combinations (5 palettes x 2 modes, `styles/03-palettes.css`); `docs/README.md` drops the nonexistent `design/` doc entry; `.github/ISSUE_TEMPLATE/bug_report.yml`'s palette dropdown lists the real five — Footstrap/Hi-Contrast/Bootstrap/OpenWrt 2020/Forum (`fs-appearance.js`) — instead of three including a nonexistent "Rvht" entry, and points at the Appearance page (`/admin/system/footstrap`) instead of a popover; `docs/crew.md`'s permissions table restates current `.claude/settings.json` state instead of an "ask -> allow" changelog, and the retired `tester-b` trial narrative is one line; `update-po.sh`'s two rename/bug-history comments trim to their invariant, with the history moved to `docs/package.md`; `luci-theme-footstrap/README.md` and `owlab.yaml`'s own header point at the `routers:` list instead of restating "four", and `owlab.yaml`'s `extra_packages` anchor comment drops its stale "other three RELEASE routers" count (5 now alias it, after the imm removal below) rather than carry a number that drifts every time a router is added or removed.

### Removed

- **`.claude/tooling/lib.mjs` drops the unused `PAGES` and `navAndCheck` exports, and `owlab.yaml` drops the two ImmortalWrt routers from the default `owlab up` boot.** `grep -n` over `.claude/tooling/*.mjs` found no importer of either export; `docs/development.md`'s probe-rig paragraph is trimmed to match. `imm2512`/`imm2410` are not a gate target (`tools/lib/stands.mjs`) and answer no behaviour claim (the "second instances" comment in `owlab.yaml`), and owlab 0.6.1 (`owlab up --help`) carries no opt-in/profile/autostart key to mark them optional in place — `docs/development.md`'s new "ImmortalWrt stands (on demand)" note carries both router blocks verbatim and the `owlab up imm2512 imm2410` command that boots them when a question is actually about the ImmortalWrt brand.

- **`docs/playground.src.html`, the hand-maintained playground source.** Superseded by a recording of a real router — see Changed, and `tools/playground/`.

- **Dead CSS rules and unread tokens.** Duplicate `.cbi-page-actions` button colour rules a later cascade layer already re-sets, the flex-era `::after` clearfix and its `vertical-align` rule, the floated `.secondary-action` and its RTL mirror, a `pre{border-radius}` restating `code, pre`'s own, the `--fs-warn-soft`/`--fs-warn-line`/`-hi` tokens and their twins, and 2 page files (`pages/60-assoclist.css`, `pages/90-processes.css`) that emitted no rules at all. `node tools/css-dup.mjs`/`fs-orphans.mjs` confirm zero remaining readers of the deleted tokens; `npm run computed-diff` shows zero computed-style change on every affected selector.

- **The Makefile's `FOOTSTRAP_PREMIN` and `FOOTSTRAP_VERSION` knobs, and the postinst's re-run of `uci-defaults/30_luci-theme-footstrap`.** `git grep` found no setter for either knob anywhere in the tree. The uci-defaults re-run was measured dead on both package managers — `owrt2512b` (apk) and `owrt2410b` (opkg), fresh install and upgrade, 4 of 4 runs — the file was already gone and the theme already registered by the time the postinst's own guard ran, since the package manager's own `default_postinst` runs first.

- **`styles/02-tokens.css`'s `:root[data-density="large"]` drops `--fs-density-space: 1`.** Redundant, not dead vocabulary: it restated the bare `:root` block's own default of `1` at the same cascade point, so the computed value is unchanged. `npm run computed-diff` reports 0 of 905 elements x 62 properties changed, both appearance points, both viewports.

- **20 orphaned `.claude/tooling/*.mjs` probes, 2 stale design drafts (`docs/design/cats_final3.svg`, `OpenWrt-Status-Redesign.reference.html`) and 3 unused `owlab.yaml` stands (`owrt2512c`, `owrt2410c`, `owrtsnapc`).** `git grep` on each deleted basename found no reference outside this changelog; the `-b`/`-d` twins are unaffected.

- **22 more orphaned `.claude/tooling/*.mjs` probes, the 2 stale `bench/results-container-{2410,2512}.json` benchmark snapshots, and 7 CLI flags no caller ever passed, now constants.** Probes: `spa1`-`spa5`, `align`, `apply`, `phone`, `pattern-script`, `ro2`, `rtl`, `scroll`, `heap`, `snap`, `leak`, `fwprobe`, `fwprobe-chrome`, `splify2`, `design-ab`, `recon-ab`, `parity`, `overflow` — `git grep` on each found no reference outside this changelog. `lang.mjs` is the one probe kept: `tools/live-audit.mjs`'s own `--lang` header comment still points at it. The hardware `bench/results-25.12.json` stays. Flags: `fit-quiet --slack`, `floor-contract --slack`/`--wait`, `table-tick --slack`, `live-audit --arrive`, `playground/capture --stand`, `scroll-anchor --density`. `tools/lib/export-contract.mjs` and `tests/lib/fit-page.mjs` fold into their one caller each (`tools/smoke.mjs`, `tests/fit-state.test.mjs`) — `git grep` on each name found no second reader.
- **The last traces of the retired self-update package.** `tools/mirror.mjs` no longer searches `install.sh`, which has held no `@mirror` pin since that package's shell helpers left it; the stale mentions in `dev-sync.sh`, `owfeed.yml`, `docs/spa-router.md`, `tools/fs-orphans.mjs` and `.claude/rules/js.md` go with it. `fs-router`'s `onNavigate` seam stays: the search palette and the recent-pages list register through it. `docs/ci.md`, `docs/conventions.md`, `docs/package.md`, `docs/releasing.md`, the Makefile's `Build/Prepare` comment and `owfeed.yml` are rewritten the same way: the rules the package once motivated — one asset per package per format, the catalogue in `po/`, no rpcd grant for it — stay, restated on GitHub's sort-by-name hazard (issue #6) rather than the retired script.

### Fixed

- **The published playground came back: a push to `main` no longer redeploys Pages without it.** It 404'd from 2026-09-15 because `pages.yml` read only `releases/latest`, and v0.14.13 (cut before the playground moved to CI) carries no `playground.tar.gz`, so each deploy silently dropped it. The step now falls back to the newest non-draft release that has the asset, prints which tag it used, and raises a `::warning::` annotation when none does.

- **A `div.cbi-dropdown` popup no longer overflows the viewport on a phone, and a zone badge inside one wraps instead of pushing the popup wider; desktop width is unchanged.** `npm run pseudo-loc` found the overflow at 320/390px: 4 findings on Linux (16-40px over), 2 on macOS (55px over) — a long, pseudo-localised label the popup could not shrink or wrap around. Fixed in CSS the way a real long translation needs it, not by loosening the gate's thresholds or skip list.

- **`install.sh` fails loudly, naming the key URL, when a verification-key fetch fails instead of relying on `set -e` to exit behind an unrelated success message, and a duplicate feed line ending in CRLF is now matched and disabled like any other duplicate instead of silently surviving the trailing `\r`.** The lookalike-host guard (`repo.owfeed.org.evil.example`, `?u=https://repo.owfeed.org/`) is unchanged.

- **`.cbi-checkbox`'s toggle switch paints on the `<input>` itself instead of on `label[for]`, so it survives an app that hides that label.** forum.openwrt.org/t/251930 post #141: `luci-app-modemdata` injects an unlayered `label[for] { display: none }` flagged important, scoped to its own markup and written expecting the switch to live on the native input as it does under bootstrap — and the theme's input was the one already hidden (`opacity:0; width/height:0`), so the whole control vanished. The pill, knob, `:checked`/`:focus-visible`/`:disabled` states and the WCAG 2.5.8 hit-area overlay all move to `input[type="checkbox"]`; `label[for]` takes over the input's old invisible placeholder (`position:absolute; opacity:0; width/height:0`) so the flex row's gap to a following caption is unchanged. New `docs/gallery.html` fixture reproduces the report's CSS shape (`label[for]{display:none!important}` scoped to itself): measured in a real Chromium page, the input computes 40x22px, `opacity:1`, background painted (`rgb(86,157,245)` checked / `rgb(55,62,71)` unchecked) in both states with `label[for]` at 0x0/`display:none`, against 0x0/`opacity:0` on the input before this fix. A stock checkbox (no hostile CSS) is unchanged: same 40x22px input, same colours, keyboard `Tab` still shows the `-solo` focus ring, a plain mouse click shows none, and the `tooltip`-labelled fixture still paints no second switch on the hint-icon label.

- **A framed `.fs-dt` table keeps its rounded top corners under any header shape, and an app's `position:relative; top` on a cell no longer steps the row separator.** Same report, forum.openwrt.org/t/251930 post #141, luci-mod-dashboard's "Info panel" at 1320px content width. The corner-rounding rule keyed only on `.tr.table-titles`, which `fs-select.js` never writes onto a real `<thead>`'s header — the DHCP table's `<thead>` holds its `<th>`s directly (E()-built, no `<tr>`), the Wi-Fi table nests a real `<tr>` inside `<thead>` that never gets `.table-titles` either — so both dashboard tables kept a square top-left/top-right `.th` (0px radius) against the frame's 12px, with the square header background painting past the arc. `30-tables.css`'s corner selectors now also match `:is(.tr.table-titles, .thead) .th:first-child`/`:last-child`, closing both shapes. Separately, `.Dashboard … .devices-info .tr .td:nth-child(3) { position:relative; top:-3px }` shifted that cell 3px off its neighbours (y=892.7 vs 895.7) and dragged its border-bottom — footstrap's row separator and striping are per-cell, unlike bootstrap's `border-collapse: collapse` rows, so the step shows only here. `:is(#view, #modal_overlay) .fs-dt .td { top: auto; bottom: auto }` cancels it: the app's re-hosted `<style>` lands in the same `theme` layer (`fs-sheets.js`), so the one id plus two classes outranks its seven classes on specificity alone, no `!important` — the physical pair, not the `inset-block` shorthand, since the sheet has never used a logical inset property before and `css-floor` has no support decision for one. Three new `docs/gallery.html` fixtures (bare `<th>` under `<thead>`, `<tr>` inside `<thead>`, and a mocked offset cell under `#modal_overlay`) give `table-contract`/`computed-diff` something to measure without a router.

- **`install.sh` decides "the feed is configured" from the exact, active repository line it itself writes, places that line FIRST in customfeeds.list/customfeeds.conf instead of appending it, disables (never deletes) every other active line naming the feed's host or name, and asks the configured repository — not the installed database — before saying "current" or naming a solver decision.** forum.openwrt.org/t/251930 posts #160-162: a 25.12/apk router's `customfeeds.list` held a line the old `grep -q "$FEED_HOST"` accepted but apk never read, so re-running printed "already configured", then "Already current … the feed carries nothing newer" while owfeed-packages had carried 0.14.13-r1 for 7 h and the router stayed on 0.14.10. Measured on real apk: its repository-file reader silently stops at the first line it cannot parse, so an admin's own unrelated line (indented, a bare word, an opkg-style `src/gz` line dropped in the apk file) sitting above where the feed line used to be APPENDED could cut the feed off with no error at all — worse, a router this project's own OLDER installer had already configured has the exact line sitting after exactly that kind of admin line, so "is it present" alone stayed true forever while apk never reached it. The line is now MOVED to be the first non-comment line whenever it exists anywhere else, not only written there when absent (the closing message says which: "Adding"/"Feed added" only when it was missing, "Moving … to the top" when it merely had to be repositioned, "already configured" when nothing changed), and every other active line naming our host (case-insensitive) or, on opkg, our src name, is commented out and reported by name; a line for any other host is left alone. Neither this nor the stale-line cleanup ever `mv`s a replacement over the customfeeds path directly — both resolve it with `readlink -f`, copy its mode and owner onto a temp file in the same directory (`cp -p`), write the new content into THAT copy, and only then `mv -f` it over the resolved target: one atomic rename, on the same filesystem, that keeps a symlink a symlink and leaves the original untouched if anything before the rename fails. A failed write is never reported as a success either: the "disabled:" lines wait until the rename actually lands, and the outcome is a real exit status the caller checks with `if`, not `$(...)`, whose own failure `set -e` cannot see through — a failure to write the feeds file now exits 1 with one clear error naming the file, leaves it byte-identical, and removes every temp this run created, instead of printing "Adding the feed…"/"Feed added"/"disabled: …" over a write that never happened. `feed_offer()` asks what the repository itself offers — apk's per-version source list from `apk policy` compared against the exact configured URL, opkg's own downloaded list file under `/var/opkg-lists/$FEED_NAME` — instead of `apk list`/`opkg list`, which both keep answering for the installed package once its repository is gone entirely; the closing message chooses between "current", naming the config file to check when the repository offers nothing at all, and the package manager's own pin/hold decision (`apk policy`/`opkg list` shown) when it offers more than what is installed, with no separate guessed "feed hasn't caught up yet" wording layered on top. Reproduced end to end on `owrt2410`/`owrt2512` and their twins with 0.14.12 installed and 0.14.13 in the feed: fresh install ("Adding"/"Feed added"), an older-installer-configured router with an admin line above the exact line ("Moving … to the top", upgraded), an unparsable admin line left untouched, another active line for our host (other branch, CRLF, uppercase), a customfeeds file that is itself a symlink to a mode-600 target (link and mode both survive), three/four runs leaving one active line and settling on "already configured", `opkg flag hold` / an apk `--virtual` pin, the feed host blocked (falls back to the signed release, no guessed wording), an untrusted key refused, and `sysupgrade -l` naming both the customfeeds file and the apk key's `keep.d` entry.

- **The header "Refreshing" pill stays clickable after every SPA navigation, and after a page empties its own poll queue with no navigation at all.** forum.openwrt.org/t/251930 post #141, reproduced on owrt2410/24.10.8 opkg, Chromium, Polish UI: after one navigation between two polling pages the pill read "Odświeżanie" with no `data-clickable` and did nothing on click, 2 of 3 runs. `fs-router.js`'s teardown flushed the poll queue and called `L.Poll.stop()`, which dispatches `poll-stop` synchronously to two listeners — luci.js's own (`showIndicator('poll-status', 'Paused', null, 'inactive')`, always with `handler: null`) and this theme's (`hideIndicator('poll-status')` on an empty queue) — and which ran first decided the outcome: luci.js registers from `setupDOM()`, reached through an async chain, this module at eval from the inline `L.require('menu-footstrap')` in `partials/footer.ut`, so network/cache timing picked the order. Run backwards, the theme's hide removed the span before luci.js recreated it for "Paused" with no click handler — `ui.showIndicator()` binds one only when it first builds the element — and the next `poll-start` found that span already there and only changed its text, forever. A first fix replaced the listener with a direct call right after `L.Poll.stop()` in the navigation teardown, which covered that path but silently missed the other caller that reaches the same `stop()`: a VIEW emptying its own queue with `L.Poll.remove()` and no navigation (`luci-mod-status`'s Realtime Graphs on unload, `luci-app-banip`'s log template) — reproduced live, owrt2410b and owrt2512b, add-then-remove on Statistics: `{"active":false,"q":0,"pill":{"text":"Paused","clickable":true}}`, unchanged by a click. The listener is back, covering both callers, but its hide is now deferred one `queueMicrotask()` past the synchronous `poll-stop` dispatch instead of running inline: a microtask runs only once the whole synchronous turn that dispatched the event — every `poll-stop` listener, in whichever order — has unwound, so the check always reads the state stock's listener actually left rather than racing it, and reads the queue at that later moment rather than at dispatch time, so a queue the same navigation's incoming page has already refilled by then is left alone. `tests/poll-status.test.mjs` drives both callers (a navigation's queue flush and a bare `Poll.remove()` to empty) in both listener orders, plus a direct check that the hide does not fire inside the synchronous dispatch itself — 13 cases, all passing; a manual pause and a `Poll.remove()` that leaves one poller queued are both left alone. `docs/spa-router.md`, "Teardown".

- **`strip-assets.sh` strips `logo.svg`'s XML comment and `manifest.json`'s indentation the same way on every awk, and refuses to ship a no-op silently.** Both awk programs relied on `BEGIN { RS = "\0" }` to slurp a whole file into one record, a gawk/mawk-only extension; neither macOS's bundled awk (one true awk, 20200816) nor busybox awk 1.38 has that case, and both fall back to `strlen(RS) == 0`, paragraph mode, which split `logo.svg` on its one blank line and left its `<!-- -->` comment in place — `./tools/stage.sh` printed `strip-assets: 2 file(s)` and shipped 1338 B instead of 593 B, and CI only ever worked because its runner's `/usr/bin/awk` is gawk. Both loops now accumulate lines in the main `awk` block and process the buffer in `END`, no `RS` tricks, and a post-strip guard refuses (exit 1) if `<!--` or a newline survives. Verified byte-identical output across macOS `/usr/bin/awk`, `busybox awk` 1.38 and Debian `gawk` 5.2.1: `logo.svg` 593 B, `manifest.json` 309 B, on all three. `docs/development.md`, "Building a package locally".

- **A user-picked hex accent/good/warn/danger colour now wins its ink (`--fs-on-*`) in every palette's dark mode, not just the default one.** `styles/03-palettes.css`'s `[data-accent="hex"][data-accent]` block and its three siblings were (0,3,0) by the repeated attribute, tying a *named* palette's own dark block (`[data-palette=…][data-darkmode="true"]`, also (0,3,0)) — 20 losing rows (5 named palettes x 4 axes), measured with a Playwright probe over all 5 palettes x 2 modes x hex/no-hex, worktree vs HEAD. Fixed by repeating the attribute a second time (`[data-accent="hex"][data-accent][data-accent]`, (0,4,0)): the hex rule now outranks that dark block on specificity, not source order — `css-metrics`' max-specificity budget stays [1,7,0], no `!important`. `npm run computed-diff -- --full` (905 elements x 62 properties x 10 appearance points x 2 viewports): 0 differences, since the gallery carries no hex pick.
- **postinst runs the theme's uci-defaults itself again, as it did through 0.14.13.** The previous cleanup left registration to `default_postinst` alone. The call is idempotent, so the second pass changes nothing on a router where `default_postinst` already ran it.

- **`tools/scroll-jank.mjs` waits for the Overview to actually paint before arming its measurement, instead of a fixed 2600ms clock.** The gate's only flaky cell, `chromium owrt2512 @768 side /admin/status/overview`, failed 4 of 16 PR runs and 0 of ~80 push runs, always with the same numbers: `moved 1980/0 anchor 4044px polled-in 30 shift 0.1013`. PR runs boot only `owrt2512` (`tools/ci-boot.sh`), so this cell starts ~15-17s after container start, ~20s sooner than a push run's later stands; `fs-overview.js` keeps every section hidden until `network.flushCache()`'s five RPCs answer, and on a router that just booted, one answers late enough that the fixed wait expired first — ARM recorded `scrollable 0` with no tables rendered, then the page finished painting mid-scroll and read as a 4044px jump the "nothing scrolled" guard (`scrollable > 120`) never catches. Not the postinst change above: `446a09f` carries that fix and still failed this cell twice. The fixed wait is now a bounded (20s) `page.waitForFunction` for a rendered `.cbi-section`/`.table` plus `scrollable > 0`, then a short 400ms settle; a page still unpainted at the deadline is reported as its own failure, `"page not painted, run proves nothing"`, instead of a silent pass. The wait is now exported (`lib/stands.mjs`'s `waitForPaint`): `spa-parity.mjs`'s Back case had the identical fixed wait before the same Overview goto (CI run 36184976382, `owrt2512` parked at 0px, misread as "no room to scroll") and uses the same helper now.

- **A view that appends its own nodes straight to `<body>` and never removes them now hands the next SPA navigation over to a full load, instead of leaving them unstyled under the next page's footer.** `luci-app-bandix`'s `render()` calls `document.body.appendChild()` unconditionally for 7 tooltip/modal nodes on every visit; `dom.content()` only replaces `#view`'s children and `sweepAround()` only reaches `#view`'s siblings, so nothing ever cleared them, growing the document by ~1600px on the Overview (issue #56). An inline recorder, the first `<script>` in `header.ut`'s `<body>`, wraps `document.body`'s own `appendChild`/`insertBefore`/`replaceChild`/`append`/`prepend`/`insertAdjacentElement`/`insertAdjacentHTML` as instance properties (never `Node.prototype`, so an extension's isolated-world content script is never recorded); `fs-router.js`'s `strayBodyNode()` classifies each recorded node (skipping the chrome, LuCI's own `#modal_overlay`/`.cbi-tooltip`/hidden download anchor, and script/style/link nodes) and `bodyLittered()` counts what remains attached, `navigate()` declining exactly where `documentPoisoned()` already does for an invasive sheet — Rule 2 (`docs/third-party-apps.md`) extended from CSS to the DOM. Nothing is swept: a node an app's own code still expects to find is the same one-way break as a sheet imported once. `fs-chrome.js`'s and `fs-appearance.js`'s two permanent measurement probes gain `fs-*` ids for the same reason the chrome has them, so they read as ours and not as litter. `tests/body-litter.test.mjs` (12 cases) drives the classifier, the counter and `navigate()`'s decline directly; `tools/smoke.mjs` runs the recorder itself against a real `document.body`.

- **A bare `.cbi-progressbar` now reserves its floated value's own line in flow by default, instead of `margin: 0` and a bet that whatever wraps it happens to leave room above.** A key/value `.table` row off the overview page — `luci-mod-status`'s `20_memory.js` markup, reused verbatim by `luci-mod-dashboard`'s Resources tab (forum thread 253559 post 54) — carries no context rule for it, so the value spilled 5-6px above its row and printed across the divider belonging to the row above. Default is now `margin-block-start: calc(var(--fs-type-xs) * var(--fs-leading))`, upstream `luci-theme-bootstrap`'s `margin: 1.4em 0 4px` model, the same expression `.fs-stacked` and the overview `<=560px` rule already used. The three contexts that deliberately place the value BESIDE the bar or on a neighbour's line opt out with `margin-block-start: 0`: `.cbi-value-field`/data-table meter columns (pinned in `@mirror meter/beside`), overview's meter rows at desktop, and the package-manager disk bar at both desktop and phone (page layer wins unconditionally, so one declaration covers both widths). New `docs/gallery.html` fixture reproduces the reported shape; `npm run computed-diff` shows the reserve appearing only on bare meters, zero change on every beside context. The same gap hit `ui.js`'s upload progress dialog (Backup/Flash): its value text overlapped the dialog title by 10px, now sits clear — measured live on both stands.

- **The key/value column rule in `30-tables.css` now discriminates by a table's SHAPE (no `.th` anywhere, no row with a 3rd `.td`) instead of by `.tr.table-titles` — a narrower fix than the class-based test it replaces, but a real one.** `.tr.table-titles` is written only by `L.ui.Table`'s JS-captioned constructor (`ui.js:3808-3820`); `initFromMarkup` (`ui.js:3956-3984`) binds a plain `<thead>`/`.th` markup table and writes no such class. Live on both `owrt2512`/apk and `owrt2410`/opkg (1280 and 380px, HEAD vs worktree on the same DOM): `fs-select.js`'s `tagDataTables()` already tags any `#view` or `.modal` table carrying a header — luci-mod-dashboard's `20_lan.js`/`30_wifi.js` `<thead>`s and luci-app-acl's modal table included — with `.fs-dt`, and the key/value rule already excludes `.fs-dt`; those three read identically at HEAD and worktree, no pre-fix bug. `attendedsysupgrade`'s `11_upgrades.js` table renders via `ui.addTimeLimitedNotification` into `#maincontent`, outside `#view .cbi-section`, so it was never reached by the key/value rule either way (dividers 1px, padding `8px 12px 8px 0`, unchanged) — `pages/20-overview.css`'s move to the same shape test is for one consistent discriminator, not a user-visible fix there. The real, live effect: a table with NO header row at all and a 3rd `.td` — luci-mod-dsl's `stats.js`, the gallery's log fixture — is never tagged `.fs-dt` (`tagDataTables()`'s header check needs a header row) and used to reach the key/value rule; it now no longer stacks below 560px and drops the mono/end-aligned key/value look at desktop. And because the shape test runs in CSS alone, a header table no longer flashes key/value styling for the first frame before `fs-select.js` runs and adds `.fs-dt` — the old class-based test could only exclude it once that script ran. Verified with a Playwright sweep over the stock shapes at 1280/640/380px: stock key/value includes (`10_system.js`/`20_memory.js`/`25_storage.js`/`30_network.js`) still stack unchanged, and the two newly-excluded shapes read `[0,0,0]`. New `docs/gallery.html` fixtures (20_lan.js's `<thead>`/3-column shape, and the headerless log table, `.table.fs-xscroll`) give `computed-diff` something to measure — the log fixture switches from stacking to horizontal scroll at 390px (673 -> 900px), every other key/value fixture unchanged.

### Security

- **`build-css.sh` and `mangle-tokens.sh` close 3 LOW findings from the security review of their own simplification above.** The `/*!` license-banner scan matches the marker at any position on a line, not only at its start, so a banner glued to preceding code still survives the strip; `mangle-tokens.sh`'s `sort` call now checks its own exit status and that the sorted line count still equals the pre-sort count, exiting non-zero on either mismatch instead of silently shipping a wrong or truncated token map; and no file path is interpolated into an awk-built shell command string any more — both scripts pass the path through `ENVIRON` or a plain shell expansion, so a path containing `"` can no longer break out of the quoting. Proven by planting each fault: a mid-line banner still survives, a forced `sort` failure now exits the build non-zero, and mangled output is unchanged from the pre-hardening worktree build.

## [0.14.13] — 2026-09-14

### Added

- **The anchoring decisions have unit tests.** `tests/fit-state.test.mjs` drives fs-fit with numbers instead of a page: which exit a correction takes, when the engine loses and regains trust, the theme's own scroll write, a removal-only batch, a `#view` swap, floor scoping, the attribute filter. 9 tests, no shipped bytes.
- **`docs/anchoring-log.md` holds every anchoring finding with its measurement.** `docs/anchoring.md` is the reference alone: the mechanisms, their invariants, the ablation table.
- **`tools/ci-local.sh` runs build.yml's jobs locally, in the same order.** `--list` says what a green run here does not prove; the router legs need `--force`.
- **Six more stands.** `-b`/`-c`/`-d` twins of the three OpenWrt lines, so a full anchor sweep runs as nine shards: 75 minutes to 31.
- **Probes for foreign CSS frameworks inside an app view.** `.claude/tooling/fwprobe.mjs` compares Tailwind 3/4, DaisyUI 5 and Bootstrap 5 fixtures under footstrap and bootstrap and names the rule that won each declaration; `fwprobe-chrome.mjs` checks the chrome beside them, `splify2.mjs` the splify2 rail. First run: 23, 48, 86 and 22 app declarations lost to the theme.

### Changed

- **ImmortalWrt is no longer a gate target.** `tools/lib/stands.mjs` measures OpenWrt routers only: a running `imm*` stand is ignored, `--only imm2512` is refused. Same luci-base, different app set; on this release's wide run its two legs produced 1685 `noname` findings of their own apps and nothing to read.

- **Comments are written for a reader with no session history.** `docs/conventions.md`, "Comments": the invariant, the measured number, one pointer; attempts, task names, `../tmp` paths and CI run ids go to `docs/`. `fs-fit.js` goes from 85 % to 39 % comment bytes with its token stream identical.
- **The size ceiling is pinned once per release.** `node tools/size-budget.mjs --pin` in `/release`; between releases it is not raised. The week before this release raised it 17 times, each with a paragraph.
- **Page-scoped CSS keys off `#view[data-page]` and `.fs-content[data-page]`, not `body`.** The outgoing page keeps its rules for the whole staging window: 33 Overview rules used to drop for 1.4 s and grow the document 211 px. Selectors use `:where(#view)` to stay under the specificity ceiling.
- **The anchor sweep runs engines and stands in parallel and says what it saw.** `tools/scroll-anchor.mjs`: 390 s to 216 s on the same cells; new `tick`, `declines`, `below` and `repeat` cases; every finding names the exit the correction took and when; `--quick` says out loud what it skipped.
- **CI.** Chromium's sweep is a shard of `anchors` beside firefox and webkit (the `motion` slice sat at 39 of its 45 minutes); `owrtsnap` gates `live` and `anchors` again on owlab 0.6.1; a push reports whether the published feed was measured or skipped; `developer`/`tester` turn caps 200/140.
- **`docs/development.md` records the week's stand traps.** npm and long gates on a Windows checkout, `bg-wait` waiting out its cap, a detach that dies with its WSL call, two `ci-local.sh` runs colliding on one stand, `owlab exec` dropping stdin with exit 0 (owfeed/owlab#21) and reading `sh -c` after `--` as its own `--config` (owfeed/owlab#24), `owlab test` 0.6.1 removing the stands that were running.

### Fixed

- **The reader stays put across poll refills, on every engine, both scrollers, all three densities.** The theme corrected only where the engine anchored nothing. It now also corrects a refill a trusted engine declined (8-61 ms instead of 419), distrusts an engine after two misses and trusts it again after two hits, reads its own scroll write as settling rather than as the reader, measures growth by the refilled box rather than by a witness that can be blind, ignores growth below the reader, gives back the pixel its own floor sweep clamped, and writes floors at the measured height — a half-pixel rounding made the document 2 px taller and invalidated the engine's anchor. Drifts closed: 47-64 px on repeated refills, 60 px on a shrink above the reader on WebKit, 120 px on a refill one level inside a floored box, 431 px on Back.
- **The Overview no longer creeps once per poll tick.** The bar changed height inside its own measurement pass, 230 to 123 px; `fitChrome()` pins `min-height` and `height` for the whole decision. 0 px peak-to-peak on every engine. A WebKit-only suppression built on the wrong diagnosis never shipped.
- **Back returns the reader to where they were, on a phone as well as a desktop.** The restore is cancelled only by a scroll on the axis it carries, and the engine's clamp on a page still growing no longer reads as the reader.
- **The Overview's stray "Status" heading no longer flashes for the first 65-138 ms of a full load.** `header.ut` stamps `.fs-content` with the page, not only `body`; hidden without JavaScript too.
- **Four chrome faults.** A tap on a tab no longer defers the chrome fit for 400 ms; content hidden in place gives its floor back (258 px of empty ground under an unticked `depends()` row, now 0); a page with `[data-field]` cells no longer pins the main thread (926 observer callbacks a second on the file manager); `contentWidth()` no longer answers up to 256 px stale for 220-400 ms after a resize.
- **`install.sh` survives a dead dependency feed and refuses a dead own feed.** It also counts one opkg failure line per feed, not two, so 4 dead feeds of 8 no longer read as none.
- **Seventeen gates that passed on nothing now fail.** Packaging and shell checks, `update-po.sh` with no catalogue, a feed assertion that never ran, anchoring cells that were never measured, a mark on a sticky element, a swap whose growth never reached the document, a page that stops being LuCI mid-measurement, the staging check on a page still loading.
- **A foreign app's `hidden lg:flex` shows again on wide screens.** An invasive sheet re-hosted into `@layer theme` competes with the theme on specificity, and `.hidden.hidden` (0,2,0) beat Tailwind's `.lg\:flex` (0,1,0): luci-app-splify2's section rail was `display: none` at 1440 and 1920 px, now `flex`, 236 px. The rule skips class lists containing `:`, which LuCI never emits; `input[type=submit].hidden` from #12 stays hidden.

### Performance

- **The theme stops rewriting floors that did not change.** 725 clears and 625 writes per 25 s of polling become 70 and 70; the floor sweep touches only the boxes a mutation reached.
- **The live job's `motion` slice runs in 13 minutes instead of 39**, and `parity`/`audit` finish again: a page that pins the main thread is reported by name instead of costing the slice its whole budget.

## [0.14.12] — 2026-09-07

### Added

- **Everything CI runs can now be run here, and the stands stopped being the bottleneck.** `tools/ci-local.sh` reproduces every job and slice of `.github/workflows/build.yml` — including `jsmin-verify`, the owfeed build, the install-on-a-real-router leg and the per-engine anchor matrix, none of which any local command covered — with the same push/pull-request split, and it prints what it could NOT reproduce (signing, artifact hand-off between jobs) rather than passing silently over it. `owlab.yaml` gains a second instance of each OpenWrt line, so concurrent measurements stop colliding and nobody has to answer a question about the theme on an ImmortalWrt box because the others were busy.

- **`npm run pseudo-loc`, a gate that renders `docs/gallery.html` with every string 45% longer and fails on overflow — every RU layout fault landed above shipped because nothing rendered anything but English. Now wired into `npm run check:slow`, its 117 first-run findings triaged to 0.** Each word grows by a fixed amount, filler drawn from its own letters (no new break point, matching how a real translation lengthens a word rather than a sentence), Latin letters swap for accented look-alikes, and three shapes of real layout are asserted at 320/390px across all three densities: an element's own content past its box, a normal-flow box past its parent's edge, and content clipped by a scroller-less ancestor. Every check runs TWICE — once in English, once pseudo-localised — and only a finding that GREW past `--eps` between the two is reported, or the gate re-raises overflow already present in plain English (13 such findings measured on this tree: a synthetic unbroken RU compound, a breadcrumb path, an iface stat line — real, but not caused by translation and not this gate's to report). Three more false-positive shapes are guarded structurally: an empty `.modal` LuCI keeps in the DOM at all times, a collapsed submenu's links (an ordinary `display` under a `display: none` ancestor still gives zero client rects), and a deliberately fixed foreign width (the filemanager's 600px case, already decided in `tools/baselines/live-audit.json`) — a plain selector ALLOW list, the same shape as `a11y-gallery.mjs`'s `.exclude()`. Proven to bite: `flex-shrink: 0` on `.cbi-checkbox > label[for]` (task 0145, above) reverted in a scratch copy outside this checkout turns 6 clean width/density points into 6 findings, every one naming `label[for]` itself. The 117 findings left untriaged at first landing (9 distinct root elements, the rest the same element at another width/density) split into two piles, `--eps` untouched either way: five are the dropdown-ellipsis shape (task 0149) by other selectors — a breadcrumb path, a tab-strip label, a filename column, all shrink-then-ellipsis correctly and merely *measure* self-overflow the way any truncated element does — plus the meter's already-measured, margin-tolerant reserve (marginal even in English; pseudo-loc's own bracket wrapper, not a translation, tips it over) and the gallery's own deliberately-unbreakable `#g-longlabel` torture compound; all six are ALLOW-listed in `tools/pseudo-loc.mjs` with the reasoning inline, `--eps` untouched. The other three were real: fixed below (`.ifacebox-body`, `.cbi-filebrowser > .right`, `.cbi-checkbox`) and in `docs/gallery.html` (three `<input>` demo captions that read as markup, not a real button's label). Verification (task 0161) found the ALLOW walk excusing more than the selector it matched: it climbed from every match to `<body>`, excusing every ancestor along the way and reading 311 of 822 elements and 14 of 22 gallery sections as unmeasurable — including all four buttons of the "Row actions, plain table (Startup-style)" fixture this same triage had just added, so a reverted `flex-basis: auto` (`theme/55-buttons.css`, below) went undetected. Fixed to match only the elements each selector names; re-running then surfaced 66 findings, every one a cascading duplicate of the same three already-accepted leaves (`#g-longlabel`, `.cbi-progressbar`, `.table`) pushing their own CONTAINER's `scrollWidth` over (cumulative, not a new fault) — each container is now named explicitly with `:has()` against the leaf that causes it, and `.g-wrap` (the gallery's own outermost wrapper, not a widget any page renders) is excused outright, since it reads as "widest content on the page" for as long as any of the three exists anywhere on it. `.table *`'s own wildcard separately swallowed every row-action BUTTON inside a `.td.cbi-section-actions` cell, unrelated to the no-JS-carding contract that entry exists for; narrowed with `:not(.cbi-section-actions, .cbi-section-actions *)`, the Startup fixture's buttons now measure clean, and reverting `flex-basis: auto` to check reproduces exactly the expected finding (6 points, `button.cbi-button` self-overflow on "Принудительно завершить"). Separately, the SELF check's `eps + margin` tolerance could go NEGATIVE under a negative margin (`.zonebadge .cbi-tooltip`, `base/90-widgets.css`: `margin: -1.6em 0 0 -5px`, an overlap trick, not reserved room), which widens the pass condition instead of narrowing it and can report `by` as low as 0px — clamped with `Math.max(0, …)` so a negative margin now costs nothing, same as carrying none.

- **A real page, `admin/system/footstrap` titled Footstrap, dispatched by the menu like any other page, and the tab this theme used to staple onto `luci-mod-system`'s form is gone.** `root/usr/share/luci/menu.d/luci-theme-footstrap.json` (a menu.d the package shipped none of before this) and `htdocs/luci-static/resources/view/footstrap/appearance.js` add an ordinary `view`; the panel itself is unchanged — `fs-appearance.js`'s `build()` is reachable through the one export left, `renderStandalone()`. Motivated by a tab lost after Save & Apply on a real router, never reproduced on either stand: a panel stapled onto another app's form needed four compensating mechanisms a dispatched page needs none of, and all four are gone from `fs-appearance.js` now rather than staying beside the page that replaced their reason to exist — the `MutationObserver` on `#maincontent`, the 5 s mount deadline and its `console.error` path, the `body[data-page]` tracker (`PAGE`, `onPage()`, `_routeObserver`), the stale-group `WeakSet` (`disqualifyCurrentGroups()`), the `sessionStorage` return-key dance (`armReturn()`/`takeReturn()`), and `mount()`'s own `<li>` injection into `.cbi-tabmenu` — along with the `standalone` flag `build()` carried for exactly this fork, now that there is one caller and one behaviour. `menu-footstrap-common.js`'s page-module map drops `fs-appearance` the same way: a page reached by `menu.d` is loaded by the dispatcher, not by watching `body[data-page]` for a page the theme does not own. This also closes a latent bug never reproduced on either stand: `disqualifyCurrentGroups()` read `#view` at `data-page`-change time on the assumption that it still held the OUTGOING page, while `fs-router.js`'s navigate() deliberately inserts the incoming staged view first in tree order — only microtask ordering kept the two from colliding, and a second `data-page` write landing while a stage held an already-initialised group would have blacklisted that group and left the tab unmountable for the life of the document, the most plausible account of a user report that could never be reproduced. Minified `fs-appearance.js` drops from 15,218 B to 12,950 B (before the shared-name mangle pass); `resourcesJs` — 94,960 B, 960 B over its 94,000 B budget once the page work and the SVG sanitizer above had both landed — is back under it, at 92,690 B, with no change to the budget itself. No ACL change: `luci-theme-footstrap`'s existing `read`/`write` grant on `uci footstrap` already satisfies `depends.acl`'s "read or write" test, so the new menu entry gates on the same group the Save-to-router button already used. The view leaves `handleSave`/`handleSaveApply`/`handleReset` set to `null`: a view that leaves them unset still gets `view.js`'s default footer — measured live, `/admin/system/footstrap` rendered a working `Save & Apply | Apply unchecked | Save | Reset` bar wired to `apply_rollback`, and clicking it opened a modal reporting no changes to apply, since every axis here is a client-side preference already applied, not uci form state staged for a commit.

- **`docs/conventions.md` states the flex item's automatic-minimum-size rule, the one CSS behaviour four unrelated-looking bugs this session turned out to share.** A flex item's automatic minimum defaults to its content size unless the item's own `overflow` is not `visible`, which zeroes it — and each direction of that rule shipped a bug: the toggle knob left its pill (no `flex-shrink: 0`, so the pill shrank below its declared width while the knob did not), a form label escaped its section on ssclash (`flex: 1 1 100%` with no `min-width`), a closed dropdown's `overflow: hidden; text-overflow: ellipsis` sat inert (the automatic minimum held the `li` at content width, so nothing was ever offered to clip), and a row-action button's `overflow: hidden` zeroed its own minimum and made `flex-grow` divide the row by count instead of by need. No gate holds the rule in general — `pseudo-loc` catches the first shape once a pseudo-localised caption grows past a shrunk box, and nothing catches the third, an inert clip rule that never overflows anything.

- **`live-audit` gains `--lang`, so a signature that only reproduces in Russian gets its own baseline entry instead of failing every English run or hiding behind it.** Switching a stand to Russian by hand and running the unmodified gate produced 77 (owrt2512) / 70 (owrt2410) findings — not regressions, RU text is measurably longer and the checks that read box geometry are exactly the ones length moves — which would have either failed every English CI run or, if length-only findings were dropped instead, hidden the two real faults fixed below. `--lang ru` sets `luci.main.lang` on each router before the sweep and restores `auto` after (even on a crash, so an unflagged run can never silently inherit it), and keys the result `<stand>@ru`, composing with `--engine` the same way `@firefox` already does — a per-language union, never a merge into the English set. `owrt2512@ru` (255) and `owrt2410@ru` (254) are now baselined; 62 / 55 of those are RU-only, and one group of them — a `TypedSection` table (`firewall/zones`, `firewall/custom`, `services/ddns`, `services/samba4`) clipping its whole header row 49-65px at 1024px because `.cbi-section-table` carries none of `.table.fs-dt`'s reflow rules — is a real, currently unfixed defect, filed rather than patched here (`docs/development.md`). Also triaged: 58 stale signatures that no longer reproduced on either stand (an app-version bump on ssclash, an arrival/resize signature dedupe, both closed by the two fixes below) are dropped from `tools/baselines/live-audit.json`, and `/admin/services/ssclash/settings|320|clipped|div.cbi-section` — held in the baseline as an ordinary finding since ssclash was added — turned out to be the app's own inline `grid-template-columns: repeat(auto-fit, minmax(320px, 1fr))`, a 320px column floor that cannot fit a 320px viewport in any language, unrelated to the RU-only form-label fix elsewhere in this file that shares its page.

- **`docs/development.md`'s stand traps gain five more from this session, each one that cost a re-run before it had a name.** A mouse click parks focus and re-seats Tab order, so a probe that clicks before pressing Tab reports the skip link unreachable; a collapsed submenu's links carry an ordinary computed `display` while the parent `ul` is `display: none`, so `getComputedStyle` alone reads them as laid out (`getClientRects().length` does not); `$?` is unreliable in this WSL bash (`false; echo $?` prints `0`), the worst of the three because it turns a red gate green with nothing in the log to say so; on System → System, `button.cbi-button-apply` selects "Скопир. из браузера", not the Apply control (`.cbi-page-actions .cbi-dropdown.cbi-button-apply li[data-value="0"]` is), which produced a false NOT REPRODUCED on a repro battery keyed on the wrong selector; and `npm`, `python3` and any `*.sh` gate cannot run from the Windows side of this checkout at all — `npm run smoke` dies with `EFTYPE`, `sh tools/check-acl.sh` hits the Python Store alias — only from WSL, with node put on `PATH` by hand.

### Changed

- **The stacked key/value card halves the padding it spent on both halves of every pair.** Under `@container fs-content (max-width: 560px)` (the Overview's System card is the one live page of this shape; a header-less key/value table from any app is the other) `.td, .th` kept the row's own `padding: var(--fs-space-2-5) … 0` and hairline even after stacking, so a pair spent 10px + 10px + a hairline under the caption and the same under the value — 42px of chrome for two lines, the caption-to-its-own-value gap equal to the gap between pairs, so the pair read as two rows. The rhythm now sits on the `.tr` instead — `padding: var(--fs-space-1) 0 var(--fs-space-1-5)` (4px/6px) plus one hairline, moved off the cells (`padding: 0; border: 0`) and dropped on the last row — the same move the meter row's own fix made in `pages/20-overview.css`. Measured on the gallery's key/value specimen (`docs/gallery.html`, the 340px `.cbi-map`, 3 pairs): a pair 76.8px → 45.8px, the card 309.5px → 217.5px (-29.7%). `pages/20-overview.css`'s border-zeroing already names `.tr` alongside `.td`/`.th`, so it already zeroes the new row-level hairline on the Overview page with no edit of its own.

- **The dev stand's Russian catalogues are pinned in `owlab.yaml`, not installed by hand.** The first Russian sweep (below) found its faults by installing 22 `luci-i18n-*-ru` packages by hand; without a pin here the next `owlab up` wipes them and the next sweep starts from zero. One entry per `luci-app-*` above that ships a translation — `luci-i18n-opkg-ru`, `-wireguard-ru` and `-openconnect-ru` are deliberately absent, published by neither feed (25.12/apk, 24.10/opkg). RU strings run longer than English's, and this theme's gates rendered English only until 2026-09-06 — this pin is what makes the gap repeatable to sweep.

- **The pattern upload sanitizes an SVG instead of refusing it, when sanitizing is honest.** `_svgObjection()` (fs-assets.js) refused the whole file over a `<script>` element, an `on*` handler, a `javascript:`/off-router `href`, or a `style` value reaching off the document; `_sanitizeSvg()` walks the same parsed tree ONCE and now removes each of those instead — the element, the attribute, or (for `style`) just the one bad declaration, keeping the rest of the value — and hands back the ORIGINAL bytes untouched when nothing needed to go, so a clean upload is never run through a re-serializing round-trip that can silently rewrite namespaces and whitespace on a 138 KB tile. Cleaning is not the security boundary and was never meant to be one: the rpcd ACL authorises the upload regardless of what this file decides, and `root/www/cgi-bin/luci-theme-footstrap-pattern`'s `Content-Security-Policy: default-src 'none'; sandbox` is what actually stops the file running if it is ever opened directly — so this only trades a refusal an admin had to go hand-edit their way around for a working tile and a `ui.addNotification()` banner naming what came out ("removed N unsafe element(s) and N external reference(s)"). Only four things still refuse the file outright: not an SVG, a parser error, the wrong namespace, or nothing left once the unsafe parts are gone. Costs 1,148 B minified (4,630 B -> 5,778 B) — on the Appearance page module only, so the cold-page budget does not move.

### Fixed

- **Three places still described Appearance as a tab and gave, as the reason, a claim the shipped page now contradicts; a fourth carried the same contradiction about `fs-overview`; a fifth size-budget comment was one commit stale.** `view/footstrap/appearance.js`'s header comment said "the tab stays for now" and called `renderStandalone()` "the exact panel the System -> System tab mounts" — the card that removed the tab had already run, and the tab-mounting machinery is gone from `fs-appearance.js`. `docs/design-system.md` (twice) and `header.ut`'s right-cluster comment gave "a theme owns no dispatcher node of its own" as why Appearance was a tab, contradicted by `docs/architecture.md`'s own next section, which already describes `fs-appearance` owning `/admin/system/footstrap`. That same `architecture.md` carried the identical claim for `fs-overview` two paragraphs earlier: corrected to the real boundary — a theme MAY register a dispatcher node, `fs-overview` still watches `body[data-page]` only because Status -> Overview is `luci-mod-status`'s own page, not because a route is out of reach. `tools/size-budget.mjs`'s newest `cascadeCss` comment recorded 127,001 B / 499 B of head-room; a commit landed after it was written and the sheet now measures 127,100 B / 400 B — the two figures are corrected, the reasoning they were attached to is not. `docs/development.md` gains a stand trap from the same audit: a leftover `dist/` in the checkout carried a stamp (`0.14.11-r1`) its own bytes did not match, building 470/463 B (CSS/JS) heavier than a clean `git archive <tag>` build of the same tag — comparing against it would have read real growth as a shrink.

- **The toggle switch's knob no longer sits outside its own pill when a caption follows it.** `.cbi-checkbox` is a flex row, and a caption after the switch — `label.cbi-checkbox > input + label[for] + TEXT`, package-manager.js's and banip's real markup, not a bare switch with nothing beside it — made the pill itself a second, shrinkable flex item: the knob's `::after` keeps its literal size and a travel computed from the DECLARED width, so a shrunk pill left the knob past its own right edge. Measured with a Russian caption, the one long enough to break it at default density on every phone width, on the live Install dialog on both stands: RU/Normal/390px went from a 30.17px used pill (40px declared) and a 6.83px knob overhang to -3.00px; English only broke it at Density=Large — 36.22px used against 46 declared and a 6.47px overhang, to -3.31px. `flex-shrink: 0` on `.cbi-checkbox > label[for]` is the whole fix; a second guard was tried and measured redundant. The gallery's switch specimen carried no caption at all, so the pill was never a second flex item there and every gallery gate — `computed-diff` included — stayed green through the bug's entire life; it now carries the real markup and the caption that broke it.

- **Three Russian-only overflow faults the first RU sweep found: an interface-box head, an adblock tab and the Save & Apply caption.** The interface-box head inherited `.ifacebox`'s `white-space: nowrap` with no override of its own — unlike its sibling `.ifacebox-body`, fixed the same way already — so LuCI's RU string for "IPv4 Upstream" ran past its own box: measured 301px in a 288px column at 320px/Density Large, 41.3px past `#view`, the `.cbi-section` clipped 42px with no scroller (EN: 0). `white-space: normal; overflow-wrap: anywhere` on `.network-status-table .ifacebox-head`, the body's own pair, is the whole fix. adblock's Overview tabs escaped their column next to it: the `<a>` already carries `text-overflow: ellipsis` (`base/50-chrome.css`), but the `<li>`'s `max-width: none` (`theme/40-tabs.css`) left its automatic flex-shrink minimum at the label's full content width, so the ellipsis never engaged — "Настройки межсетевого экрана" measured 293px in a 264px column at 320px/Large, 28.6px past it, the section clipped 30px (EN: 0). `max-width: 100%` on the plain (non-mode) `.cbi-tabmenu > li` is a no-op everywhere the tab already fit. Last, the Save & Apply split button's caption was cut worse in RU but already broken in EN: Save/Reset are plain text with nothing to give, so a `nowrap` `.cbi-page-actions` put the WHOLE shrink onto the one sibling with an ellipsis to spend, cutting up to 119px on the gallery's own EN fixture at 320px/Large. `flex-wrap: wrap` on `.cbi-page-actions` sends whichever item no longer fits to its own line instead of shrinking it, measuring 0px cut at every width/density this bug was filed against but one — a full RU sentence at Large density in a 320px column still falls 33px short even alone on its line, which is the one case left for the caption's own ellipsis to answer.

- **A closed dropdown's value ellipsises instead of cutting itself off mid-glyph.** `.cbi-dropdown > ul > li` already carried `overflow: hidden; text-overflow: ellipsis`, but a flex item's automatic minimum floors it at its own content width until `min-width` says otherwise, so the ellipsis never engaged: measured at 320px, RU cut mid-glyph 132px (Compact) / 225px (Normal) / 280px (Large) on https-dns-proxy, 66px on `nlbw/config`, 70px inside the network interface-edit modal. `min-width: 0` on the same selector is the whole fix. No `title`/`aria-label` added: the full string stays in the DOM and the accessibility tree either way — a `title` is not announced on touch, and an `aria-label` carrying the SHORTENED text would break WCAG 2.5.3 (the accessible name must contain the visible text). The mobile-only `.cbi-dropdown { min-width: 0; max-width: 100% }` override in `theme/90-responsive.css`, suspected dead against the desktop rule's higher specificity, measured NOT dead and left in place: it is the only cap on a BUTTON dropdown (`.cbi-dropdown.btn`/`.cbi-button`, e.g. Save & Apply) at phone widths, which the desktop `:not(.btn):not(.cbi-button)` rule never reaches — deleting it moved `div.cbi-dropdown.btn`'s `min-width`/`max-width` at 390px in `computed-diff`.

- **Two of three faults the second RU sweep found: a form label escaping its section, and row-action captions painting over their neighbours.** ssclash's settings form stacks a `.cbi-value-title` above its field under 767px (`flex: 1 1 100%`), and a flex item's automatic minimum size is content-based once a percentage basis is no smaller than the content — a label whose text runs short of break points renders at its own min-content instead of the row's width. Measured on the live form at 320px: 320px wide in a 254-276px row, the `.cbi-section` clipped 33-50px with no scroller to reach the rest, 0 with the English string in the same box. `min-width: 0` on `base/30-forms.css`'s `.cbi-value-title` is the whole fix — stated once on the desktop rule, it survives the later mobile layer untouched because that rule restates `flex`, never `min-width`. Separately, `base/95-luci.css` sizes every row-action button `flex: 1 1 4em` inside `.td.cbi-section-actions` (Startup, firewall rules and forwards, network, routes, ddns, processes — anywhere outside the Save & Apply footer's own `flex-wrap` fix above): a caption longer than 4em shrinks the box below its own text once the row runs short of room, and a plain `overflow: visible` button prints the rest over the next control — 14-19px on Startup, 12-13px on "Клонировать", 16-18px on "Перезапустить"/"Перезагрузить", 5px on "Принудительно завершить", 0 in English. A first fix (`overflow: hidden; text-overflow: ellipsis; white-space: nowrap` alone) clipped the spill but regressed the desktop: with a DEFINITE flex-basis, `overflow: hidden` zeroes the automatic minimum in every row regardless of whether it needed to shrink, so `flex-grow` divided the row by count instead of by need even with room to spare — Firewall Zones at 1440px went from 37.66/97.73/89.69px (v0.14.11) to 75.02/75.03/75.03px, the same 225.08px row total, 11-21px of caption ellipsised for nothing; 82 elements on owrt2512 and 108 on owrt2410 gained clipping that had none before, 27 and 60 of them at 1440px. `flex-basis: auto` on the same rule is the actual fix: it hands the automatic minimum back to the caption's own content, so `flex-grow` only ever redistributes genuine slack — reproduced on the gallery's Startup fixture at 1440px, `flex-basis: auto` reads back the exact v0.14.11 widths (101.58/137.72/112.08/230.25px), 0px moved, with `overflow: hidden` and the ellipsis left in place for the row that is genuinely narrower than its captions. That fix's own selector over-reached too (task 0151): `.td .cbi-button, .td .btn` matched every button in every cell, not just the action ones this was filed against — measured collateral, 14 buttons took `overflow: hidden` for nothing that clipped, the icon-only rail drag handle and DHCP leases' plain-cell "Reserve IP" among them, growing the leases rows 50px → 50.84px (10 rows at 1280). `.cbi-section-actions .cbi-button`/`.btn`, two selectors later in the same rule, already reaches every real action button — `.cbi-section-actions` sits on the `.td` itself — so the bare `.td` pair is dropped outright, saving 25 B; the original fault stays fixed, verified on the gallery's Firewall Zones and Startup-RU fixtures. The third finding — a closed `.cbi-dropdown`'s value clipping itself worse in RU, on https-dns-proxy, `nlbw/config` and the network interface-edit modal — reproduces (its own box already uses the full width its field is given, confirmed empirically; the shortfall is real translation length, not wasted padding) but has no fix that stays inside this task's file list without either widening the mobile field width (`theme/90-responsive.css`, unassigned) or letting the closed control wrap to two lines, which conflicts with the `height: var(--fs-control-h)` invariant `theme/65-dropdown.css` already documents and measured — left open, filed for the next card.

- **`css-floor` classifies CSS VALUES now, not just properties, and catches `overflow: clip` sailing a version past the theme's own declared floor.** The gate scanned properties, at-rules, pseudos, functions and units but never a property's VALUE, so `overflow-x: clip` (`.fs-main`) and `overflow: clip` (`.fs-staging`) — Safari 16, one version above the declared Safari 15.4 floor — passed silently. `tools/css-floor.mjs` gains a `VALUES` table, checked only for the handful of property/value pairs worth tracking (most values share their property's support, so this stays a short list rather than a scan of every value in the sheet), and classifies `overflow: clip` SOFT: measured in a real Chromium with the declaration forced to `initial` (what an unsupported value leaves behind), the desktop sidebar's `.fs-main` degrades to a sideways scrollbar (its sibling axis is already `overflow-y: auto`, and CSS Overflow 3's cross-axis correction takes `visible` to `auto`), while the top/narrow layouts and `.fs-staging` degrade to whole-page horizontal scroll — exactly how stock LuCI, with no `clip` at all, already renders — and `.fs-staging` stays `visibility: hidden` regardless, since nothing inside a staged view sets `visibility: visible` on itself. `docs/css.md`'s progressive-features table and `tools/baselines/css-features.json` both gain the entry.

- **The pattern upload's SVG check no longer refuses a `style` attribute outright, which turned away nearly every real upload.** `_svgObjection()` (fs-assets.js) treated any element carrying `style=""` as unacceptable — an Inkscape export examined for this fix carried 278 such attributes, `style="fill:#100f0d;fill-opacity:1;fill-rule:nonzero;stroke:none"` and its kind, not one of them containing a reference of any sort. The attribute is now refused only when its value reaches off this document — `url(` naming anything but a `#fragment` inside the same file, `@import`, or a CSS `expression(` — so a same-document `url(#gradient)`, how every SVG gradient and clip-path is written, is admitted, while `url(//evil.example/x.png)` and `url(http://evil.example/x.png)` still are not. The `<style>` ELEMENT stays refused whole and unconditionally: a tile has no legitimate use for one, and parsing its CSS to tell a safe declaration from a dangerous one would be exactly the grammar-guessing this check avoids everywhere else.

- **Three real faults `pseudo-loc`'s first run found among its 117 findings: a Port-status tile's stat line, the file-upload strip's button row, and a long checkbox caption.** All three trace to the same shape: a text-only `nowrap`/ellipsis rule reaching a child that has no text to ellipsis. `.ifacebox .ifacebox-body` inherited `.ifacebox`'s `white-space: nowrap` (right for a one-word head, wrong for a stat line) with no override of its own — the plain Port-tile fixture, no `port_*.svg` icon, measured 33px of self-overflow at 320px/Large in PLAIN ENGLISH, already past the fix `#cbi-network-interface` and `.network-status-table` each carried for the same rule under different scopes; the fix moves to the base `.ifacebox .ifacebox-body` rule once, and the two scoped copies drop their now-redundant `white-space`/`overflow-wrap` pair. `.cbi-filebrowser > .right` inherited the SAME text-only rule (`.cbi-filebrowser > *`) meant for a one-line row of text, not a nested flex row of buttons: `nowrap` blocked the Create/Cancel pair from ever wrapping and `overflow: hidden` clipped whichever one lost with no "…" to show for it — measured 76.42px of Cancel's label past its box at 320px/Large, no ellipsis rendered, the severe "text the reader cannot reach" case this gate's own docs name. `white-space: normal; overflow: visible` on the same selector restores the ordinary button-row wrap the theme gives everywhere else. `.cbi-checkbox`'s caption (a plain text flex item, not a torture string — the theme already ships one real 14-letter Russian word here) had no `overflow-wrap` at all, so a single word too wide for the row pushed the whole thing 24.63px past `.cbi-value-field` at 320px/Large instead of breaking; `overflow-wrap: anywhere` is the fix, same reasoning `theme/65-dropdown.css` already gives the same two properties.

- **A meter no longer colours by fill alone: "Total Available" and "Swap free" warn on a LOW reading instead of a high one, "Buffered"/"Cached" never colour, and the package-manager's own disk bar is finally annotated at all.** Forum topic #134 (2026-09-06): Status -> Overview's "Total Available" row turned yellow at 91% free — healthy, not a warning — and "Swap free" showed permanent red at 100% free, a healthy router looking worse than the reported symptom. `annotateMeter()` (`menu-footstrap-common.js`) now reads the row's own label (`_(msgid)`, matched the way `fs-overview.js`'s `ROLES` already matches a card title — verified against `modules/luci-base/po/ru/base.po`: all four msgids below live in the `base` domain loaded on EVERY admin page, not one only Status -> Overview fetches, unlike `_('Free')`, which has no entry there and comes back untranslated) and picks one of three rules: INVERTED ("Total Available", "Swap free") fires the same 80/92 split from the OTHER end of the fill (`100 - FS_METER_WARN/DANGER`, not a second pair of numbers — the same health question asked from the opposite side); NEUTRAL ("Buffered", "Cached") never colours, a full page cache being the kernel's own bookkeeping, not a resource running out; everything else — a third-party app's own meter included, which this theme cannot tell apart from the seventeen used-based bars measured live on Overview alone — keeps the plain fill-based rule, a wrong colour on the rare inverted exception costing less than going dark on the common case. Separately, `parseMeterPercent()` gains a third, start-anchored pattern for the one title shape observed LEADING with its percentage instead of trailing it — the package-manager's own disk bar, `'6% used (62.91 GiB used of 1006.85 GiB, 943.95 GiB free)'`, measured live — which used to parse to null and get no `role`, no `aria-*` and no colour at all; the pattern cannot pick a wrong number out of the same title (`^(-?\d+)%` cannot match the leading "62" of "62.91 GiB", a decimal point following those digits rather than `%`), and is tried only after both end-anchored patterns fail. Costs 192 B minified (`menu-footstrap-common.js` 4,257 B -> 4,449 B); `resourcesJs` measures 93,130 B, 870 B under its 94,000 B budget, no change to the limit itself. `po/templates/footstrap.pot` did not carry the four new msgids yet, which is what `update-po.sh --check` (`npm run i18n`) reports as a stale catalogue rather than an untranslated one — a rescan adds them, 118 strings total. `ru` and `es` get real `msgstr`s for all four, copied from `luci-base`'s own `po/<lang>/base.po` entry for the same msgid rather than invented (`Буферизовано`/`En búfer`, `Кэшировано`/`En caché`, `Свободно в подкачке`/`Intercambio libre`, `Свободно`/`Total disponible`): `lmo_translate_ctxt()` (`modules/luci-base/src/lib/lmo.c`) resolves a hash-keyed lookup against whichever archive's entry loads first for the two catalogues sharing this msgid with no msgctxt, so matching `base`'s wording is what keeps a footstrap `.lmo` that ever wins that race printing the same word `luci-mod-status` prints everywhere else on the page, not a different one only here.

- **A WireGuard public key no longer runs past its own box, and a firewall rule-jump tooltip wraps instead of refusing to.** `code` inside `.cbi-value-title`/similar had no `overflow-wrap`, so a 44-char base64 key with no space or hyphen anywhere in it — `admin/status/wireguard` — measured 64px past the content column at 320px; `overflow-wrap: anywhere` is the same escape hatch a MAC and a hostname already carry elsewhere in this sheet. `.cbi-tooltip`'s `white-space: pre` never wraps regardless of where a space sits, so a firewall rule-jump hint ("Chain POSTROUTING, Rule #1") measured 65-72px past the column at 320px, spaces and all — `white-space: pre-wrap` keeps every literal whitespace run this rule exists for while letting the browser wrap at one of them. Both found by `live-audit`'s baseline audit (above) and confirmed to reproduce exactly by reverting each fix in turn and re-running the gate.

- **A `TypedSection` table's header row no longer clips itself at 1024px, RU: `firewall/zones`, `firewall/custom`, `ddns` and `samba4`, the group `live-audit --lang ru` filed rather than fixed (task 0157/0162, above), are closed.** `.cbi-section-table` already cards under `@container fs-content (max-width: 960px)` (theme/65-dropdown.css) below that width, the same machinery a config table with inline widgets needs; the bug was never the mechanism, it was which box the query reads. `fs-content` binds to `.cbi-map`, one level above the `.cbi-section` that holds the table and spends `--fs-card-pad` (16px a side, 32px total) before the table ever sees the width, so the query's 960px never matched what the SECTION actually had left. Measured live: firewall zones' `.cbi-map` sat at 968px — clearing the un-adjusted check — while the section handed the table only 936px for six RU headers needing 1017px, clipping the row 49-65px with no scroller anywhere near it (English's shorter headers happened to fit the same 968px, which is why only RU showed it). The threshold moves to 992px (960 + 32), reading what it always meant to regardless of column count, language or viewport — not a number picked for 1024px or for Russian. A scroll fallback was considered and rejected: this table can hold `.cbi-dropdown`/`.cbi-dynlist` widgets whose open list a scroll container would clip, the exact trap `.fs-xscroll` is already kept away from. Neither `pseudo-loc` (320/390px only) nor `computed-diff` (1280/390px) would have caught this on their own — the failure lives in the 936-992px band neither renders at — so `docs/gallery.html` gains a `.cbi-map`-pinned specimen reproducing the exact 968px/1017px numbers, and `computed-diff` now reads its header row's `.th`/`.td` switching `display: table-cell` -> `block`. `live-audit --lang ru` is the gate that saw the live bug and is the one to re-run before pruning the baseline entries it left (`docs/development.md`).

- **Six live `luci-app-acme` findings a baseline rewrite dropped are back, and the RU/EN "no longer reproduce" asymmetry (95 vs 3) that rewrite's sibling run surfaced is resolved rather than papered over.** `tools/baselines/live-audit.json` lost `/admin/services/acme/logread|<width>|noname|textarea#syslog` (all six widths, `owrt2512` only) between one baseline rewrite and the next; `live-audit --all --pages-all` reproduced them deterministically on re-check — `luci-app-acme`'s own `form.TextValue` textarea, no `for=`, the same app-owned shape the rest of the `noname` group already carries — and they are restored to `owrt2512` and, since `noname` does not depend on language, to `owrt2512@ru` (not `owrt2410`, whose acme app does not render this page at all). The 95-stale-vs-3 asymmetry traces to two things: 91 signatures (46 `owrt2512@ru`, 45 `owrt2410@ru`) were the whole sub-tree of the `TypedSection` table fix already in this changelog (992px, above) — genuinely gone, live-verified, pruned — and three `owrt2410@ru` `banip/processing_log` entries need accumulated log content to overflow at all, which a freshly booted container does not have; left in place rather than pruned on one clean run's word, the same reasoning `docs/development.md` already gives the RRD-graph race. A first pass at pruning used `--prune`'s literal "replace with what this run saw" and nearly dropped the six acme signatures a second time: `noname`'s check reads `el.textContent` as a name, and this textarea's content is the log line the page's own async RPC writes in — an unresolved-content race, not a fix, indistinguishable from the RRD `img` case already on this page (`docs/development.md`).

- **The four strings `update-po.sh --check` flagged after tonight's catalogue rescan are translated, one after its English source was rewritten.** The rpcd ACL description for `luci-theme-footstrap` — shown verbatim in LuCI's own permission UI — read like a commit note ("depends.acl", "check_acl_depends", "the existing read grant already satisfies … so nothing else here changed"), not text a router admin should ever see; it is rewritten to "Footstrap theme settings saved to the router, the login background and pattern uploads, and the Footstrap settings page" and only then translated. `Footstrap` (the new menu entry's title) gets `msgstr` equal to its `msgid` in both `ru` and `es` — a product name translated is a mistake, not a missing string, noted as such beside both entries so it is not "fixed" later. The sanitizer's two upload messages (`fs-assets.js`) read fine in English as written and ship unchanged; `ru`/`es` gain real translations matching the file's existing register (`Не удалось прочитать файл.` / `No se pudo leer el archivo.` and neighbours). `npm run i18n` goes from 4 untranslated strings to 0.

- **The release runbook makes checking CI explicit and two-sided instead of "wait for a green pipeline": read `main` before tagging, read the tag's own run job-by-job after.** `v0.14.12`'s tag run failed, but the cause predated the release — the previous commit on `main` had failed the identical way the day before, on the same upstream condition (a snapshot-feed 404 taking `apk update` down under `set -eu`), and nobody had checked. The runbook (`docs/releasing.md`, `.claude/skills/release/SKILL.md`) now reads recent `main` runs before pushing (`gh run list --limit 6`) and treats a pre-existing red as something to resolve — an infrastructure condition or a real regression — before tagging onto it; after pushing, it reads the tag's own run job-by-job (`gh run view <id>`, `gh run view --job <id> --log-failed` for the failing step) and names the cause instead of only waiting for green, before the asset/`.sig` check that already existed. Also noted: `release` only runs once whatever it gates on is green, by design, so one red leg unrelated to the diff still holds the tag — and on the maintainer's Windows machine, `gh` is not on `PATH` in Git Bash or WSL and must be called by its full path, `/c/Program Files/GitHub CLI/gh.exe`.

- **`live`/`anchors` no longer install on `owrtsnap`, and a new `live-snapshot` job (`continue-on-error: true`, absent from `release`'s `needs`) carries that leg instead — a release is no longer held by somebody else's snapshot-feed rebuild.** `owlab install owrtsnap …` runs owlab's own stage-3, which opens `set -eu; apk update; …`: OpenWrt's snapshot feed rebuilds continuously and names its kmods index after the kernel hash, so a slightly older image's index can 404 mid-run with no code change involved — measured on runs 34036001267 and 34095751675, both green on `owrt2512`/`owrt2410` and red on `owrtsnap` alone, on the identical commit (`ERROR: wget: exited with error 8`, `unexpected end of file` on the kmods `.adb`, then `1 unavailable, 0 stale; 10206 distinct packages available` and a non-zero exit anyway, ahead of owlab's own per-package loop, which is already tolerant of one missing package). A retry does not help — `tools/ci-retry.sh` is for a stall, and a 404 is not one, and it had blocked a tag twice (this one and the one before it). `live-snapshot` still boots `owrtsnap`, still runs the same gates `live` runs for `owrt2512`/`owrt2410`, and still shows failed on a genuine finding for a maintainer to read; it is simply no longer in the set `release` waits on. `docs/ci.md`'s job graph and job table follow. Confirmed directly against the live feed (task 0172): `owlab up owrtsnap` reproduces the identical failure locally, `docker image inspect docker.io/openwrt/rootfs:x86_64-master` puts the base image's own build at 2026-05-29, and the feed's `kmods/` directory today lists only ten hashes, `6.18.34` through `6.18.44` — `6.18.33`, what the image is pinned to, has already rolled off that retention window entirely, so this is a standing mismatch rather than an occasional one and reproduces on every run until the upstream image is rebuilt. Nothing in `owlab.yaml` reaches it: the failing repository line is baked into `/etc/apk/repositories.d/distfeeds.list` by OpenWrt's own image build, not by anything under `defaults:`/`routers:`, and `apk update` refreshes every configured repository in one shot before the per-package loop runs, so trimming `kmod-nft-offload` (or any package) out of the list changes nothing — the command that fails never reaches that loop. The cure stays upstream in owlab; `docs/development.md` gains the trap for telling this red apart from a real snapshot regression.

### Security

- **`xml:base`, unexamined until now, no longer lets a perfectly relative `href` inside a pattern SVG resolve off-router.** Security review finding (LOW): `_sanitizeSvg()` (fs-assets.js) blocked a leading `//`, an absolute scheme and `data:`/`blob:`/`about:` on `href`/`xlink:href`, but a document carrying `<svg xml:base="http://evil.example/">` and a perfectly relative `href="x.png"` resolves against the attacker's base in a real browser — nothing in that `href` is off-router on its own, so the check had nothing to catch and the ORIGINAL bytes went through the passthrough untouched. Predates this pass (the old refusing `_svgObjection()` had the same gap) and is closed at the cause rather than the instance: `xml:base` is removed from ANY element carrying it, not only the root, because it is not itself a reference — it moves what every relative one under it resolves against, `href`, `xlink:href` and a `style` attribute's `url()` alike — so removing the one attribute that redirects resolution closes all three at once, the same reasoning `<style>` is already removed whole for above (no legitimate use in a background tile). Matched on the literal `xml:` prefix, consistent with every other attribute check here reading a qualified name rather than a resolved namespace: `xml` needs no declaration to mean this, and an export that aliases some other prefix to the XML namespace just to carry it is a narrower attack left uncaught on purpose, the same tradeoff the rest of this file already makes. Closes a second LOW finding in the same review: `tests/assets.test.mjs`'s fake `DOMParser` stand-in hardcoded every element's `namespaceURI` to SVG's regardless of any `xmlns` in the fixture, so three of `_sanitizeSvg`'s own comments claiming behaviour "measured executing on all three engines" — a prefixed `<s:script xmlns:s="…svg">`, an element re-namespaced to xhtml, a root spelled `svg` but namespaced wrong — were exercised by no test at all: every fixture read back as SVG's own namespace no matter what it declared. The stand-in now resolves `xmlns`/`xmlns:prefix` declarations down the tree the way a real parser does (`xml:` itself needs no declaration, Namespaces in XML §4), so a fixture can finally put an element in the wrong one; four new tests cover the `xml:base` case above and the three namespace claims. Costs 53 B minified in the shipped file (fs-assets.js: 5,778 B -> 5,831 B) — the namespace resolution that proves it lives only in the test file, which does not ship.

- **A CSS hex-escape hiding `url()` inside a pattern's `style` attribute no longer slips past the external-reference check.** `_externalStyleRef()` matched the literal string `url(`, so `background:u\72l(//evil.example/x)` (`\72` is 'r') reached a real CSS tokenizer as an ordinary external `url()` while the literal match never saw it — the LOW finding from the `/security-review` run on the earlier `style`-attribute narrowing (above, "The pattern upload's SVG check no longer refuses a `style` attribute outright"). `_cssUnescape()` decodes CSS escapes (`\` plus 1-6 hex digits, CSS Syntax Level 3 §4.3.7) before the same regex runs, closing the bypass without a second grammar to maintain — once the escape is gone, the literal match is exactly what a browser would have resolved.

- **Four residual gaps in `_sanitizeSvg()`, none of them fixed, all four now recorded as comments at the line a future reader meets them.** The 2026-09 review confirmed each survives the filter — an embedded control character folds `javascript:` past `/^javascript:/i` (`href="javas&#9;cript:alert(1)"`, XML attribute-value normalisation does not collapse the character reference the way HTML does, and a URL parser strips the TAB before resolving the scheme); a presentation attribute carrying the same `url()` a `style` value can (`fill="url(//evil.example/x.svg#g)"`) is checked nowhere, since only the `style` attribute ever runs through `_externalStyleRef`; `<!DOCTYPE svg SYSTEM "…">` survives `XMLSerializer` untouched, because no shipping engine resolves an external DTD to begin with; and an SVG event attribute prefixed to the SVG namespace itself (`s:onload`) still does not fire, because SVG defines its event handlers in no namespace at all, prefix or none. None is exploitable through how this bundle is actually served: the CGI answers a direct request with `Content-Security-Policy: default-src 'none'; sandbox`, and every other path renders the file as `mask-image`/`background-image`/`<img>`, which reads no `href`, executes no handler and resolves no DOCTYPE. Left unfixed on purpose — closing the first two costs either more string surgery over values a browser's own parser already handles better, or a `url()` check against every presentation attribute the SVG spec can grow, the same grammar-guessing this file exists to avoid, for a hole nothing reachable can use — but undocumented, each is a rediscovery waiting to be re-reported as new or "fixed" by someone who cannot see why it was left. Comment-only: costs nothing shipped, since terser strips comments before anything reaches flash (`resourcesJs` unchanged at 92,935 B).

### Performance

- **The CSS size budget rises to 127,500 B, 499 B of head-room, after the technical routes to stay under 127,000 B ran out.** `cascade.css` measured 127,001 B, 1 B over budget, once the day's seven RU/overflow fixes above (the toggle switch's knob, the form label, the interface-box head, the tab menu item, the Save & Apply footer, the row-action captions and the closed dropdown) were in — roughly 509 B of them, against 242 B won back the same day (dropping a scroller, -217 B; narrowing the row-action selector to `.cbi-section-actions .cbi-button`/`.btn`, -25 B) for a net cost of about 267 B. Two of the seven — the form label and the interface-box head — had left text completely unreachable, with no scroller anywhere near it, which is what buys the raise rather than a further trim. `tools/size-budget.mjs` carries the dated log.

## [0.14.11] — 2026-09-05

### Added

- **The content column's 1280px cap is now the reader's to move.** Appearance grows a Content width slider running from 1280px — the width every page in this theme was designed against — up to 3840px, which stands in for "uncapped": no CSS viewport in ordinary use reaches it, since even a physical 4K panel reports a scaled CSS width well under it. It only widens; there is no reason to offer a column narrower than the default, and keeping 1280 as the left end also puts `--fs-content-min` (500px, what the sidebar-to-bar fold is measured against) out of reach by construction rather than by a rule someone has to remember. The value is written as a real px length because `columnWidth()` reads the token through a `getComputedStyle` probe and `theme/50-toplayout.css` puts it inside a `calc()` — `none` and `100%` break both, and a value the CSS accepts but the probe cannot parse would leave the JS model saying 1280 while the box is wider. The modal follows the column deliberately, sharing the one token rather than keeping a second cap to reconcile. The fit re-runs on every move rather than deciding against the width the column had a moment ago — measured at a 1920px viewport with no reload, the real box and the model agree at every stop, off by 0. Asked for in #44.

- **A fifth colourway, `forum`, wearing the OpenWrt forum's own scheme.** Its colours are sampled from forum.openwrt.org rather than eyeballed — Discourse's `--primary`, `--secondary`, `--tertiary`, `--success`, `--danger` and `--highlight`, read in both of the site's schemes: white page with near-black ink and a `#0088cc` accent in light, `#222222` page with `#dddddd` ink and `#0f82af` in dark. None of the six clears 4.5:1 as *text* on the surface its own scheme pairs it with — Discourse checks contrast for a filled pill or an icon, not for the export tier every LuCI app prints text in — so each is moved the way `2020`'s cyan was: hue and saturation held, lightness walked until the ratio clears, with the before and after ratio recorded beside it (`#0088cc` 3.89:1 → `#0073ac` 5.19:1 on the page and 4.55:1 on a panel, `#009900` 3.78:1 → `#008000` 5.14:1, `#e45735` 3.68:1 → `#c63c1b` 5.17:1). `--highlight` has no footstrap analogue and its sampled `#ffff4d` measures 1.07:1 as text, so it fills the one status slot the forum's scheme has no colour for, `--fs-warn`. The masthead's navy stays out: `--secondary` is `#222` in both of the forum's schemes, so its page never turns navy, and the chrome reads `--fs-panel` regardless. The cascade budget goes to 129,700 B for it. In dark mode the bar wears the masthead's navy (`#002b49`, measured live) as a flat fill, like `--fs-bar-bg` everywhere else: the bar's ink measures 10.7:1 on it and its dimmed ink 5.8:1. Light mode keeps a white bar because that is what the forum's light scheme has (`--header_background #ffffff`, ink `#333333`).

- **A meter carries its own reading and colour.** `.cbi-progressbar` gains `role="progressbar"` plus `aria-valuemin`/`aria-valuemax`/`aria-valuenow` and an `aria-valuetext` spelling the whole reading ("11.98 GiB / 15.50 GiB (77%)"), plus a name taken from the row's own label where the markup carries one. Before this the reading lived ONLY in the `title` attribute, drawn on screen by `::after { content: attr(title) }` — generated content carries no text node, so the value did not exist for a screen reader at all (WCAG 4.1.2). Colour: `warn` from 80%, `danger` from 92% — `theme/25-progressbar.css` had never read `--fs-warn` or `--fs-danger` even once, and on a live Overview the same blue stood at Swap free 99%, Total Available 77%, Used 36% and Disk space 6%. The split is a decision, not a measurement (80% of an 84 MiB overlay and 80% of an 8 GiB disk are different news), chosen for predictability across every meter on the page. The annotation is not handed out through the one global `window.progressbar` alone: Overview's own includes (`20_memory.js`, `25_storage.js`, `30_network.js`) declare and call their OWN local `progressbar()`, never the theme's — so `fs-overview.js` instead walks every `.cbi-progressbar[title]` on each poll tick, inside the `arrange()` callback that already runs, with no second observer. A meter with no name in its markup names itself by its own reading: `aria-label=""` does not stop accessible-name computation — measured through CDP `Accessibility.getPartialAXTree`, Chromium falls back to `title` — and closing that is not reachable while the reading itself still lives in `title`, the only thing `::after` has to paint.

- **An Overview card collapses from the keyboard, and its own heading does it.** The page carried 14 `[data-clickable]` elements — the poll indicator plus one Hide/Show toggle per card — and every one was a bare `<span>`: no `tabindex`, no `role`, no `aria-expanded`, so Tab never reached one and a screen reader announced a run of text with no name, role or state (WCAG 2.1.1 and 4.1.2). The section heading is now the card's one focusable disclosure control (`role="button"`, `tabindex="0"`, `aria-expanded`, `aria-controls`, Enter and Space), while a mouse click still travels the exact path it did before: LuCI's own handler stays the only one, keyboard and heading forward into it, and nothing fires twice. The poll indicator in the header became a real named, keyboard-reachable button too, but carries no `aria-expanded` — it does not disclose anything, it pauses polling; the role goes only to an indicator carrying `data-clickable`, since `ui.showIndicator` sets that attribute only when it was handed a click handler, and a tabstop with no handler behind it would be worse than the bare span it replaces. The focus ring and pointer cursor are scoped the same way, to `[data-clickable]`, so the two cannot drift apart.

- **A `display` change on a table no longer erases its semantics.** LuCI's `.table` is a real `<table>`, and the theme changes its `display` in more than twenty places: on Overview that is Memory, Storage and the port list at every width, on a phone every `.fs-dt` (leases, leases6, assoclist and each app's own status table). Any `display` other than `table`/`table-row`/`table-cell`/… drops the implicit `table`, `row` and `cell` roles HTML-AAM derives from a real table (WCAG 1.3.1), and the column a value belongs to stopped being announced. `fs-select.js` now stamps the `table` / `rowgroup` / `row` / `columnheader` / `cell` chain unconditionally — unconditionally, because a media query's or a container's live state is not something JS can read at the point a role would need writing, and a role matching the implicit one costs nothing while the table IS a table, saving it the instant `display` moves away. `tools/table-contract.mjs` holds both sides of the pairing: it fails when the role map in the module shrinks, and it fails when `styles/**` gains a new table `display` rule the map has no role for. The three size budgets follow the numbers up: `cascade.css` to 127,000 B (126,481 measured), the shipped JS to 94,000 B (93,761) and a cold page to 58,100 B (57,894) — the four modules that grew are `fs-overview.js` 3.0 → 4.1 KB, `menu-footstrap-common.js` 3.3 → 4.2 KB, `fs-select.js` 9.5 → 9.9 KB and `fs-chrome.js` 6.3 → 6.7 KB, three of them cold.

### Changed

- **The bar is a solid surface, and the theme ships no decorative shadow and no blur.** The sticky bar was 88% of the panel under a 12px `backdrop-filter`; cards, tables, tab strips, alerts, the `#view > h2` plate, the SSH-keys panel and the range thumb each carried a 1px drop shadow. Measured on a stand at the page most favourable to the pair — a pattern wallpaper at full strength, the bar over scrolled content, 1180x720 at 2x — turning the shadows off moved 2,171 pixels of 3.4 million (0.064%) and turning the blur off moved 1,346 (0.040%). What the translucency did buy was visible: the page showing through the chrome as a sharp edge rather than as glass. Both go, and with them the four overrides that existed to undo them (`04-nocolormix.css`, `95-a11y-media.css`, the print sheet, the sidebar's own `backdrop-filter: none`). Kept: the focus rings, the pressed-button inset, the selected-row rail, and `--fs-shadow-pop`, which is what separates a floating layer — menu, dropdown list, modal, search box — from the page under it. 1.3 KB off `cascade.css`, budget down to 125,700 B. `computed-diff` reports the change and nothing else: 23 `box-shadow` values to `none` and one bar background from `color(srgb 1 1 1 / 0.88)` to `rgb(255, 255, 255)`, in each mode; axe-core stays clean across all 30 palette x mode x tint combinations.

- **Three more effects measured invisible and removed: the emboss, the text emboss and the pop surface's translucency.** Measured the same way as the shadows above — a variant sheet toggled on a live stand through `document.adoptedStyleSheets`, across 13 scenes (light and dark, a pattern wallpaper at full strength, the login page, an open modal, an open dropdown, a hovered submenu, a focused field, a hovered Save & Apply, and the pages that carry `.ifacebox` and `.zonebadge`), with a `base`-against-`base` control reading 0 in every one of them. `--fs-emboss` was reaching 34 elements per page and moved **no pixel at all** in any scene; `--fs-text-emboss` reached 433 and peaked at 181 pixels of 4.1 million (0.004%); `--fs-glass` — the pop surface at 96% of the panel — peaked at 173 (0.004%) and is now the flat panel. Confirmed after the fact rather than only before: the one page with no live counters (Firewall) is byte-for-byte unchanged, and on the pages that do carry them the whole difference sits in the uptime and traffic digits. What stays, because the same sweep showed it: `--fs-shadow-pop` (14,131 px on an open dropdown — it is what separates a floating layer from the page), `--fs-scrim` (88,042 px under a modal), `--fs-hover-lift` (2,004 px), the focus rings (653 px, and an accessibility contract besides), the alert tints and the status fills. 0.4 KB off `cascade.css`, budget to 125,300 B.

- **A key/value pair reflows once its container gets tight.** The first column held `width: 40%; white-space: nowrap` at every width: at 390×844 that is a 130px label against a 194px value, Firmware Version wrapping to 5 lines, Kernel Version and Architecture to 2, with half the label column standing empty. Under `@container fs-content (max-width: 560px)` the label now sits above the value as the same eyebrow the theme already sets section headings in. The threshold sits on the container, not the viewport, because in the sidebar layout the column runs narrow at a wide viewport. This is a width win, not a height one: on the gallery specimen (a 340px `.cbi-map`) the card grew 44.9% taller (202.6 → 293.5px), but the value column grew 1.67× wider (183.6 → 306px), and a long value moved from two lines to one.

### Fixed

- **Three cuts that move no computed value, and one prefix kept on purpose.** Five palettes declared `--fs-accent-soft` at the same 10% the default already carries — removed, while the dark blocks at 14% and 15% genuinely differ and stayed; 44 six-digit hex colours were three-digit; and `-webkit-appearance` went, its unprefixed form shipping at Chrome 84 / Firefox 80 / Safari 15.4, all at or below the theme's floor. 401 B off the sheet, with `computed-diff` at 0 by construction. The `-webkit-mask-*` prefixes were checked in the same pass and KEPT: unprefixed masking ships only from Chrome 120 against a floor of 108, so dropping them would have taken the wallpaper pattern and the masked icons away from every Chrome below that — `docs/css.md` now carries a table of which prefix is alive for which version, with the date it was checked, because this is the kind of thing that gets removed from memory.

- **Two byte cuts that were also drift cuts.** Four components restated the focus ring instead of joining the text-input group's selector list — a pseudo-element, the legacy `.cbi-select` shell and two `:focus-within` containers — so nothing stopped someone changing the ring on `select` and leaving the checkbox behind; they now share one body for the plain state and one for the invalid state, 432 B off the sheet. The `:has()` compound in that list is wrapped in `:is()`: unwrapped, a `:has()` compound sharing a selector list with plain ones fails the WHOLE rule below the browser floor (`docs/css.md`), rather than losing just that selector. And string literals repeated inside one module became a module-level `const`, 320 B off the shipped JS. That second one is worth doing here and almost nowhere else: uhttpd serves these files with no compression, so identity bytes are wire bytes, and terser has no pass that folds duplicate literals — while the biggest repeats in the tree, the `require …` loader pragmas, are code and were left alone. Both budgets follow the numbers down. Two of those hoists had to come back: `tools/axes.mjs` reads the attribute names out of `stampDark()`'s source and `tools/page-modules.mjs` reads the `data-page` value out of `fs-overview.js`, so a hoisted literal is invisible to them and both gates reported a drift that did not exist — the literals are spelled out again with a line saying why, and `docs/development.md` gains the trap alongside two more from the same audits.

- **`docs/releasing.md` step 7 no longer describes a feed pipeline that finishes on its own.** Cutting 0.14.10 showed it does not: the update bot's pull request is authored by `app/github-actions`, so the repository's `fork-pr-contributor-approval` policy holds its `pull_request` check in `action_required` and the automerge waits on a run nobody approved; and once merged, `Publish` never starts, because it triggers on a push to `main` and a push made with `GITHUB_TOKEN` does not trigger workflows. The step now says to approve the held run and dispatch `publish.yml` by hand, and to confirm the result by reading the served index rather than the workflow log. Both halves are filed as owfeed-packages#53.

- **The select's chevron costs one declaration instead of ten.** It was an inline SVG data-URI, and a URI cannot read `var()` — the stroke colour had to be written into the string, so the whole declaration was repeated once per palette and once per mode: ten copies of one glyph, 2,166 B of the shipped sheet, and ten chances to recolour a palette and forget its chevron. Two gradient bands draw the same V and take their colour from the palette's own `--fs-dim` at paint time, so a new colourway gets a correct chevron for nothing. The round line cap is gone; at 12px it is not visible, which was checked side by side before the swap. The cascade budget follows the number down to 127,600 rather than banking the room.

- **Two gates that could not see what they were guarding.** `npm run smoke` evaluated `fs-appearance.js` but never rendered the page it builds, so a call to `axes.currentContentWidth()` against a module that exported no such name threw during render and took the whole Footstrap section out of System with every gate green; and `docs/gallery.html` carried no chrome bar, so `computed-diff` answered "0 differences" for a change that repainted the bar's buttons and poll pill — including a rule written against `.label`, which the indicator does not carry (`ui.js` emits a bare `<span data-indicator=…>`), and which therefore matched nothing at all. `tools/lib/export-contract.mjs` now holds every `axes.*` / `prefs.*` name the Appearance page calls against what its module actually exports, before the browser starts; the gallery gained the bar in the shape the templates emit. Both were proved by re-breaking what they missed: removing the export fails `smoke` and names the two functions, and pointing the pill back at `--fs-panel2` turns `computed-diff` from 0 to 4.

- **`install-check` stopped calling a correctly installed router "behind".** The gate reads "the version the feed serves" as the highest candidate `apk list` answers with, and since the theme was accepted into the official openwrt/luci feed there are two builds of one name: ours, and one luci.mk stamps from git's commit date (`26.246.70755~4fd72fd`). That stamp only grows with the calendar, so the highest candidate is always the foreign one and the gate failed on owrt2512 and owrtsnap while owrt2410 — whose 24.10 feed carries no theme — passed. The candidate list is now filtered by the same rule `install.sh` pins with, so the two cannot drift apart. The explanation sits outside the `docker exec … sh -c '…'` payload, because a `#` line inside those quotes is shipped to the container as code.

- **`apk add --upgrade` now pins the theme and its catalogues below `26`, so `install.sh` no longer moves a router onto the official openwrt/luci feed's build of this theme.** apk resolves a bare name to the highest version across every configured repository, and `luci.mk` stamps a LuCI-carried package from git's commit date instead of this project's own numbering — measured on owrt2512 (OpenWrt 25.12.4, apk-tools 3.0.5): `luci-theme-footstrap-26.246.70755~4fd72fd` from `feeds/luci/…` outranks owfeed's own `0.14.10-r1`, so the installer's plain `apk add --upgrade "$PKG"` installed the official build instead — reported as "Upgraded … -> 26.246.70755~4fd72fd", a move to a different publisher's code that predates this release (no rpcd-reload fix, no checkbox-tooltip fix), not an upgrade. `<26` is a ceiling, not a pin, picked because the LuCI stamp only grows with the calendar — `apk version -t` puts `26.246.70755~4fd72fd` and `27.1.1~abc` both `>` it, while `0.14.10-r1`, `1.0.0-r1` and `25.99.99-r1` all compare `<` — so it excludes every LuCI-stamped build for good and leaves this project's own numbering majors 1 through 25 to grow into.
  - `luci-i18n-footstrap-<lang>` gets the same constraint for the same reason: both catalogues exist in both feeds at both versions.
  - `--upgrade` stays rather than becoming a plain `add`: with the constraint it also REPAIRS a router that already took the official build (measured: "Downgrading luci-theme-footstrap (26.246.70755~4fd72fd -> 0.14.10-r1)").
  - The closing message no longer calls that repair an "Upgrade" — it now reads "Moved … back onto the owfeed-packages feed's build" whenever the previous version was a LuCI-stamped one.
  - opkg is unchanged, with the reason now in a comment: it has no `world` file and no version-constraint syntax on `install`/`upgrade`, and the official 24.10 feed does not carry the theme at all today (checked on owrt2410: `opkg info luci-theme-footstrap` names only this project's own `0.14.9-r1`); if that changes, the fallback is the signed-release install path the script already has. `docs/ci.md`.

- **Two targets a finger could not catch grew to 24px.** WCAG 2.2 SC 2.5.8, measured on System → System at 390×844: the range slider (`input[type=range]`) was 258×6 — the whole control, not just the thumb — so dragging Rounding on a phone meant catching a 6px band; the version link on Appearance was 84×17. The slider's box and its paint are split apart: a transparent 24px box, with the visible 6px track drawn inside it by `::-webkit-slider-runnable-track` and `::-moz-range-track`. No visible pixel moved, and that cost the second half of the fix: a flat `height: 24px` pulled the row taller through the line box (`.cbi-value-field` +2.75px in Chromium, +2.5px in Firefox, the track sitting ~1.25px lower), so `vertical-align: middle` on `.cbi-range-slider` was added alongside the symmetric negative margin that grows the box without moving the track — after which `.cbi-value-field` matches the prior layout to 0.000px in both engines, and `.cbi-value` diverges by 0.187px in Chromium and 0.183px in Firefox, under a fifth of a CSS px. The version link got the same invisible overlay the toggle switch already carries — 88×25 with the row's text, size and colour unchanged. The toggle switch, the third target named in the same finding, was already closed: its `::before` gives it a 44×30 target.

- **An empty card with a dash instead of a heading no longer draws.** A stock Overview include with nothing to show this tick still renders a full `.cbi-section` — title "-", the poll indicator its only content — 72px tall on a live Overview, seventh on the page (a fixture proves no position: it renders first on the gallery). `fs-overview.js` marks it `.fs-ovl-empty` on the same pass that wires the disclosure headers, and `pages/20-overview.css` drops it with `display: none`.

- **The changelog contract stops denying commits in repositories that never signed it.** `precommit-gate.sh` matched any `git commit` in the session and demanded both changelog files, so a commit in `owfeed-packages` — a feed repository with no `CHANGELOG.md` at all — could not be made: a package removal there was blocked outright. The hook now resolves the repository that holds its own `.claude/` directory and compares it against `git rev-parse --show-toplevel`, standing aside silently anywhere else; the contract still binds every commit in this tree. `HOOK_ROOT` is resolved before the hook `cd`s into the tool call's working directory, or a hook invoked by a relative path — the way it is tested by hand — would resolve `$0` against the wrong directory.

### Security

- **The uploaded wallpaper pattern is no longer served as a document a browser will execute.** Reported on the OpenWrt forum (topic 251930) by KONG and confirmed here: `/etc/footstrap/pattern.svg` was symlinked into `/www`, uhttpd served it as `image/svg+xml` with no session required, and opening that URL ran whatever was inside it in the router's origin — a marker SVG set `document.title`, read `location.origin` as the router and reached `document.cookie`, before login as well. The theme's own rendering never did that (`15-wallpaper.css` paints the file through `mask-image`, or as a tiled background, and neither runs script), so the exposure was the direct URL. Upload needs the theme's ACL group, which is normally an admin who already has root — but that group can be given to a restricted account, and a compromised `luci-app-*` in an admin's session has the same reach. The symlink is gone; the file is served by a handler that sets `Content-Security-Policy: default-src 'none'; sandbox` and `X-Content-Type-Options: nosniff`, verified with the same malicious file: direct hit executes nothing, the mask still paints. The handler takes no request input at all — the path is a shell constant — and answers `Cache-Control: immutable`, since the `?v=` token already changes with every upload. `_svgObjection()` additionally refuses `<style>`, the `style` attribute and `data:`/`blob:`/`about:` references, and now says in its own comment what it is: a hint for the admin uploading, not a defence, because a `curl` POST to the same ACL path skips it.

## [0.14.10] — 2026-09-04

### Added

- **One word per state in the Defaults row — "default" is not one of them.** The three buttons are `Save to router`, `Reset to router` and `Reset to built-in`, under a `Saving` section with a `Saved look` caption. Before, "default" named both the router's stored look (`Save as default`) and the theme's built-in one (`Reset to default`), while the router's look also answered to "saved" (`Reset to saved`) — three names for two states, and the forum asked outright what the two resets differed by (topic 251930, post 92). A zero-height spacer keeps the destructive reset off the save button's elbow, since the labels now differ by one word; both resets still require a second click.

- **The Appearance page states where saving happens, at both places that question comes up.** Two lines above the controls read "Footstrap theme settings apply at once and are stored permanently in this browser" and "Save & Apply at the foot of the page belongs to the System form and does not store them"; a clause per Defaults-row button then says what `Save as default` stores on the router and which state each reset lands in. Both come from the same forum thread (topic 251930, posts 83 and 90) — the button clauses cover what a banner cannot: with all three buttons named "save"/"reset", nothing said that `Reset to saved` follows the router while `Reset to default` restores the theme's built-in look. 613 B of shipped JS, almost all of it the sentences themselves; `fs-appearance.js` is fetched only by the System page, so a cold page downloads none of it.

### Changed

- **`docs/development.md` now names three stand traps that read as theme faults.**
  - A question gated on `/proc/mtd` or the overlay mount line has no answer on a container stand and fails silently: `view/system/flash.js` reads both through `fs.trimmed()` — `L.resolveDefault(read, '')` — so a missing file degrades to an empty string and the page renders complete, one control short. Running the same page under `/luci-static/bootstrap` is the measurement that tells a stand artefact from a theme fault; the note carries a Playwright route that feeds the overlay line into the ubus reply.
  - More than about ten unthrottled ubus calls in flight exhaust the stand's uhttpd, after which every request reports HTTP status 0 — indistinguishable at a glance from the outage a probe is built to catch. The base rate tells them apart: a real rpcd window is ~10% of reloads and ≤55 ms, a self-inflicted one is nearly every sample and outlives the event; polling serially at the natural 42–85 ms settle time avoids it.
  - `owlab up` can fail to rebuild the full five-router set — the 24.10 leg's image build dies on opkg index drift (`opkg_install_pkg: Checksum or size mismatch for package bash`, then `target owrt2410: failed to solve: … exit code: 255`), and Docker cancels the ImmortalWrt and snapshot legs with it — so the running stands must not be taken down while `up` is broken this way, since there is no volume to recover them from. `owlab test --release <version> --install <artifact> --assert …` synthesises its own router and needs no rebuild; run from a scratch directory (`../tmp/owlab-test-pretag`) so its containers, named after the cwd, do not collide with the project's own.

- **The session now works as a crew: an Opus lead thread that delegates, and `developer`, `tester`, `security` and `researcher` subagents in `.claude/agents/`.** The heaviest session on record put 484 Bash results and 20 screenshots through one lead context across just 5 delegations, and that volume is what kept filling it. One writer at a time; a read-only tester on a different model than the writer, covering T0, both owlab stands and — on the maintainer's word for that task — the hardware router; at most two fix rounds, with a repeated blocking finding going to the human as a stall. `tools/bg-wait.sh` pairs with every detached run. In `.claude/settings.json`, the owlab commands moved from `ask` to `allow` and `dev-sync.sh`/`ssh` moved to `ask`; the branch guard and the comment/review fences are gone, since publishing without an explicit instruction is now a `CLAUDE.md` rule rather than a matcher. `CLAUDE.md` shrank from 206 to 168 lines by pointing at `docs/` instead of repeating it: the comment rules live in `docs/conventions.md`, the probe rig and hardware proof in `docs/development.md`, the protocol in `docs/crew.md`.

- **The crew's own tooling is fenced where the permission matcher cannot reach.** `Bash(tools/bg.sh:*)` was allow-listed, but the matcher reads only a command's first word — so `tools/bg.sh sh -c '… ssh …'`, the exact form every T2 gate uses, carried `ssh`, `dev-sync.sh` and `git push` straight past the `ask` rules guarding the hardware router and publishing.
  - `tools/bg.sh` now refuses `ssh`, `scp`, `sftp`, `rsync`, `dev-sync.sh`, `git push|commit|tag` and `gh pr|release|issue`, scanning whole words with globbing off — so `sshd`, a `-ssh`-suffixed path, or a literal `*` all read as text; all ten real T2 invocations in `docs/development.md` still pass. A pre-release pass found three ways past that scan: a backslash was folded to a separator instead of deleted, so `sh -c 's\sh -V'` scanned as two harmless words and then reassembled into a real `ssh` at execution (verified: it printed the OpenSSH banner); `ssh`/`scp`/`sftp`/`rsync` matched only the bare word, so `/usr/bin/ssh host …` and `./ssh host …` walked straight through; and the publish check matched a literal `' git push '` substring, so `sh -c '/usr/bin/git push origin main'` was never seen. The scan now deletes backslashes before folding punctuation, matches `*/ssh`-style path forms for all four names, and tracks the previous word's basename for `git`/`gh` subcommands — `sshd` and a `-ssh`-suffixed path still read as text, and it is a guardrail against laundering a command past a permission rule, not a sandbox.
  - It also writes `<run-id>.pid`, and `tools/bg-wait.sh` now stops on three conditions instead of one — the status file, that pid gone, or a 7200 s cap — since a run killed by SIGKILL or a sleeping machine never writes a status, and the old waiter hung forever, then woke an already-finished session with it.
  - `tester`, `security` and `researcher` carry `disallowedTools: Edit, Write, NotebookEdit`, making read-only a fence rather than a prompt sentence; `git stash|clean|restore|reset --hard|checkout --` and `git add -A|--all|.` moved to `ask`, since the loop owns the index between rounds and `/upstream-pr` needs all of them.
  - `permissions.additionalDirectories` now registers `../tmp`, without which the three `Read/Write/Edit(../tmp/**)` rules never applied and every card write prompted.
  - `precommit-gate.sh` now reads the `-a` flag only from the part of a command before its first quote (`git commit -m "add -a flag"` used to be compared against a dirty HEAD it did not hold) and stands aside with a warning when `jq` is missing, instead of erroring before every bash call.
  - `measure-run.mjs` now also counts `<session>/subagents/*.jsonl`: the 2026-09-03 trial reads 152k characters in the lead against 1.54M across 17 subagent transcripts — the half of the trade the lead's own number could not show.

### Fixed

- **The `fast-uri` override moved to `^3.1.6`, closing four high-severity advisories: host confusion from skipped IDN canonicalisation on scheme-relative references and from percent-encoded scheme normalisation, and SSRF from malformed IPv6 normalisation and from repeated hostname percent-decoding.** All four are fixed in 3.1.6; the lock now resolves 3.1.7. It reaches the tree only as a devDependency — `stylelint` → `table` → `ajv` → `fast-uri` — so the shipped package, which carries nothing from npm, was never exposed; `npm audit --omit=dev` reports none. Listed under Fixed rather than a `Security` section, since `[Unreleased]` carries none this release.

- **A checkbox with a tooltip no longer draws a second, dead toggle switch.** `ui.Checkbox.render()` appends a second label — `label.cbi-tooltip-container`, holding the hint icon — beside the switch label whenever `form.Flag.tooltip` is set, and the switch rules matched both: reported on Network → Firewall → Zone Settings' "IPv4 Masquerading" (luci-app-firewall's `masq`, forum topic 251930, post 118), where bootstrap draws a checkbox plus a warning glyph and footstrap drew a toggle plus a second, unresponsive grey pill. The pill/knob/hit-target rules in `theme/60-inputs.css` and the forced-colors border in `theme/95-a11y-media.css` now key on `.cbi-checkbox > label[for]`, which `render()` gives only to the switch label — the cheapest discriminator too, since the sibling-selector form of the same fix costs 100 B more of shipped CSS. The tooltip label falls back to a plain icon glyph with an 8px gap (`--fs-space-2`), 0.5px off the switch's own top edge — the gallery's new fixture measured both labels 40x22 and flush before this, one 16x21 with a real gap after. The cascade budget in `tools/size-budget.mjs` moved 128,000 → 128,512 B to fit it, its 11 B of head-room being short of every form of the fix.

- **`postinst`/`postrm` no longer call `rpcd reload`, closing a race that could permanently drop an unrelated rpcd plugin.** Measured on owrt2512: reload is a full re-exec that re-`dlopen()`s every plugin `.so`, and a file absent or mid-write at that instant is dropped for good — `mv file.so /tmp; rpcd reload` loses `file` from `ubus list`, and restoring the file alone does not bring it back, only a further reload/restart does. Losing a plugin this way is what silently drops System → Backup/Flash Firmware's "Reset to defaults" row (`view/system/flash.js` reads the `-32000 Object not found` answer as "no overlay" — forum topic 251930, posts 97/109).
  - The theme ships no rpcd plugin, only `acl.d/*.json`, which rpcd re-reads at login, not only at start (measured: no reload needed for a restored ACL to take effect on the next login).
  - Root's stock `read='*' write='*'` login makes the theme's ACL group moot for a root session regardless (measured `true` even against an invented object).
  - The one case a reload used to help — a session already logged in on a restricted rpcd login before install — is now handled by ending that session only when a fresh login would actually gain the scope: denied `uci`/`footstrap`/`write` right now, **and** its own username's rpcd login lists the theme's ACL group. Every root session, every session with the scope already, and every denied session whose login was never given the group (a second admin account, a monitoring script) is left running.
  - The same call is gone from `dev-sync.sh`'s post-copy step for the same reason, leaving only the LuCI cache removal there. `docs/package.md`.

## [0.14.9] — 2026-09-02

### Added

- **A gate that reads the placeholder ink back, because axe-core does not.** `tools/placeholder-ink.mjs` (`npm run placeholder`, in `check:slow`). Every `placeholder` attribute and every `li[placeholder]` row on `docs/gallery.html`, over all eight palette/mode combinations: the hint must have travelled at least 40% of the way from the field's own ink to its fill in light and 30% in dark (oklab lightness), and still measure 3:1 on that fill. Every combination runs a second time under `prefers-contrast: more`, where the query hands the AA ink back and the two thresholds swap. 3:1 rather than AA's 4.5 is the argument itself — the reported fault is one end, an unreadable hint the other, and a hint that clears AA has not moved far enough to stop reading as a value. `a11y` is excluded from the `li[placeholder]` row for the same decision: axe measures that row as text and skips the attribute carrying the same ink, so its rule reaches half of it. axe-core's colour-contrast rule skips `::placeholder` entirely, so nothing else could see the fault, and the ink was legal by every threshold the theme already measured. It found a second one on its first run: the dropdown's own placeholder colour had never applied.

### Changed

- **The placeholder is a fourth ink now, not the body one.** `--fs-placeholder`, mixed from `--fs-text` toward the field's fill in oklch — 55% in light, 64% in dark. `--fs-dim` and `--fs-faint` are weights of a VALUE, and at 11.12:1 and 9.42:1 against the value's own 14.84:1 on footstrap light they are three blacks; the new ink lands at 3.99-4.48:1, 43-44% of the way from the value to the field, and at 3.43-6.05:1 and 33-35% in dark, where the ink starts at 6.45:1 and the same percentage would buy a hint nobody can read. This is the one token the theme ships deliberately under AA — a hint mistaken for a value makes a reader configure the wrong thing, while a hint at 3.43:1 makes them look twice, and the AA-clearing mixes moved only 37% and 20% of the range: the same fault, quieter. 3:1 (SC 1.4.11) is the line not crossed. `prefers-contrast: more` buys the AA ink back in both modes, that reader having said which of the two they want. Static twin in `04-nocolormix.css`.

- **`gh api` is a read the session takes without asking, and the four posting paths stay denied.** It sat in `permissions.deny` next to `gh pr comment`, `gh pr review`, `gh issue comment` and the two MCP review calls, but the fence those five hold is "a review finding is answered in the DIFF, never in a comment" — `gh api` is how a CI run's log, a check's conclusion and a review's threads are read at all, and denying it turned every `gh run view` follow-up into a prompt. Moved to `permissions.allow`; the pattern is `Bash(gh api:*)`, so a POST through it is not fenced and the rule against commenting is held by CLAUDE.md and `/upstream-pr` rather than by the matcher.

### Fixed

- **A placeholder no longer reads as a value the reader typed.** LuCI writes an option's DEFAULT into the `placeholder` attribute (`form.Value.placeholder`: 128 for the log buffer, 514 for the log port) and renders an unset dropdown as a `li[placeholder]` row; both were drawn in the body inks, so the Local and Remote Ports fields looked like they held those numbers — two readers reported it against 0.14.8 (forum topic 251930, posts 82-83). Both now take `--fs-placeholder`. The dropdown row needed more than a token: `.cbi-dropdown > ul > li[placeholder]` (0,2,2) lost to the menu row's own `color: var(--fs-text)` (0,3,2), so that rule had never applied on a form dropdown and the row rendered in the value's ink in both modes. It repeats the row rule's two selectors and wins on specificity.

## [0.14.8] — 2026-09-02

### Added

- **The floor gate switches a tab, because that is the fault it could not see.** `tools/floor-contract.mjs` asked two questions — is the floor the right height, and does it ever come off — and both are answered on a page that is only loaded. The third fault ships as the same blank page and needs a gesture: `ui.tabs` writes `data-tab-active` and moves no node, so nothing woke the sweep that takes the floor off, and the pane the reader left held its `min-height` — 2432px above System → Startup's textarea, for the life of a page that never polls (#75, forum posts 68 and 73). The gate now clicks the real tab strip and reads the panes the reader cannot see; a stale floor on one of them is a finding that names the pane, the two document heights and how far down the opened tab starts. `docs/releasing.md` carries the row.

- **A gate for the one fitter whose element sits above the reader.** `tools/fit-quiet.mjs` (`npm run quiet`, in `live`). `fitChrome()` strips the bar's layout classes to ask whether the menu fits a row, and for the widths where it does the bar answers a row shorter than it stands — 98px against 65px at 767px, 123px against 115px at 480px on owrt2512 — which is the height the rest of the page is laid out against for the length of the pass. The symptom does not reproduce headless: the pass is one synchronous task, no frame is painted inside it, and both engines restore the offset once the bar is back (measured at half the page and at its bottom, 390/480/767px, 0px lost either way). So the gate watches the cause — it hands the bar a `classList` of its own and reads the height back at the instant the classes come off, since a live `DOMTokenList` carries no pointer to its element and no observer runs inside that task.

### Changed

- **The anchoring is 0.14.3's again.** The floor is cleared and the box re-measured with `offsetHeight` on every pass, and one reference taken before the tick is put back after it. What 0.14.4-0.14.6 grew on top of that goes: the content reader (`naturalHeight()`) and the three mechanisms that repaired what it got wrong on a hidden pane, on a box ending in text and on a container that empties for good; the second correction around the deferred pass (`settleDrift()`); and the shared writer that re-read where the element had landed (`putBack()`). Each was measured and each worked — the numbers are kept in `docs/anchoring.md` — but together they made the floor's value depend on four decisions taken in the same pass, and those are the releases the reports are about. The clear costs a forced layout per box per pass and answers 0 for anything the page is not showing, which is what all four repairs were reconstructing. 1,097 B of shipped JS with them.

- **A leftover floor is judged against what the empty box stands at.** `tools/floor-contract.mjs` reported any `min-height` still on an emptied box, and a box with no children still has its padding: /admin/network/network measures 34px with the floor and 34px without it, which holds nothing up. The gate now clears the floor, re-measures and reports the difference, so the finding is the blank page and not the box.

### Fixed

- **The top bar stops moving the page while it measures itself.** Rule 1 says take the class off and ask the engine, and the bar is the one fitter whose element is ABOVE the reader on every page: with `fs-bar-stack` off it is a row shorter, and every pixel of that is page that moves under them. Chromium and Firefox put the reader back afterwards; Safari implements no scroll anchoring on any platform, so an iPhone had the Overview creeping upward once per poll tick and never coming back — bisected on the device itself, where switching the chrome's fit off stopped it and switching the tables' re-measure off did not. `fitChrome()` now writes `min-height` at the settled height before it strips the classes and takes it off after: the measurement is unchanged, and the box the page is laid out against does not move. Held by `npm run quiet`, which reports 0px of dip with the pin and 8px and 33px without it.

- **A floor on a box the sweep can no longer see.** A floor climbs off a table box to the first box that is not one, and that box need not be in the sweep's own selector — so emptying the table under it took the whole section out of the sweep and the floor stayed for the life of the page: 927px on /admin/network/network, 13 s after the section emptied. Every floor now carries `data-fs-floor` and the sweep looks for its own mark as well as for the selector; matching on inline `min-height` instead would sweep off the ones an app wrote for itself.

- **The bar re-fits the moment an indicator arrives.** The indicator cluster is in the chrome, which the fit engine does not watch — `#view` and the dialog are its roots — so flexbox answered first and the whole page sat 91px lower for 708 ms until something else woke the pass (WebKit at 390px, in the narrow bar). The observer that already watches `#indicators` for the rail's badge now calls the fit in the same pre-paint callback, on a `childList` record only: the poll pill rewrites its label every tick, and a fit per tick is a cost the theme refuses.

## [0.14.7] — 2026-09-02

### Added

- **A gate that reads the poll floor's height back, and empties a box to watch the floor come off.** `tools/floor-contract.mjs` (`npm run floor`, in `live` and in CI's motion slice). Two questions no other gate asks, because both faults ship as the same symptom — blank page — and neither is visible in a file or on a page that is only loaded: every `data-fs-floor` box is stripped, re-measured with `offsetHeight` (what the pre-0.14.4 shape wrote) and the two must agree within 4px; then the tallest floor on the page is emptied and must be given back. A box the poll refilled or replaced in the meantime is not judged — the Overview rewrites whole sections, and a detached node keeps whatever inline style it died with. 33 floors on owrt2512, worst 2px.

### Changed

- **A column heading keeps the case the app wrote it in.** `.th` carried `text-transform: uppercase`, so LuCI's own `IPv4 address` printed as `IPV4 ADDRESS` — which reads as a typo in a heading rather than as a style, and was reported as one (issue #39). The heading is still a heading: the smaller size, the weight, the tracking and the faint ink all stay; only the transform is gone, in the four rules that carried it — `.cbi-section .table .th` and the title row in `theme/30-tables.css`, the card label mirrored into `theme/65-dropdown.css`, and a table inside an alert in `theme/35-alerts.css`. It also un-breaks a class of selector: LuCI fills `data-title` from the heading's `innerText`, which is RENDERED text, so the theme's own uppercase was rewriting the string the theme's own CSS matched on — `[data-title="Description"]` on the package manager matched zero elements on every router, in every language. The chrome's eyebrows are unchanged: a menu section label, a KPI caption and the search palette's group headings are the theme's own words, not an app's.

### Removed

- **The navigation cross-fade is gone, and a client navigation on WebKit is up to 3.5 s shorter for it.** `swapIn()` wrapped the router's commit in `document.startViewTransition()` in 0.14.4, on the reasoning that the commit is one synchronous DOM move and the API would therefore be animating a frame rather than a render. That holds for the update callback and not for the CAPTURE the engine takes before entering it, which a page cannot bound: measured at 390px, Overview → System on WebKit spent 2,143 ms in a single main-thread task with the transition and 213 ms without, and the swap landed at 3,728 ms against 206. Until it lands the reader is looking at the page they navigated away from, under the new URL — which is what "the section is not where I expect it, F5 fixes it" looks like from outside (issue #42; F5 is a full load and starts no transition). A 150 ms deadline was tried and does not hold, because `skipTransition()` has to be called from a timer and the capture is holding the thread that timer needs: it fired at 1,944 ms, after the callback it existed to pre-empt. Chromium captured the same navigations in 15-40 ms and paid none of this. The effect can come back when the capture can be measured before it is spent — `docs/spa-router.md`.

### Fixed

- **A tab the reader opens starts where the page starts.** The poll floor writes `min-height`, which beats the `height: 0` an inactive tab pane is collapsed with, so the pane the reader leaves keeps the height it had while open. 0.14.6 takes that floor off the moment the sweep sees the pane hidden — but a tab switch mutates no node (`ui.tabs` writes `data-tab-active` on the panes), so nothing woke the sweep: on a page that polls the blank stood for one `pollinterval`, the "it puts itself right after a few seconds" of the reports, and on a page that does not poll for the life of the page. Measured on 25.12 at 1440px: System → Startup held 2432px of floor on `Initscripts` with the document at 3304px and the "Local Startup" textarea 2716px down, which is what a missing textarea looks like (#75, and the same report against 0.14.4 on the forum); Network → Interfaces held 1299px until the next tick. A third MutationObserver, filtered to `data-tab-active`, runs the same sweep at the switch: 900px and 1348px, with no floor left standing.

- **A table the app scrolls itself is left as a table.** The fit pass cards a data table when it needs more width than it has been given, and inside a box the app scrolls that question has already been answered by somebody else: within a 598px box a wide table overflows by definition, so the remedy ended in a card stack however much room the page had around it. `luci-app-filemanager` parks its listing in `#file-list-container.resizeable` (`resize: both; overflow: auto`, no width of its own), and the listing came out as cards on a 1280px screen with 1224px of column beside it. `fit.inScroller()` walks from the table to the content root and answers whether any ancestor scrolls horizontally; the question is asked BEFORE the slot's remembered answer is applied, so a table carded by an older build is un-carded rather than carded again. The walk stops at `#view` and `#modal_overlay`, because the dialog's scroller is the theme's own and the scroll fallback a foreign table gets is on the table itself. Swept over all 95 menu pages of a stand at 390px: one table matches, the file manager's, so nothing that cards today stops carding. Carded on the 0.14.3 package too — a case the rule never covered rather than a regression.

- **A container that empties for good stops holding the page open.** The floor is meant to survive the pass that empties a container and come off once it refills; a container that never refills kept it for the life of the page — 1299px of `min-height` on Network → Interfaces, the document standing at 1720px around no content at all. Two things had to change and each was measured to be necessary alone. A box qualifies for a floor through its CHILDREN, so emptying it takes it out of the sweep's selector and the sweep can no longer see the floor it wrote: every floor is marked `data-fs-floor` now and found again by the mark. And the second look has to be SCHEDULED — every other pass is driven by the MutationObserver on `#view`, and a page that has stopped changing produces no further mutation, so "clear it if it is still empty next pass" never got a next pass. The wait is one poll interval (`L.env.pollinterval`, 5 s by default), because that is how long a container that is genuinely refilling may take. Introduced in 0.14.4 by `dc69b80`, which moved the floor from the element a tick replaces to a container that outlives it; 0.14.6 fixed the collapsed-tab-pane half of the same fault and not this one. Measured: document 1720px → 900px on Interfaces, 1624px → 900px on DHCP.

- **The floor is the height the box actually needs.** It was measured to the bottom of the last ELEMENT in the container, and a box whose content ends in text ends below its last element: `.cbi-section-descr` on /admin/network/dhcp measured 115px against the 156px it stands at, so the document was free to shrink 41px under the reader during the very tick the floor exists for. The tail after the last element is measured with a Range now. A Range over the whole box is not what ships and the comment says so: it takes in whatever is out of the flow and writes a floor 98px TALLER than the box on the Overview, which is the same blank page seen from the other side. Against `offsetHeight` — what the pre-0.14.4 shape wrote — the worst disagreement is now 2px across 36 floors on owrt2512, 23 on owrt2410 and 36 on owrtsnap.

## [0.14.6] — 2026-09-01

### Changed

- **The live baseline carries banip's log page, and the runbook says how to run the wide gates.** `/admin/services/banip/processing_log` reports three findings on owrt2410 — 33px of sideways document scroll at 320, and the chrome's geometry against its real box off by 936px at 320 and -176px at 768. They belong to the app's own log markup and to how long that log has grown on a stand that has been up for days, not to the theme: the same three, to the pixel, on the shipped 0.14.5 build and on v0.14.3 (`c3f71d7`), one build per version on the same stand. The signature carries no numbers, so signing it is safe. `docs/releasing.md` also stops asking for a command that cannot work: `npm run live -- --all --pages-all` joins six `npm run` calls with `&&`, and npm appends the arguments after the last of them, so the flags reached `anchor` alone while every gate before it ran its default set — each is called by hand now, and the release's own wide run is what found it.

### Fixed

- **A router that serves both http and https stops greeting a logged-in reader with the login form.** The login page hops from http to https when the router answers on a TLS port, so that the password does not go over the clear connection — and that hop is CROSS-SITE: schemeful same-site puts the two schemes in different sites, so the browser withholds LuCI's `SameSite=strict` session cookie on exactly that navigation. A reader already logged in over https therefore landed back on the login form with a 403 behind it, plus luci-base's own `RPCError -32002` in the console from the view that renders there. Measured on a stand serving both schemes: that URL answers 403 to the hop and 200 both to `curl` carrying the cookie and to the next navigation the browser makes. The hop now leaves a `#fs-https` fragment behind, and the landing page spends one same-site navigation asking again: 403 http → 403 https → 200 with the view and no console error. A reader with genuinely no session sees the login form once and stays on it — three documents, no loop — at the cost of one extra request. Stock LuCI never shows this because the same script upstream is dead code: `luci-base/ucode/template/sysauth.ut` splits `https_port` where it means `https_ports`, so its port list is empty and it never hops at all.

- **A tab pane stops holding the page open after the reader leaves it.** The poll floor writes `min-height`, and `min-height` beats the `height: 0` an inactive pane is collapsed with — so a pane that carried a floor while it was open kept that height once it closed, and the tab the reader switched to started that far down an otherwise empty page: 1265px of it on Network → Interfaces at 25.12 and 1114px at 24.10, the document standing at 2308px against 1043 (issue #41). 0.14.5 stopped the floor being WRITTEN on a collapsed pane, which is a different case and not this one: a pane whose floor is already standing measures a height of its own, so the check could never see it. The floor is now given back wherever the resolved `visibility` is `hidden` — it inherits, so one check covers every box inside a collapsed pane — and re-measured on the tick after the pane comes back. This is what the clear-and-remeasure shape did for free until 0.14.4 replaced it (`dc69b80`), by clearing every floor on every tick. Measured on the stand, one build per version, document height after switching tabs: 1043px on 0.14.3, 3201px on 0.14.4, 2308px on 0.14.5, 1043px here. `live-audit` fails on a `dead-floor` now — an inline `min-height` on a box whose resolved `visibility` is `hidden` — which is what both shipped versions would have tripped on a plain page load, no tab switching needed: 25 of them on owrt2512 @1440 against the 0.14.5 build, none with this one.

## [0.14.5] — 2026-08-31

### Added

- **One page holds every mechanism that keeps the reader's place, and what each is worth.** `docs/anchoring.md` — the `ENGINE_ANCHORS` detection that decides which half runs, the floor that stops `dom.content()` shortening the document, the reference and its memo, the three corrections and the single write they share, and the guards that refuse to correct a page in motion. Each entry carries the measurement the sweep reports when that mechanism is disabled on its own: 568px and 610px without the floor, the full 120px without either correction, 185-520px of mid-flick jump without the guards on a moving page, -52px on five passes out of five without `putBack()` re-reading where the element landed. Two of the nine the sweep cannot reach at all, which the page says out loud — they are held by the measurement in their own comment, so CI does not catch a change there. A third, `settleDrift()`, is measurable only on `imm2410 @390 top large` and only across repeats (-60px on 2 passes of 7, against 0 of 6 with it), which is an argument against narrowing the sweep to the three core stands. Written because the machinery had grown to nine parts described in nine comments, and the question "is this one still earning its place" had no cheap answer.

### Fixed

- **A router that upgrades itself keeps its translation.** The catalogues became their own packages in 0.14.4, and `depends` points from a catalogue to the theme — so upgrading the THEME pulled in nothing, and a Russian router taking 0.14.4 through the feed lost every `.lmo` with the old package and went back to English with nothing saying why (issue #41). On 25.12+ the catalogue installs itself: `install-if: luci-theme-footstrap={version} luci-i18n-base-<lang>` — apk's own conditional, which fires once the theme is at that version and the router already carries that language's LuCI base, and re-fires on every theme upgrade because the pin moves. opkg has no conditional form of this (`Recommends:` is executed but unconditional, and a postinst cannot call opkg, which holds an exclusive lock), so 24.10 stays with `install.sh` — which now covers install, re-run and upgrade alike, taking the catalogue from the signed release when the feed has not got it yet. Measured end to end on both package managers: bare router, second run, upgrade from 0.14.3, and the feed upgrade that started this.

- **The Appearance tab names the translation package when the router has not got it.** One line under the version, on a non-English router whose theme strings come back untranslated — `_('Layout', 'footstrap')` is the test, a string every catalogue carries. It costs no request and no ubus call: a package manager cannot read `uci luci.main.lang`, and this is the one place that knows both facts at once.

- **A hidden tab pane stops holding the page open.** The poll floor writes `min-height` from what a container's content measures, and `visibility: hidden` — how an inactive tab pane is collapsed — leaves that content in the layout with rects of its own. So the floor asked a pane the reader cannot see how tall it would be, got its full height and pinned the collapse open: on Network → Interfaces the hidden `device` pane held 893px, and every tab but the first showed its content that far down the page (issue #41, reported against a third-party app and reproduced on the stock page). Introduced in 0.14.4 by the switch from clear-and-remeasure to measuring the content, which is the shape that cannot see a collapse; a box with no height of its own is now refused, which also answers correctly for a container a tick has just emptied. Bisected on the stand: 0px through `6e57a5d`, 893px from `dc69b80` on.

- **The anchor sweep stops firing a real poll tick into its own next measurement.** `Poll.start()` in luci-base sets the interval and then calls `step()` synchronously, so the HOLD case handing the poll back on its way out dropped a live tick into the start of the SWAP case — which then measured the content column's floor while that tick rewrote the sections under it. CI reported `the content column's floor is not holding the document up`, 120px, on webkit/owrt2410 @390 top compact; the same cell is green at v0.14.2, green on every build without that change and green again when it was reverted, on a theme all three share. HOLD and SWAP now leave the poll stopped and QUIET — the one case that wants ticks landing mid-flick — is what starts it, before it parks and a tick's worth of time before it flicks: the same synchronous `step()` otherwise lands inside the flick QUIET is timing, which CI reported as `the offset moved on its own mid-flick (worst 145.5px)` on firefox/owrt2410 @390 top compact. 367 runs across owrt2512, owrt2410 and owrtsnap on firefox and webkit, no findings.

- **The reader stays put through a correction the page could not finish.** `putBack()` — the one write either anchoring correction makes — updated `_restAt` and left `_rest` alone, on the reasoning that the element is back at the top it was remembered at. It is not when the write was clamped short, and the memo then names a position nothing can reach: measured on webkit/Overview at 390 wide in the top layout, `_rest` claiming 93.02 for an element standing at 105, with the next tick carrying the reader 12px off (52px at the density beside it). Where the element actually landed is re-read after the write, for the reference and for its section fallback; `_rest.at` is left alone, being read only on the path where the engine does no anchoring — measured, the sweep is green on all 18 cells of the failing axis without it. It surfaced now because WebKit 26 implements scroll anchoring — verified behaviourally, not by `CSS.supports`: it compensates 300px of growth and holds the element still — so `ENGINE_ANCHORS` is true there and the theme corrects from a memo kept across ticks instead of a reference taken fresh on every mutation.

- **The anchor sweep says what it found while it is still running, and can be pointed at one cell.** Findings print as `FINDING …` the moment they are made rather than in a summary tens of minutes later, `--bail` stops the run at the first one, and `--width` / `--layout` narrow the 144-cell matrix to the cell a finding names — a minute against a full sweep, which is what five fix attempts against the WebKit fault above each used to cost. CI passes none of the three: how wide a fault is is half of what the sweep says.

- **The installer takes a translation from the signed release when the feed has not got it yet.** `luci-i18n-footstrap-ru` and `-es` are new packages in 0.14.4, and a release reaches owfeed-packages through a pull request against that repository — so for as long as that took, every Russian router running the installer was told `No luci-i18n-footstrap-ru in the feed` while the signed asset for it sat in the release. `install_language()` now falls back to `install_from_release()`, the same verified chain (TLS, `usign -V` against the pinned release key over `manifest.txt`, then the manifest's own sha256) the theme itself takes on a router the feed cannot serve. The fallback is pinned to the tag the INSTALLED theme came from, not to `latest`: the feed trails the release by up to a day, and a catalogue knows only the strings of its own version, so a 0.14.4 catalogue over a 0.14.3 theme renders the difference in English with nothing reporting it. `install_from_release()` takes that base as its second argument rather than assigning the global, which `feed_lag_note()` reads afterwards.

- **The palette's recents list remembers a section, not only the page it sits on.** Taking "Footstrap" from the search palette left `System` in the recently-visited list and the section itself nowhere: `fs-recent` stored a menu path and resolved it against the menu index alone, while a section has no dispatcher node and therefore no path that is only its own. An entry is a KEY now — a page's key is still its path, and a row from a companion source carries its own, `admin/system/system#Footstrap` being the page plus the section's heading — resolved against the whole pool, sources included, so every row the palette can offer is a row it can recall. `menu-footstrap-common` exports `remember()` for a source that has to record its own row, keeping the 8-entry cap and the de-duplication in one implementation; `warmRecent()` prefetches the page half of a key, and warms a page carrying two remembered sections once.

- **The anchor gate's hold probe stops measuring the page by an element a poll tick has deleted.** `HOLD` ran with the router's poll live, on the reasoning that a probe which only INSERTS survives a tick landing beside it — and the pad does. The reference does not: a tick calls `dom.content()` on the section the reader happens to be parked over, so the element the probe measured the page by is gone before the second read. Measured on the tag build, `the reader's element was replaced mid-measurement` on webkit/Overview at 1440 wide, on owrt2512 and owrt2410 both, and on no other engine — WebKit is slow enough here to lose that race repeatably. The growth `HOLD` reports is synthetic either way, so a real tick underneath it added nothing but the chance of measuring nothing. `SWAP` already held the poll for a different reason (it performs a tick by hand); `QUIET` still runs with it live, which its own note now says.

## [0.14.4] — 2026-08-30

### Added


- **A navigation now cross-fades instead of cutting.** The router's commit — `commitStage()`, one synchronous DOM move — is wrapped in `document.startViewTransition()`, so the browser animates a FRAME and not a render: wrapping the navigation itself would freeze the page for the whole chain (136-196 ms median, up to the 15 s render timeout) which is what the API's rendering suppression does while the update callback is pending. 140 ms against the UA's 250 ms, because the warm navigation this sits on measures 136-142 ms and a transition longer than the work it covers reads as lag. No `view-transition-name` is declared anywhere and that is the design: the staged render keeps a SECOND `#view` in the document, two elements under one name abort the transition, and a named element taller than the snapshot containing block is clipped in its own snapshot — which every long status page is. The root snapshot is viewport-sized and bar, rail and sidebar are identical in both halves, so what visibly cross-fades is the content column. `::view-transition` gets `pointer-events: none`, or the pseudo covering the viewport would eat every click for the length of the animation, and the scroll restore moved inside the callback, or a scroll landing after the snapshot slides the live page under a still image. Reduced motion starts no transition at all rather than zeroing its duration — the `*` rule in `95-a11y-media.css` cannot reach a pseudo tree, and skipping also saves the snapshot. Same-document view transitions are Baseline as of 2025-10-14 (Chrome 111, Safari 18, Firefox 144); below that the API is absent, the CSS parses to nothing and the swap stays instant.

- **An optional package can add rows to the search palette and modules to the chrome, and the theme names none of them.** Three seams, 646 B of flash and 219 B of it on every page. `header.ut` reads `footstrap.settings.plugin`, whitelists each entry to the shape of a LuCI module name and prints `window.__fsPlugins`; the chrome requires each name at the end of its init, after the router and the page modules, so a plugin that throws costs only itself. `fs-search` builds its result pool from its own menu index PLUS the functions on `window.__fsSearchSources` and ranks everything through one `search()` — a GLOBAL rather than an export, because the palette is fetched on the first gesture and most sessions never make one, so a package that had to `require` it to register would pull 4.5 KB onto every page for a list nobody opened. A row from such a source carries an `onTake()` the palette calls when it is chosen: a section's href can only reach the page it lives on, so the source is what opens the tab and scrolls to it. `fs-menutree` exports raw node presence beside its alias-resolving lookup, which is what lets a plugin gate an action on the menu node carrying the ACL group that action needs — an alias resolves elsewhere and would answer for a permission the session may not hold. The first consumer is `luci-app-footstrap-palette` (section search and a `:` command line, 12,970 B), and none of it is in the theme.

### Changed


- **The Overview's cards stop shouting and start ranking what is on them.** Four measurements were the wrong way round. A key/value row drew its NAME at weight 600 in `--fs-text` and the figure beside it at 11px in `--fs-dim` — heavier and brighter than the number it introduces, which on a four-meter Memory card is four bold lines competing with the four values they label; the name is now `--fs-dim` at normal weight and the figure takes the body size and ink. `theme/30-tables.css` ruled every key/value row at 1px, so System carried nine dividers down a card whose two columns are a name and its value: gone, keyed on the SHAPE of the table (no header row) rather than on the three cards the old grid named, so a third-party include of the same shape gets it too — while a DATA table keeps its rules, the row there being one record among many. `.ifacebox-head.active` filled a full-bleed bar with `--fs-accent` across the card, three at once on this page (IPv4 Upstream, radio0, radio1), each louder than the data under it: the state it encodes is "this interface is up", so it is said in `--fs-good` on the same `--fs-panel2` every other head carries — measured at 4.59:1 at its worst (footstrap/dark) across all four palettes in both modes, AA throughout. And `L.itemlist` wraps every caption in `<strong>`, leaving Protocol/Address/Gateway the boldest text on the card: same inversion, same answer. Data tables lost one step of row padding, which is 88px off the DHCP card and 32px off Wireless. Scoped to the Overview: the same interface box on Network → Interfaces sits among many, where the fill is doing real work telling them apart.

- **Two ways the stands lie about the theme are written down.** `docs/playground.html` draws Port status as STOCK, and it is the build's doing: the reskin is scoped to `.ifacebox:has(img[src*="/port_"])` and `devkit-build.mjs` inlines every asset as a `data:` URI, so the icon's `src` no longer contains `/port_` and not one of those rules matches. Reading that as a regression is the trap; `document.querySelectorAll('#view .ifacebox:has(img[src*="/port_"])').length` is 0 there and one per port on a router. And `RPC call to uci/get failed: Access denied` on arrival is LuCI's, not the theme's — it is thrown once, before the login form is submitted, and appears identically on a stand carrying no local change; split the error capture at the login to tell. Both are in `docs/development.md`, under "The stand's own traps".


- **The maintainer is `Ivan Kvashonkin <vizzlef@gmail.com>` everywhere.** The Makefile's `LUCI_MAINTAINER` and both `owfeed.yml` entries — the feed's own maintainer and the theme package's — carried a handle and an address the maintainer does not read, so every built package and every feed index did too. `SECURITY.md` already named the right address; the package metadata agrees with it now, and the two language packages were written with it from the start.

- **The translations ship as their own packages again, and the theme is 4,821 B smaller for it.** The catalogues rode inside `luci-theme-footstrap` since v0.12.x, so every router carried Russian and Spanish — 10,992 B of flash — including the majority reading neither. They are `luci-i18n-footstrap-ru` and `luci-i18n-footstrap-es` now, the names and paths luci.mk emits, which also puts them back on `footstrap.<lang>.lmo` and lets a router that still owns that file from the old language package upgrade into it rather than collide with it. `tools/stage.sh` builds a staging tree per language, including the `uci-defaults` line that registers the language in LuCI's own menu; `owfeed.yml` declares one package each; `npm run i18n-packages` fails the build when `po/`, that script and that list disagree, and `tools/check-packages.sh` asserts the built set. Measured on both stands: the theme upgrade takes the old `footstrap-theme.*.lmo` away, installing `luci-i18n-footstrap-ru` puts `footstrap.ru.lmo` down, `luci.languages.ru` appears and the chrome renders in Russian on 25.12/apk and 24.10/opkg alike.

  Half of what made them bundled had already expired — the fielded self-update script that mis-picked a multi-asset release with `head -1` (issue #6) is retired, and `install.sh` reads the signed manifest and matches the package name exactly. The other half, that two packages drift, is the trade every `luci-app-*` in the tree makes, and `update-po.sh --check` already fails a build whose catalogues are behind the source. `install.sh` now reads `luci.main.lang` after installing the theme and fetches the matching catalogue best-effort, so the split does not silently un-translate a router on the upgrade that introduces it.

- **The app icon is 192 square, not 512, and the package is 2,617 B smaller for it.** A PNG is the one file here gzip cannot touch — 3,960 B of the icon's 4,098 survived compression, 5.4% of the whole `.apk` for one raster — and the mark is a flat two-tone glyph, so the pixels above 192 carried no detail. 192 is the size Chrome requires before it offers the install prompt at all, and iOS scales whatever `apple-touch-icon` names down to its own 180. Quantised and repacked the way the package ships it: 4,098 B becomes 1,481 B. The only place the difference is visible is Android's PWA splash screen, which draws the icon larger than any of its other uses.

- **The attribution override in `.claude/settings.json` is a string rather than `false`.** Both `attribution.commit` and `attribution.pr` exist to keep an agent's trailers out of a commit message and a pull request body; the value is now the string form. `.githooks/commit-msg` strips those trailers whatever the client does, so this is the client-side half of a rule the hook already holds on its own.

- **The browser floor is written down and derived from the sheet.** Nothing stated which browsers the theme runs on while the stylesheet quietly moved the bar twice. `npm run css-floor` walks the built `cascade.css`, classifies every at-rule, pseudo, value function, unit and property as hard (the page breaks without it) or soft (the page is plainer), and computes the floor: **Chrome 108, Firefox 101, Safari 15.4**, set by `@layer`, `:is()`, `:focus-visible`, `svh`/`dvh`, `accent-color` and the logical properties. `:has()` (105/121/15.4), `color-mix()` (111/113/16.2) and `@container` (105/110/16.0) are all above it and all degrade. The numbers live once, in `docs/css.md` between two markers, and the gate fails if the doc and the sheet disagree; a CSS feature the sheet has never used fails until it is classified. The JS floor is lower and is not the constraint — `requestIdleCallback` and `CSS.supports` are feature-detected and nothing else is younger than `ResizeObserver`.

- **HTML parsed from a string is held by a lint rule instead of by review.** The theme builds its chrome with `E()` and writes into `innerHTML` in four places, all safe — three `= ''` clears and one icon concatenation — and nothing checked that a fifth would be. `fs/no-unsanitized-html` (`tools/lib/eslint-no-unsanitized.mjs`, no new dependency) accepts a sink fed by string literals, a `const` bound to one, and two named icon builders, and rejects everything else including `insertAdjacentHTML` and `document.write`. The two builders are separated by what they do with the argument: `svgIcon()` wraps markup and has its arguments checked, `iconSvg()`/`iconFor()` map a name onto a closed set and never reach the output.

- **`npm run acl` states the three rules behind most of LuCI's recent security advisories.** The ACL is unchanged and already satisfied them; the gate is what keeps it that way. No `file.exec` in a `read` grant (advanced-reboot, samba4 and dockerman are each that sentence), no interpreter as the program (`/bin/sh <script>` is `/bin/sh <anything>` to rpcd), and a whole command line rather than a bare binary — the two grants this package ships are `/bin/chmod 644 /etc/footstrap/…`, exact strings, and it reports them by count.

- **The repository states its own contract: `SECURITY.md`, `CONTRIBUTING.md`, `.editorconfig`.** A package that accepts uploads and holds an rpcd ACL had no private channel for a report; `SECURITY.md` names one, the surfaces worth looking at and what is out of scope. `CONTRIBUTING.md` is the short path into `docs/`. Beside them: the four inline pre-paint blocks in `partials/head.ut` are one element now — two in the file, the data blob and the code, which is the split the lint processor keys off and the number a CSP would need nonces for — and `probe-span.mjs`, a one-off Playwright probe that had been committed at the repository root with an absolute path to another machine, is gone. Its finding was already written into `theme/30-tables.css`.

- **`npm run check` is three tiers now, and two new gates run inside it.** The 25 checks are split by what they cost: `check:fast` needs no browser and no CSS build, `check:mid` builds the sheet, `check:slow` drives a browser. Nothing was dropped — the 23 that were there are all still there, plus `makefile-contract` and `smoke`. Two more exist beside them: `smoke` brings every module up in a real DOM in ~1.4 s, and `computed-diff` compares the worktree against HEAD over every element of the gallery in ~4 s, with a `--control` mode that runs the same sheet twice and must report zero. `tools/bg.sh` detaches a long run and logs it into `../tmp/`.

- **The rules that apply to one area now load with that area.** CLAUDE.md carried every rule for every file, so a CSS edit read the packaging rules and a Makefile edit read the JS ones. The per-area rules moved to `.claude/rules/*.md`, each declaring the paths it governs — `css.md` for `styles/**`, `js.md` for the shipped modules, `chrome.md` for the templates and `fs-*`, `package.md` for the Makefile and `root/**`, `changelog.md` for both changelogs. CLAUDE.md keeps what applies everywhere and shrank from 282 lines to 191. Nothing was dropped: every rule checked for is in one file or the other.

- **`docs/development.md` records the stand's own traps, with the check that tells each one apart.** Six of them, each of which cost a measurement that read as a regression in the theme: `owlab sync` ships a dev build rather than a package, opkg silently skips a reinstall at the same version, a forced reinstall hands the theme back to bootstrap, `owlab exec` eats short flags, `owlab test` fights the stands that are already up, and two live-audit findings belong to their apps rather than to the theme. `docs/releasing.md` gains the matching step: a release is measured on an INSTALLED package, one `owlab test` per format.

- **Two rules that were only ever remembered are enforced by git hooks now.** `.githooks/commit-msg` strips AI-attribution trailers whatever produced them, and `.githooks/pre-push` refuses a push whose `npm run check` does not exit 0 — a gate stated only in an agent's rule file is a gate the next contributor never runs. `Signed-off-by` is deliberately untouched, since openwrt/luci requires it. Enable with `git config core.hooksPath .githooks`; `--no-verify` remains the deliberate bypass. The session hooks beside them hold the changelog contract on `git commit`, refuse an edit while HEAD is the default branch, and say so out loud when a session starts where the project's rules do not load.

- **The release's slowest gate went from 52 minutes to about two and a half, and measures more than it did.** `anchors` was the whole pipeline's critical path — 52m20s and 52m38s on two runs against `live`'s 17m26s on the same three routers — because it was the only live gate still walking the stands one after another, and because one job ran both engines in series. The stands now run at once, the way `live-audit` and `spa-parity` already did: every wait in this sweep is on an EVENT (the scroll landing, `fit.restAt()` reporting a reference at this offset) with a bounded fallback, so three routers answering together cannot move an answer — unlike `scroll-jank`, whose subject IS frame pacing and which stays serial. Measured on chromium across three stands: 468s parallel against roughly 17 minutes serial, the same 132 runs and no new findings. firefox and webkit then split into one CI job each, since they share nothing but the sweep they run.

- **The anchor sweep crosses the axes that were measured to change its answer, and 12 cells a router instead of 48.** The matrix had grown by adding axes rather than by measuring them. Density: across all 72 Overview cells of a full sweep, normal, compact and large reported the same two outcomes and nothing else — `anchor on` clamped 0-1px with the reader still, `anchor off` clamped 59-60px with the reader moved 60-61px — so three densities measured one thing three times. Width and layout: of `1440 side`, `1440 top`, `390 side` and `390 top`, only the first scrolls `#maincontent` and the other three scroll the window, so four combinations covered two mechanisms. What was added instead is a page: the sweep now opens Status → Overview (section bodies a poll refills), Network → DHCP (a table whose rows it replaces, 32 and 36 leases on the stands, so the cell repeats) and Status → Processes (one table, a direct child of `#view`, where the climb out used to land on the host and give up). Two candidates were measured and refused, and the reasons are in the file: Wireless scrolls 812px at 390 wide and 0 at 1440, so every cell of it skipped, and the realtime Connections page follows the conntrack table — the same cell reported 958px of scroll in one run and 400px in the next, and the block this sweep swaps there is not the block its poll replaces, which moved the reader 252px against a 120px pad while the block itself measured the same height before and after. `--full` crosses every dropped axis anyway, and CI runs that on a push and a tag, where being wrong about a narrowing is still caught before a release.

- **The live job is three jobs and no longer the release's critical path.** With `anchors` split off it stood at 1545s, of which 1370 are gates: spa-parity 448, live-audit 427, and the remaining five 495 together. Those are the three slices (`parity`, `audit`, `motion`), each booting its own routers, so the wall clock is the longest of them rather than their sum — about 11 minutes against 26. `fail-fast` is off, because a parity failure says nothing about whether the reader stays put, and `install-check` keeps a slice's end to itself: it replaces the build under test with the published release, which may not happen on a router another gate is still measuring. Where two gates share a slice they now share the page shapes they read as well: classifying is one load and a 1200ms settle for every page of the menu, and spa-parity and live-audit each did the whole walk. `FS_SHAPES` names a directory the first one writes and the second reads — measured on owrt2512, live-audit went from 421s to 303s. It is off unless that variable is set, and CI points it inside the runner's own temp: a shape describes the page as THIS build renders it, so a cache that outlived an install would answer for a theme that is no longer there.

- **`build` no longer waits for the linter, and the guarantee moved to where it belongs.** `needs: [check, lint]` put 107 seconds in front of the job every live gate is queued behind, for an answer none of them reads — nothing the linter says changes what gets packed. `release` names `lint` in its own `needs` now, so a red linter still publishes nothing; it just stops delaying the four jobs that had no reason to wait for it.

### Fixed

- **The anchor sweep stopped emptying a section's DESCRIPTION and calling it a poll.** `.cbi-section > div` matches `.cbi-section-descr` as readily as a section body, and on DHCP at 1440px with the top bar that description is the tallest block above the reader — so the probe collapsed static text that luci-base appends once when the section renders (`form.js`) and no tick ever replaces. It reported 121px of movement on firefox and webkit across two routers, with the floor on that block standing at 158px against its 203px height. The selector excludes it now, the way it already excluded `.fs-ovl` for the same reason: a probe that performs a mutation the page never performs measures the gate, not the theme. The full sweep is green on both engines afterwards, 64 runs each.

- **A page whose content sits in a single wrapper is no longer read as an empty page.** `tools/scroll-anchor.mjs` decided there was "nothing to grow" by counting `#view`'s children and requiring two, which is a stand-in for "did this page render" that gets the answer wrong: the realtime Connections page puts everything inside one `.cbi-map`, so 3219px of content read as empty and every cell of that shape skipped without a word. It asks whether `#view` has a first element child now; whether there is enough of it to scroll is the next check's question, and that one asks in pixels.

- **The seal routes by predicate, not by a catch-all glob, and the live job fits its limit again.** Sealing the browser to the router's origin was written as a route over every URL, which hands EVERY request to a JS callback — including the hundreds the router itself serves — and each round trip through the client costs time. Measured in CI on the same three stands: 17m26s and 17m5s without the seal, 45m19s with it, which is the live job's 45-minute limit and a cancelled run. A predicate is evaluated inside Playwright, so a request to the router is never intercepted at all and only the few going elsewhere reach the handler.

- **The view transition takes both of its promises.** `swapIn()` handled `ready` and left `finished` alone, and `finished` rejects with whatever the update callback threw — so one fault in `commitStage()` would reach the console twice, the throw and an unhandled rejection behind it. Measured on a page whose callback throws: two `pageerror`s with only `ready` handled, one with both. 18 B on a cold page, and the budget was raised by exactly that.


- **The live gates no longer reach the open internet, so somebody else's fetch cannot fail a release.** A gate measures what this theme renders; anything a page pulls from a third-party host is another package's code talking to another host, and it can only add noise. `luci-app-ssclash` asks GitHub for the latest mihomo release on two of its pages, and on a CI runner — whose egress IP is shared and rate-limited — that answers 403: nine console findings across three routers, on a release that had nothing to do with any of them, none of it reproducible off the runner. `stands.mjs` now seals every gate's browser context to the router's own origin (`sealToRouter`), so the request never leaves; `data:` and `blob:` still pass, being something the page built for itself. Blocking beats both alternatives: filtering the message afterwards leaves the gate hostage to the network's mood, and dropping ssclash from the stands would cost the one adversary whose lazily-inserted Ace stylesheets can invert the cascade layer order. An abort still writes to the console, in a different sentence per engine — `Failed to fetch` in Chromium, `Load failed` in WebKit, `NetworkError` in Firefox, wrapped by the app in its own language — so the noise filter matches the engine's words inside the line rather than the app's.

- **A detached run is paired with a waiter, or it is a run nobody reads.** `tools/bg.sh` calls `setsid`, so nothing upstream knows the run exists: the log and a `.status` file are the whole interface, and `.status` appears only once the run is over. That makes "is it finished?" a question somebody has to keep asking, and therefore one that gets forgotten — three times in one session here, twice while the maintainer was waiting on exactly that answer, each time for 15-30 minutes after the chain had already ended. CLAUDE.md and `docs/development.md` now say to start a waiter on the `.status` file in the same turn as the run, so finishing wakes the reader instead of being polled for. "A detached run nobody opened is not a green gate" was already the rule; the waiter is what makes it practical to keep.

- **A synced stand served the modules the browser already had.** Every asset is served as `?v=<PKG_VERSION>-<pkgs_update_time>`, and that second half is the mtime of the package database (`runtime.uc:182`) — which `owlab sync` never touches, so a page ran a mixture: the module that was new got fetched, the one that only changed did not. It surfaced as `TypeError: search.pages is not a function`, thrown by a fresh module against a cached one from before its exports existed. `post_sync` touches both database paths now, which is the form `docs/development.md` already prescribed under "Caches while iterating" and nobody was running by hand.

- **The magnifier button and Ctrl+K stopped closing the palette once it had loaded.** Both the chrome's loader and the palette's own toggle were bound to the same button and the same two shortcuts, and after the first open both fired: the module's toggle closed the overlay and the loader re-opened it in the microtask after. Measured on a stand before the fix, the sequence `open, close, open` reads `open, open, open` for the button and the same for Ctrl+K; after it, `open, closed, open`. The loader stands down for the button, Ctrl+K and `/` as soon as the module is in hand, which is also the moment the module has bound its own.

- **`css-orphans` reported a module name as dead markup, and the fix is the one its own comment asked for.** `.fs-search` came up as "emitted but never styled" from the moment the search palette became lazy in 0.14.3: the gate strips module names by POSITION rather than by name — the `'require …'` pragma, `L.require('…')`, the page-module map — and the palette is reached two ways neither pattern covered. `RT.require('fs-search')` is the first: `.claude/rules/js.md` requires a stock class to be pulled through `window.L`, so the canonical call site is not spelled `L.`, and a pattern anchored on that letter walked past it. The second is the failure message beside it, `console.error('footstrap: fs-search did not load', e)` — a log line, not markup. Both are stripped by position now: any receiver's `require('…')`, any `'footstrap: …'` string, and the first string argument of any `console` call, which is the message slot. `fs-fit` leaves `IGNORE_EXACT` with them — it was the one name still ignored by name, for exactly this reason, and its own comment said the blanket list was the wrong fix. Proven both ways: the report is clean, and a `.fs-dead-probe` rule dropped into the sheet is still caught as dead CSS.


- **A console line about a request that failed is no longer a finding.** The theme reaches no third-party host at run time — a rule of the package, not an accident — so a browser complaining that a resource would not load, or an app's own updater giving up on an HTTP status, cannot belong to it. `luci-app-ssclash` asks GitHub for the latest mihomo release on two of its pages, and on a GitHub Actions runner, whose egress IP is shared and rate-limited, that answers 403: nine findings across three routers, none reproducible off the runner, all of them its network rather than the page's markup. Dropped rather than baselined, because the text carries the stand's own port (`http://localhost:8024/…`) and such an entry goes stale the moment owlab hands out a different one. Everything that is not a network failure is still recorded — a TypeError out of a view, an unhandled rejection, a broken require of ours.

- **A table that grew PAST its parent was invisible to the fit engine, and the live gate saw it.** `fs-fit.overflows()` asked `scrollWidth > room`, which is the wrong question for a `display: table`: that box does not clip, it grows, so its scrollWidth and clientWidth rise together and stay equal to the room it was given. Measured on `#packages` at 1440: the table is 1226px wide inside a 1224px column, scrollWidth 1224, room 1224 — `overflows()` answered false and nothing carded. The comment above `roomFor()` describes exactly this trap, which is why the room comes from the parent; the comparison had stayed on the inside measurement. It takes the larger of the two now, so the theme asks the same question the gate does (`right > host + 1.5`). The table settles at 1224 without carding at all — the softer step, letting the widest column break, is enough — and the stacking thresholds do not move: still 820, with 860 now clean where it used to report 1px.

- **A live-audit overflow finding names the boxes instead of one number.** `table#packages (2)` says two pixels and nothing about WHICH box is two pixels too wide — the element, or a parent it fills at 100% — and that is a day of guessing on a finding that does not reproduce off the runner. It now reads `2px  el 1226 · host 1224 · parent div#view 1224 · border-box`, plus the scrollbar width when one was taking room, since a page long enough to scroll measures differently from the same page that is not. The first run with that line reproduced a CI-only finding locally and named the cause in one go. The signature the baseline is keyed on is unchanged.

- **A button's label wraps in a narrow column, so an app that packs two of them into one `inline-flex` still fits.** Found by the live sweep and nearly written off as the app's: `ssclash`'s split button overflowed the content column by 36px at 320, and the theme sets no width on it. Pointing the stand at the stock theme settled it — under bootstrap the same page overflows by nothing. The wrapper takes its buttons' max-content, and this theme's button measures 295px where stock's measures 245: 12px of that is the wider side padding, the rest is the face, which is wider than the system stack even at 13px against stock's 14. Narrowing the buttons would be re-typesetting the theme to suit one app, so the label is allowed to wrap instead — under `@container fs-view (max-width: 360px)`, where it happens, with `min-width: 0` so the flex line can act on it. Nothing changes where the label already fits: the same button measures 295px at 390 and at 1440, exactly as before.

  `word-break: normal` goes with it. `base/10-reset.css` gives every button `break-all`, carried over from the fork and inert while the label could not wrap at all; the moment it could, the label broke mid-word — `Сохранить и перезагрузить ко` / `нфиг`. `overflow-wrap: break-word` keeps the escape hatch for a single word wider than the button, which is what `break-all` was there for.

- **A reload landing at the wrong moment could leave the router without the `luci` ubus object, and the postinst now checks.** Reported from the field on a SNAPSHOT router: `luci/getFeatures`, `luci/getTimezones` and `luci/getMountPoints` all answering `-32000 Object not found`, the system time blank, an RPCError box per call, nine days of uptime and a reboot as the cure. The theme calls none of those methods — they are `luci-base`'s and `luci-mod-system`'s — but its postinst does call `rpcd reload`, and the note beside that call was wrong about what reload does. Measured on a snapshot stand, where the object comes from the ucode plugin `/usr/share/rpcd/ucode/luci`: remove the file and reload, and `ubus list` loses `luci` and does not get it back on its own; restore the file and reload, and it returns. So reload re-reads the PLUGINS as well as the ACLs, and one that races another package replacing that file takes the object down with it. The postinst asks whether the object is there and reloads once more if it is not — a second reload rather than a restart, because reload already does everything restart would do to the plugin set and restart only adds logging every admin out. Proven on the stand: object removed, install, object back and `getFeatures` answering.

- **The port card's speed field wraps, so a no-link label is readable in every language.** `нет соединения` measures 127px in a card that gives it 127 and was CLIPPED, not ellipsised — the reader saw `нет соедине`, and the same holds for any language whose "no link" is more than one short word. The field was `white-space: nowrap`, which is right for the speeds it was designed around (`1GbE`, `10 GbE`) and wrong for the label that shares the box. It wraps now, without `min-width: 0`: that would let the flex line squeeze the box to the 77px left beside the port image and break the label mid-word (`соедине` / `ния`), where the automatic minimum keeps the break between words. Short speeds have nothing to wrap at and do not move.

- **`upstream-contract` ignored `--all` and quietly measured half the matrix.** The release runbook asks for `npm run live -- --all`, "every router owlab boots", and five of the six live gates honour that flag. This one called `stands()` without it, so it always took the CORE pair and reported "17 assumption(s) hold on 2 router(s)" — a true sentence about a set nobody asked for, with the two immortalwrt stands never checked. That is the failure `tools/lib/stands.mjs` names in its own comment: a gate that silently measures a different set than it claims is worse than a slow one.

- **A stacked table lost its layout entirely in a browser without `:has()`.** `.table.fs-stacked .tr` shared a selector list with two `tfoot:not(:has(> .tr))` compounds, and a selector list is not forgiving: one unsupported part invalidates the whole rule. In Firefox before 121 — ESR 115 included — every card on every stacked table therefore lost `display: flex`, which is a broken mobile table rather than a missing refinement. The rule is two rules now, and `css-floor` fails on the shape.

- **38 tokens computed to `unset` below Chrome 111, Firefox 113 and Safari 16.2.** Every mixed token — the soft fills, the hairlines, the focus ring, `--fs-glass`, the export tier's `-medium`/`-low` — is a `color-mix()`, and a custom property keeps whatever token stream it is handed, so the failure lands at the point of use: `background: var(--fs-good-soft)` becomes invalid at computed-value time and computes to `initial`. That is not a fall back to the previous declaration, so the usual two-declaration trick does nothing. `styles/04-nocolormix.css` gives all 38 static twins under `@supports not (color: color-mix(…))`: tints degrade to `transparent` (an absent surface never lowers contrast), hairlines to the solid colour they are a fraction of, and the focus ring to `--fs-focus-ring-solo`, which was already mix-free — an invisible focus ring is an accessibility regression, not a cosmetic one. 1,276 B on the sheet.

- **A phone painted its address bar white over a dark page.** The theme shipped no `<meta name="theme-color">`, so the browser's own chrome — the address bar, the Android task-switcher card, an installed PWA's title bar — ignored every palette, mode and tint. `partials/head.ut` now ships one tag at the default palette's page colour, the same literal `manifest.json` carries for the same reason, and `fs-prefs.js` repaints it from the live body background through a single observer on `:root`, so it follows all 25 axes without a call in each applier. Read from the computed background, never from `--fs-bg`: a custom property hands back its token stream, and a mixed palette colour would land in the attribute verbatim.

- **The floor stopped being written where it cannot hold.** `min-height` is undefined on a table box (CSS 2.1 §10.7) and WebKit acts on it: a `.table.cbi-section-table` wearing a 313px floor still collapsed to 30px when its rows went, and the document lost 284px under the reader on `/admin/network/firewall` — the same on 24.10 and 25.12, while Chromium held the 313px. Writing the floor on the table's `.tbody` instead loses the same 284px, that box being a table box too. The floor now climbs to the nearest box that is not a table — the section — and the same emptied `.tbody` costs the document 0px on webkit and chromium alike, on both stands and on Firewall and DHCP. The three fixes together cost 353 B on a cold page and 305 B of flash, and the two budgets in `tools/size-budget.mjs` were raised by that much rather than the corrections being trimmed to fit.

- **The poll floor stopped telling the engine to drop its own anchoring twenty times a minute.** The floor is `min-height` on each container a poll empties, and it was re-measured by clearing every one of them, forcing a layout and writing the heights back. `min-height` is a scroll-anchoring suppression trigger on the path from the anchor to the scroller (css-scroll-anchoring-1 §3.2), so that shape asked the engine to stop compensating in the very frame the floor exists for. Measured over 25 s of real polling on the Overview at 390px: 1550 style writes on 25.12 and 170 on ImmortalWrt 24.10, of which 75 and 62 carried a value that had moved — the rest bought suppression for nothing. The height a container would stand at unaided is now read from the span of its children instead, so nothing is cleared and only a changed value is written: the same 25 s now cost 51 writes on 25.12 and 50 on 24.10, every one of them a real change. An empty container answers zero and keeps the floor it has, which is the case the floor was built for.

- **A poll tick on ImmortalWrt 24.10 left the page 58px out from under the reader: the theme's own put-off pass moved it, and nothing was looking.** A tick landing while the offset is in motion leaves its measurements to the pass that runs once the page holds still, and that pass re-lays the tables and rewrites every floor. An anchoring engine answers that layout change like any other — and `min-height` is itself a suppression trigger on the path to the anchor (css-scroll-anchoring-1), so the compensation can be off in the very frame that needs it. Measured on imm2410/WebKit: the pass's 88 `min-height` writes and a 58px jump of the offset land in the same frame, 429 ms after the mutation. `lateDrift()` could not see it, being scheduled from the mutation on the same `SCROLL_IDLE` — it read a drift of zero three milliseconds before the page moved, and `tools/scroll-anchor.mjs` reported the 58px on that cell alone out of 48 (@390, top layout, large density, Overview). The drift is now measured synchronously around that pass: the reader cannot scroll between two statements, so what it sees is the pass's own doing, and `getBoundingClientRect()` is the operation the spec makes an engine flush a pending adjustment before, so the read is a flush rather than a race. A first attempt that looked two frames later closed the cell but corrected inside a flick on three others; it does not ship.

  The comment beside the poll floor claimed a third selector — a table's `.tbody` — had been added and that its absence had cost a release. Neither held: `min-height` is undefined on a table box (CSS 2.1 §10.7) and WebKit acts on it, so a `.table.cbi-section-table` carrying a 313px floor still collapsed to 30px and the document lost 284px on `/admin/network/firewall` (24.10 and 25.12 alike; Chromium holds the 313px), and the same floor written on the `.tbody` loses the same 284px. 24.10 has no `.tbody` at all — its Overview renders `<table class="table">` with the rows directly inside. The comment states the measurement now.

## [0.14.3] — 2026-08-29

### Changed

- **The search palette stopped riding along on every page and now arrives when it is opened.** 5 KB of overlay, index and keyboard handling was required by the loader, so every admin page fetched it for a keystroke most sessions never press. The shortcut stays where it always ran — the loader holds the button, Ctrl+K and `/`, with the same guard that keeps `/` from stealing a keystroke out of a field, a contenteditable or a dropdown's typeahead — and the module is fetched on the first gesture. `require` is a singleton, so every later open reaches the same instance and costs nothing.

  What could not wait moved with the shortcut rather than staying behind it: the recents list has to be written on every navigation or it is empty the first time the palette opens, and the warm pass that prefetches those pages runs on load. Both live in the loader now; the palette reads the list back from localStorage when it opens, so the two halves share one key and nothing else. A cold page fell from 57.0 KB to 53.3 KB, the loader growing 1,172 B against the palette's 5,109 B leaving.

  Held on both package managers: an ordinary page fetches the palette zero times, the first Ctrl+K fetches it once and opens it with the input focused, typing filters the list, Escape closes it, and the button triggers the same path.

- **The nineteen Appearance axes stopped shipping to every admin page.** `fs-prefs` is required by the chrome, the menu and the search palette, so it is fetched everywhere — and of its sixty-one exports the cold path called eight: the storage wrappers, dark mode, layout, density, rail and auto-collapse. The rest — five colour axes, four surface axes, five property sliders, palette, wallpaper, pattern ink, the snapshot, and Save-as-default with its two resets — is reached only from the Appearance form and the two uploads, both page modules. It is `fs-axes.js` now, and `fs-prefs` went from 9,202 B to 3,098 B. A cold page fell from 62.7 KB to 57.0 KB.

  What stayed behind is what something on an ordinary page actually applies: `guardDarkStamp` defends the dark stamp against a third-party app everywhere, `tools/chrome-fence.mjs` holds `stampDark()` to that file by path, and `tools/scroll-anchor.mjs` and `tools/scroll-jank.mjs` stamp layout and density through `L.require('fs-prefs')` to sweep their matrix. `tools/axes.mjs` needed no change at all: it reads the whole resources directory rather than a path, and its own comment says why — an axis moved elsewhere would otherwise have left it quietly checking nothing.

  The flash total went UP 337 B, which is the trade: a second module costs its own prologue and export names. Flash is the cheaper side — a JFFS2 or UBIFS overlay compresses it at about 0.39x, while uhttpd sends wire bytes uncompressed at 1.0x, so a byte moved off the cold path is worth more than a byte added to flash. Held on both package managers: an ordinary page fetches none of the three page modules, the Appearance tab still builds all six of its sections, a palette applied through the new module stamps `:root`, and the snapshot still names 21 axes.

  What stayed behind is what something on an ordinary page actually applies: `guardDarkStamp` defends the dark stamp against a third-party app everywhere, `tools/chrome-fence.mjs` holds `stampDark()` to that file by path, and `tools/scroll-anchor.mjs` and `tools/scroll-jank.mjs` stamp layout and density through `L.require('fs-prefs')` to sweep their matrix. `tools/axes.mjs` needed no change at all: it reads the whole resources directory rather than a path, and its own comment says why — an axis moved elsewhere would otherwise have left it quietly checking nothing.

  The flash total went UP 337 B, which is the trade: a second module costs its own prologue and export names. Flash is the cheaper side — a JFFS2 or UBIFS overlay compresses it at about 0.39x, while uhttpd sends wire bytes uncompressed at 1.0x, so a byte moved off the cold path is worth more than a byte added to flash. Held on both package managers: an ordinary page fetches none of the three page modules, the Appearance tab still builds all six of its sections, a palette applied through the new module stamps `:root`, and the snapshot still names 21 axes.

- **The minifier and the stylesheet squeeze both give back another 3.1 KB, and nothing in the source changed.** The size gate was also weighing a surface the router never receives: it minified without running `strip-probes.sh` first, the way `tools/stage.sh` does, so 115 B of gate-only export lines were counted as shipped. It strips them now, in the same order the real build uses. terser was running with `compress.toplevel` off, so a module-level helper called once was never inlined and a function whose export line `strip-probes.sh` had already removed was never dropped: turning it on with three passes takes the shipped JS from 87,433 to 86,182 B. The stylesheet squeeze knew `{`, `}`, `;`, `,` and `:` were delimiters but not `>`, so all 516 child combinators shipped with a space either side — 1,051 B. `~` and `+` are deliberately left alone: `[attr~=v]` and `calc(100% - 10px)` make them ambiguous without tracking bracket depth, and they are worth 14 B and 34 B between them. The `>` join is safe because a `>` outside a string can only be the combinator — the sheet has no media range syntax, and the 107 inside string literals never reach the scanner's whitespace pass. Held three ways: css-tree parses both sheets to the same 998 rules with zero semantic differences, the computed styles of all 725 elements in the gallery are identical across 27 properties each, and the whole staged payload was installed on a router and exercised.

- **A gate now catches the version being inlined, which `compress.toplevel` made possible.** `FS_VERSION` is stamped by the Makefile's `sed` into the declaration; the minifier is free to fold a const that is only read, which would leave the declaration for the sed to find while every reader carried the pre-stamp literal — and every release would report "Footstrap (dev)" with nothing saying otherwise. `minify-js.mjs` already asserted the declaration survives; it now also asserts it is still referenced. Verified on the staged payload: the version reads "Footstrap v0.14.2".

- **The SVG favicon and the web manifest ship stripped.** Nothing stripped them before — `luci.mk` has no step for either format, and `strip-templates.sh` is line-oriented, which is right for a template and wrong for a single-line XML document. The favicon carried a 753-byte comment explaining the OpenWrt mark and issue #7, the manifest its indentation: 1,726 -> 902 B, and both are fetched by every browser on a cold visit over a link uhttpd does not compress. `strip-assets.sh` runs over the build tree so the sources keep their comments, and it is awk only, so it works on a buildbot with no node. The SVG keeps every byte inside a tag — `viewBox="-9 -1 100 100"` and path data are attribute values whose spaces are data — and only `>   <` collapses; held by rendering both versions at 128px and comparing the screenshots, which are byte-identical. `acl.d/*.json` is deliberately excluded: rpcd skips a malformed ACL silently, those files are never fetched, and it would fork-drift from all 119 pretty-printed ACLs upstream.

- **A reset rule the cascade never reached is gone.** `ol, ul { list-style: none }` in `base/10-reset.css` was undone in full by `base/20-typography.css`'s `disc`/`decimal` two files later: same layer, same specificity, decided by nothing but the filename sort — which is exactly what this tree forbids, and which no gate looks for inside `base`. Every list that must stay unbulleted restates it on a heavier selector, so removing the reset changes nothing: held by reading the computed `list-style-type`, `-position` and `-image` of all 69 list boxes in the gallery before and after, identical to the byte.

- **The pre-paint scripts stopped shipping unminified, taking 2,137 B off every page load including the login page.** `strip-templates.sh` removes comments and says so outright — it does not minify, does not join lines and touches nothing that is not a comment from column one — so the four inline scripts that stamp the Appearance axes before the first frame went to the wire with full indentation and full identifiers. They are the most expensive bytes in the package: they sit in the HTML document itself, so every load pays them before a single module is fetched, and the login page pays them while fetching no modules at all. `tools/minify-prepaint.mjs` runs terser over them in the build tree, after `strip-templates.sh` and never over the checkout — `tools/axes.mjs` and `tools/chrome-fence.mjs` both read `head.ut` as text with regexes pinned to its literal shape, so minifying the source would blind the two gates that hold the pre-paint and the live appliers to each other. A block carrying `{{ … }}` is left exactly as it is: the first script in `head.ut` is the `window.__fsSD` data object, 23 ucode substitutions that are not JavaScript, and terser would rewrite them into something ucode never emits. Held on a stand by reading what the first frame after a reload stamped — palette, density, layout, dark mode, rail and a colour axis with its hue — against the same reading from the unminified template: identical.

- **Every admin page stopped downloading two things it only ever needed on one, and a cold visit lost 12% of its JavaScript.** `fs-prefs` is required by the chrome, the search palette and the menu, so it is fetched on all of them — and it carried the wallpaper upload machinery: a DOMParser pass over an SVG, a canvas re-encode of a photo, a chmod, a rollback and three rpc declarations, reached from the Appearance tab and from nowhere else. The same shape a second time in `fs-widgets`: the menu and the search palette require it for four icon and disclosure helpers, while `colorControl` — a probe element, a raster canvas, the WCAG contrast arithmetic and the control itself — was its only colour export and the Appearance form its only caller. Both moved to where they are used, `fs-assets.js` and `fs-appearance.js`, and `fs-widgets` went from 3,953 B to 855 B. With the two upload flows then collapsed onto one factory, palette/wallpaper/density onto the axis factory the other four axes already used, and four repeated messages hoisted to constants, a cold page fell from 74,196 B to 65,257 B and flash from 89,308 B to 87,992 B. Held by uploading and removing both wallpapers on a live router, with the two refusal paths — a hostile SVG and a non-image — still refusing.

- **Four exports that nothing outside their own module called are gone.** `fs-widgets` published `probeColor` and `toHex`, `fs-appearance` published a `render` the loader never calls — it calls `wire()` — and `fs-prefs` published an `lsDel` reserved for its own Reset; the only mention of any of them anywhere else in the tree was a comment. `fs-version.js` states the rule they broke: an export nobody imports is a promise to keep the shape stable, and dropping them lets the minifier rename each.

- **The floor that keeps a poll tick from shortening the document moved off the content column and onto the containers that actually empty.** `min-height` on an ancestor of the engine's own scroll anchor is a suppression trigger — css-scroll-anchoring-1 §2.2.2 lists it, and Blink's list (`css_properties.json5`, `invalidate: [..., "scroll-anchor"]`) is wider still — so the floor on `.fs-content` was buying the clamp back by switching the engine's anchoring off. Measured with it there: 120px grew above the reader and the page moved all 120px under them, on Chromium and Firefox alike. That is why the floor was gated to engines without anchoring, on a 15px measurement taken before `47e636d` gave anchoring engines a live reference and never re-taken. It now goes on `.cbi-section > div, .table > .tbody, .table` — what `dom.content()` is called on and nothing wider — which is never on the path the suppression walks: either the anchor was inside the container, in which case the engine has lost it anyway, or the anchor is elsewhere and the container is its sibling. So the floor runs on every engine and the engine's own anchoring keeps working beside it, and the clamp on the configuration that was failing went from 2167px to none at all. One forced layout for the whole sweep, batched into a clear pass, a read pass and a write pass; one element became a list, which costs 106 B on a cold page and takes the budget to 74,300 B.

- **Every comment in the tree is rewritten to say why, in the fewest words that still carry the fact.** The tree's prose had grown to where the reasoning was buried in narrative: how a thing was first tried, how it was redone, what it used to be called. That is gone, along with every comment that only restated the code beside it — 10,148 lines out for 6,935 in, across 144 files. What a comment must keep, it keeps: the measurement behind each rule, the issue it answers, the specification it cites, the prohibition it carries, and the one-line note that a given approach was tried and does not work. Comments are stripped at package time, so none of this is router bytes; it is what the next reader gets. Held to the code by a token-stream comparison of every JavaScript file against the previous revision and a comment-stripped comparison of every stylesheet, template, shell script and Makefile: not one line of code moved.

- **The poll's rate is named correctly wherever a comment reasons about it.** Fifteen comments across the fitter, the table fitter, the chrome, the sheet fence and two stylesheets said the poll re-renders content "once a second". LuCI polls on `pollinterval`, which `luci-base` ships as 5 s (`/etc/config/luci`, with the same fallback in its own `header.ut`) — the theme's own router module already said so. They now reason about a poll tick, and `fs-fit.js` names the interval once so the word is quantified where a reader meets it first.

- **A review pass over the rewrite fixed the claims that had drifted from the code.** Eleven readers went over the result file by file against the code it annotates. What they found: `fs-search.js` pointed at a `score()` that does not exist, `fs-version.js` counted two version stamps where three seds read that literal, `fs-fit.js` justified a 400 ms idle window with the measurements for 200 and 250, `tools/table-contract.mjs` described two sections of three, `tools/export-tier.mjs` had a transparent readback reading as dark where its own error text says light, `theme/45-misc.css` carried two `!important` flags with no surviving reason, and `styles/base` was called "bootstrap" twice — the one name this project does not use for its own code. Each is corrected where it stands.

- **The stylesheet's private token names are shortened at package time, on both sides of the seam.** The 36 `--fs-*` names the JS and the templates share with the sheet were the last ones `mangle-tokens.sh` left alone, because renaming them in the sheet alone would break every `getComputedStyle().getPropertyValue()` and every `style.setProperty()` that names one. The script now takes a `--rewrite` list of directories and applies the same map to the staged JS and templates, so the pair stays consistent: `--fs-accent` alone was 1,452 B of the sheet, and the pass went from 13,396 B to 17,895 B off `cascade.css`. Every one of the 89 references is a whole string literal — none is composed at run time — and the equivalence was measured, not assumed: 1,027 live elements compared property by property, identical.

  The rewrite refuses any target inside the source tree. It edits files in place, and a mistake in the argument split sent it over the checkout instead of the staged copy, renaming the seam in eight shipped modules and a template; the guard is why that cannot be repeated.

- **`@layer` is opened once per layer instead of once per file.** Each of the 38 source files carries its own wrapper so it can be read and edited alone, and concatenated that is 38 copies of the same text — 495 B, plus two files that are all comment and emitted nothing but `@layer page{}`. The wrapper now comes from the directory, which is also why the builder checks that each file declares the layer its directory means: with the wrapper no longer read from the file, a misfiled one would have been silently re-layered rather than merely wrong. Proven with a computed-style diff over the gallery — 16 configurations, 11,600 element snapshots, every computed property, zero differences, against a control run of the same sheet against itself that had to be taught to freeze the gallery's animations before it could reach zero.

- **The app icon is re-deflated at package time, 581 B smaller for the same pixels.** `build-icons.mjs` rasterises it in a headless Chromium, whose encoder packs for speed; the same IDAT stream at level 9 with `Z_FILTERED` is 3,948 B against 4,529. `tools/repack-png.mjs` rebuilds the container only — the pixels, the filter bytes and the palette are untouched, the round trip is asserted byte for byte, and both icons were decoded in a browser afterwards to confirm identical pixels. It runs over the build tree, never the checkout, for the reason the JS minifier does.

- **The router's boot contract is a table of paths rather than twelve closures.** Each entry used to carry its own `() => typeof window.L.x === 'function'`; they are now strings resolved through one walker, with the two surfaces that are not functions kept as the exceptions they are. Same names in the same report — the seven contract tests pin every one of them — for 333 B less after terser.

- **The live-audit baseline carries the six findings 25.12's `luci-app-acme` log page brings.** Its `textarea#syslog` has no accessible name at any of the six widths — the same widget and the same fault already baselined for `/admin/status/logs/dmesg`, on a path that had not been swept before. It is the app's markup, not the theme's: a build from the previous commit, staged and installed the same way, reports exactly the same six, and 24.10's older `luci-app-acme` does not render the element at all.

### Removed

- **OpenWrt 23.05 support ends at 0.14.2.** That release is end-of-life, and the one thing the theme carried for it — a copy of `ui.RangeSlider`, which arrived in 24.10 and whose absence took the whole Appearance tab down there — is code openwrt/luci declined to accept in the tree the theme now lives in: "We are the upstream project. We don't need to keep adding compatibility code for old releases just because it happens to be possible" (openwrt/luci#8978). Rather than maintain two answers to one question, the theme takes upstream's. A 23.05 router is not turned away: `install.sh` installs the pinned 0.14.2 release for it, verified by the same usign signature and sha256 as any other artifact, and says on the way out that it is the final version for that release. Gone with the fallback: the `owrt2305` stand, the `upstream-contract` entry that probed for a range widget either way, the size-budget line that paid for it, and 356 bytes of shipped JS. The floor is 24.10.

### Fixed

- **The size gate stopped charging every page for a module no page downloads.** What a cold visit fetches was read off the page-module map, which names the two modules the loader pulls per page — but a module reached only from one of *those* is just as absent from a cold visit, and it was being counted. `fs-version.js` is the standing example: 281 B required by `fs-appearance` alone, downloaded on the Appearance page and nowhere else, and paid for on all 196 others in the number the gate printed. The set is now walked from the footer's two `L.require()` calls through the directive prologues — the same resolution order `luci.js` performs, and the same prologue shape `minify-js.mjs` parses — so what the gate calls cold is derived rather than listed. Eleven modules, and the number came down 302 B without a byte of shipped code changing.

- **A poll tick no longer throws the reader mid-flick on WebKit.** The residual check that answers an engine's own anchoring ran on two narrower questions than "is the reader moving" — a gesture flag, and the motion sampler having seen more than one offset change — so it could still fire inside a scroll: 161px on `@390 side` and 320px on `@1440 side`, both on webkit/Overview, and red in CI on three consecutive commits. Neither question can be answered from the event stream here: the engine's own compensation moves the offset and starts the sampler, and in WebKit a programmatic scroll's event arrives up to 1.2 s late, so the sampler is frequently not running at all while a flick is. It asks the offset instead — the reference was taken on a still page, so an offset anywhere else means the reader has moved since and whatever this would put back they have already scrolled past. Against `ref.at`, not the live `_restAt`: `run()` re-remembers between the mutation and this frame, and where the sampler has not started that re-take records the offset the reader has already flicked to, so comparing against it compares a value with itself. Held by 480 runs across three engines, four stands, two layouts, two widths and three densities, with no finding.

- **The anchor sweep fails out loud when the theme cannot answer it.** `tools/scroll-anchor.mjs` synchronises with `fs-fit.restAt()` — the offset the theme last took its reference at — because nothing else can say it: "is it scrolling" answers no both before the motion sampler starts and after it finishes, 1.5 s apart in WebKit, and a flat wait instead reports a jump on every WebKit run and none on the other two engines. That call sat inside a `try/catch` written for "there is no theme here", so marking `restAt` as a gate-only export and stripping it out of the package turned a `TypeError` into a missing module: the sweep went quietly back to the flat wait, and CI came back with 17 findings — every one WebKit, every one on the Overview — and not a word about the cause. Measured on the stand against CI's own artifact: 14 findings with the export stripped, 2 with it put back and nothing else changed, and the same 2 on the released 0.14.2 that CI passed. `restAt` carries no marker now — the four that do are read by node tests against this checkout, this one by a browser sweep against the installed package, so it has to be in the package — and a theme that loads but exports no `restAt()` fails the sweep with that sentence instead of measuring nothing. The sweep itself was the reason the break reached CI at all: a cell whose measurement threw was dropped without a word, and a run that measured nothing printed `0 run(s)` and exited 0 — proved by stripping the export back off a stand, which turned a red sweep green. A dropped cell is a finding now, naming the first line of what threw, and a sweep with no runs fails.

- **A security pass is part of cutting a release and of opening an upstream PR.** `/security-review` reads the branch diff, so it runs once the branch is final and before the tag or the `gh pr create` — `docs/releasing.md` names it beside the gates it cannot join, since it reads a diff rather than a tree. The surface is small and always the same: the installer's signature chain, new shell running over a build tree, the unauthenticated login template, sinks in the browser JS, and the packaging pipeline. A maintainer asked outright whether one had been done, and "yes, and here is what it covered" is only a one-line answer if the pass happened.

- **The upstream PR workflow is a skill, not a memory of this session.** `.claude/skills/upstream-pr/` holds what openwrt/luci actually accepts — measured over 353 master commits and 47 merged pull requests — plus the mechanics of replaying a branch, the checks that catch a reviewer's objection before the push, and how a review is monitored and answered. It exists because two rounds of `CHANGES_REQUESTED` on the same pull request were about form rather than code: twelve commits against their median of one, commit bodies of 14–52 lines against their median of three, and issue references that re-notify on every force-push. First skill in this repository.

- **The drift report no longer invents a difference.** `tools/fork-drift.mjs` restates the sync's exclude list so it can tell an expected difference from real drift, and `strip-probes.sh` was missing from that list — so every run since it landed reported the script as `only here`, in the one report that is read right before a PR goes out. One line.

- **A module ships only the surface the theme itself calls.** Four exports existed so a gate in this repository could reach a module-private function — `fs-router`'s three for the unit suite and `fs-chrome.columnWidth()` for the chrome-geometry test — and no code on a router ever called any of them. They are marked `/* fs:probe */` now and the line is dropped on the way into a package (`strip-probes.sh`, before terser, since the marker is a comment): the checkout keeps the seam the gates need, the router gets a smaller surface, and the upstream copy no longer carries a method nothing in that tree calls. The functions themselves are untouched — it is only the export that goes.

- **Three more restatements of `[hidden]` are gone.** The general rule in `base/10-reset.css` makes the attribute beat any `display` a class sets, and it carries a flag — so `.fs-ap-body[hidden]`, the wallpaper row/preview/button trio in `pages/80-appearance.css` and `.fs-search-note[hidden]` were all dead the moment it landed, while still reading as though they were doing the work. Checked on the stand: 15 hidden elements on the Appearance tab, none of them painted, and folding a group still hides it.

- **The port card's figure size is a token, not a literal in a page rule.** `--fs-type-2xs` is one step below the ladder's smallest (10px at Normal), which is the size those figures need: they are the widest thing a card must fit whole, so at `--fs-type-xs` the floor is 106px and at 10px it is 94px — the difference between ten cards plus a lonely eleventh and one row of eleven. As a token it keeps the density axis and the `round()` guard in the one place that already holds them, instead of restating both in the page. The stale note on the login page's hostname, which still called the card's heading an h2 after it became an h1, is corrected with it.

- **Channel Analysis keeps the colour that ties each label to its curve.** The rule that makes realtime graph labels legible matched every `<text>` under the `<svg>`, and Status → Channel Analysis derives a colour per BSSID to paint both a curve and its SSID label — so the labels all went to the theme's text colour while the curves kept theirs, and nothing said which label belonged to which. Those labels are built inside a `<g>`; the grey axis labels the rule is for are direct children of the `<svg>`. A child combinator separates them: the axis is recoloured, the SSID labels are left alone. Verified on the router by planting one label of each shape — the SSID label keeps `#ff0000` and its halo, the axis label reads the theme's text colour with the halo gone.

- **A poll tick that replaces the reader's reference is corrected again.** `dom.content()` swaps a section's children, so the element the anchor reference was taken on is usually gone by the time the residual check runs — and that check simply returned. The surviving section beside it was already remembered for this; it is now used, which is the case the check exists for. Raised as a review finding on openwrt/luci#8978. The matrix stays clean: 216 runs across three engines, two releases, two layouts, two widths and three densities.

- **The Footstrap tab comes back after a Save.** Saving on System → System redraws the map: the old tab group goes, a new one is built, and `ui.tabs` marks it ready with an attribute — which the theme's observer was not watching. When that attribute landed after the last change to the group's children, `mount()` had already returned empty-handed and nothing woke it again, so the tab was missing until the next navigation. That is the "sometimes it disappears" reported on 25.12.5 from Chrome and iOS (openwrt/luci#8903). The observer now watches the attribute too, a miss retries on a widening delay, and the deadline tries once more before it complains. Modelled as a deterministic race on the stands — pane removed, readiness dropped, restored 400ms later with no other mutation — it failed three times out of three before and passes three out of three after, on 25.12 and 24.10.

- **The port card's rounded traffic size survives an engine that does not know `round()`.** The fallback and the rounded form were stated side by side in one rule, which reads as one declaration shadowing another — `audit --strict` rejects it, and rightly: that is how a dead rule usually looks. The rounded form moves into an `@supports (width: round(1px, 1px))` block, the same shape `02-tokens.css` uses for the type ladder, so the plain declaration stands alone as the fallback it is.

- **The search overlay no longer carries its own copy of a rule the theme now applies to everything.** `theme/75-search.css` restated `display: none` for `.fs-search-ov[hidden]`, which was the point fix for the same fault `base/10-reset.css` now closes for every element: a class's `display` beats the `hidden` attribute. The overlay's own `display: flex` is still there, and it is exactly what the general rule has to beat — checked on the stand: closed reads `none`, opening reads `flex`, typing filters (7 results), Escape closes.

- **Typing into a form no longer defers the theme's fit passes into a burst afterwards.** `fs-fit` tracks two different facts — is the page moving, and is the reader driving it — and `mousedown`/`keydown` were feeding both, so `scrolling()` answered yes for 400ms after any click and after every keystroke. That answer gates every pass in the file that reads layout: the content floor, the anchor reference, and each fitter that defers its measurement. Measured while typing into System → Hostname with the window resizing under it: 9 of 10 floor and reference passes were skipped and landed together at the end; after splitting intent from motion, 0 of 10, on Chromium and WebKit alike. A scrollbar drag and a Page Down still stand corrections down — they fire real `scroll` events, which is what the motion sampler listens to. Raised as a review finding on openwrt/luci#8978.

- **A port card's traffic figures keep their size on an engine without `round()`.** The declaration was written only in its rounded form, so an engine that does not know the function dropped the whole thing — `!important` included — and the figures inherited a size chosen for something else, on exactly the older WebKit the rest of this release widens support for. Stated twice now, plain then rounded, which is how `02-tokens.css` states the type ladder for the same reason.

- **An element a view hides with `hidden` is actually hidden.** `el.hidden = true` is the platform's way to say an element is not there, and the only one available to code that ships no stylesheet — but the UA rule behind it is the weakest `display: none` in the cascade, so any `display` a theme puts on a class beats it. Measured on this theme: `.tr` (table-row), `.td` (table-cell), `ul.nav > li` (block), `.cbi-page-actions` (flex) and `.ifacebox` (inline-flex) all painted a hidden element as if nothing had happened; `.cbi-value` and its field were the two that already worked, which is why nothing had noticed. No stock page trips it — LuCI only ever hides elements this theme gives no display to, and a sweep of twelve pages plus the Appearance tab differs from the same pages without the rule by no more than two runs of the same sheet differ from each other — so this changes nothing you can see today and closes the hole for the app that hides a table row tomorrow. It is a flagged declaration in `base` on purpose: the adversary is not an inline style but every `display` the theme sets, including rules not written yet, and the page layer's own id-specific rules already reach the sheet's specificity ceiling. `hidden="until-found"` is excluded, since `display: none` would break the find-in-page reveal it exists for.

- **A form row no longer draws its separator across whatever follows it.** The hairline under a `.cbi-value` separates one value row from the NEXT one, but it was only dropped on `:last-child`, so a section that ends its rows and then renders something else — a table, an action bar, any block a view builds itself — got a line lying across the top of it. On a framed table that line cuts through the rounded corner, which is how it was spotted; it is not that page's bug, and the theme's own Appearance tab drew two of them (over the palette group's sub-heading and over the version footer). The rule now asks whether a value row FOLLOWS, which makes `:last-child` a special case of the same question rather than a separate rule. Measured across eight stock pages: the count of drawn separators falls only where a line was dangling (irqbalance 9 → 8, System 39 → 37) and is unchanged on Network, Firewall zones, Router password, DHCP, Overview and Startup; the Appearance tab differs by 0.11% of its pixels, all of it in the two lines that went.

- **A carded data table survives a third-party sheet that sits in no cascade layer.** LuCI's own `luci-mod-dashboard` ships `@media (max-width: 640px) { .Dashboard … .devices-info .tr .td { flex: 2 2 10% } }` and `word-break: break-all` on the first column, both unlayered — and an unlayered author rule beats every layered one at any specificity, so no rule in `styles/` could answer it. Measured at 390px on the station list: four cells of a row at 81px on one line with `flex-basis` computing to that 10%, so the card's label/value pairs never formed, and `t3e-syp.home.iot` came out over six lines with the caption `HOSTNAME` cut as `HOSTNA`/`ME`. Reported from a phone. The card's half-row width now carries the sanctioned flag, spent by selector rather than by specificity so the row's action buttons and the view author's own `.col-N` weights keep theirs, and the `word-break` neutraliser that already existed loses its `:not(.fs-stacked)` guard: its first adversary damages the measurement, which a card does not take, but `break-all` splits a token that would have fitted, which is damage to the rendering.

- **A meter in a carded cell no longer prints its value on top of its own caption.** `.cbi-progressbar` floats its `title` above the bar's right edge, which is where a card puts the column caption: at 390px `SIGNAL STRENGTH` and `RSSI: 65% (-57dBm)` were drawn over each other. A cell holding a meter takes the whole line instead of half, so caption and value sit at its two ends and the bar keeps its full width underneath.

- **A table footer inside a card is a row, not a box beside the cards.** `<tfoot>` stays a table-footer-group inside a `display: block` table: measured at 390px, the wifi station list's `Total：` rendered 186px wide against a 354px card. Both shapes upstream writes are handled — `tfoot > tr > td` from `20_lan.js`, and the `tfoot > td` that `30_wifi.js` reaches through `E()`, where no parser runs and no row is implied. The footer also stops printing column captions: `fs-select.js` stamps `data-title` on every cell it can match, so `Total：` was captioned `SIGNAL STRENGTH`, and the suppression has to carry `[data-title]` in its own selector to outrank the caption rule — written without it it is (0,3,1) against (0,4,0) and never applies, wherever in the file it is put. Empty footer cells go entirely: a card is a list of facts and an empty cell is not one.

- **The package manager's Description column drops a declaration that had stopped being read.** With the `word-break` neutraliser no longer excusing carded tables, the page's own `word-break: break-word` sits under a flag and cannot win, leaving a dead declaration beneath a comment that still recorded it moving 100 cells. Nothing renders differently: `break-word` is `word-break: normal` plus `overflow-wrap: anywhere` and the theme already gives every stacked cell the second half — measured at 390px, that cell is 322 x 103 px on either side of the change.

- **The Appearance tab comes back 250 ms after a Save instead of up to five seconds later, because the observer that was supposed to notice had been watching a node the document no longer contained.** A client navigation builds a fresh `#view` before inserting it and swaps it in afterwards, while `watch()` runs on the `data-page` stamp — which comes first. So the node it bound was an orphan: measured after one round trip, `isConnected: false`, while `#view` and `#maincontent` were both alive. A Save's map redraw then produced four mutation batches that reached no callback at all, and the tab returned only when the five-second deadline fired. Binding to `#maincontent`, which outlives every swap, makes the swap itself a childList record: 48 checks across four stands, three engines, all at 250 ms.

  Two mechanisms then fell out on their own, which is the point of fixing a cause rather than padding a symptom. The retry ladder went first — instrumented, it mounted the tab zero times in ten sessions and only ever armed a timer that woke to find the work done. The deadline's repair attempt went with it: with the observer bound to a node that survives navigation the attempt is unreachable, and the whole matrix passes without it. The deadline stays as the question it was meant to be, naming the `ui.tabs` fact that must have moved if the tab is ever genuinely absent.

  What survived the same scrutiny is the `data-initialized` filter, and it survived by being proven rather than assumed: staging openwrt/luci#8903 — tear the tab, the pane and the attribute down in one task, restore the attribute alone 1,200 ms later — the tab is back 4 ms after the attribute, and with the filter removed it never comes back, on 25.12 and ImmortalWrt alike. No ordinary Save separates the two, which is why 48 of them found nothing. 141 B off `fs-appearance` after terser.

- **The Status → Overview grid stopped being maintained after any client navigation, and now is not.** `fs-overview` binds its observer on the `data-page` stamp, exactly as `fs-appearance` did — and hits exactly the same fault: the router builds a fresh `#view` before inserting it and swaps it in afterwards, so the node bound at stamp time is an orphan. Measured over 12 seconds sitting on the page: 6 re-arranges on a full load, and **0** after one navigation away and back, silently, until the next full page load. Bound to `#maincontent` it is 6 either way. Found by asking whether the fault just fixed in `fs-appearance` had siblings; `fs-fit` was checked too and is fine, because it binds once at load rather than on the stamp.

- **The pre-paint minifier's script-tag regexp no longer stops at the first spelling it expects.** It matched `<\/script>` literally and case-sensitively, so a `</script foo="bar">` or a `</SCRIPT>` — both of which browsers' parsers accept — would not end the block: `[\s\S]*?` ran on to the NEXT block's closing tag and the replacement swallowed every byte of template between the two. Demonstrated on a minimal case, where the old pattern returned one match spanning the markup and the new one returns two. Our templates are all lower case today and the output is byte-identical either way (8 blocks, 11,441 → 4,154 B), so this changes nothing that ships — it removes the assumption that they stay that way, which nothing enforces. Reported by CodeQL as `js/bad-tag-filter`; it is not a sanitiser and there is no XSS here, the cost is a silently mangled page at package time.

- **A poll tick no longer leaves the reader 58px off where an anchoring engine put them.** The residual check refused to run unless the offset still equalled the reference it was taken at — but an engine that anchors moves the offset ITSELF to hold the reader over content that grew, measured on webkit/Overview as +658px against 600px of growth. Any offset that merely differed read as "the reader scrolled", so the engine's own residual (58px) was never corrected. It asks whether the page is STILL instead, over `SCROLL_IDLE`, the interval this file already defines as nobody scrolling: a frame is not long enough to tell the two apart, since a flick moves the offset in steps of tens of milliseconds and two rAFs fall inside one step. Measured across four stands and three engines: the 58px is gone on 25.12, and so is the 160px correction that used to land inside a flick on webkit/Overview at 1440.

  Known and not fixed: ImmortalWrt 24.10 still reports the same 58px, and only when the whole sweep runs — growth, then a flick, then two swap passes. Reproduced by hand at that width, density and layout, the same sequence moves the reader 0px, the floor holds the document to within 1px and the engine lands the offset exactly. That stand was already red before this release, with a different finding (a 161px correction inside a flick), and no CI job measures it.

### Security

- **The Overview helper the theme defines on every page no longer parses its title as HTML.** `renderBox` is one of three globals copied verbatim from `admin_status/index.ut`, because an SPA arrival never runs the inline script that defines them and a stock include calling one bare would throw. The copy inherited upstream's `E('strong', title)`, and a scalar child is assigned through `innerHTML` (`luci.js:1395`) where an array member becomes a text node (`:1383`). Stock LuCI defines these globals from one inline script on Status → Overview alone; the theme defines them on every admin page, so the scope an installed app can reach the sink from is wider here than upstream — a name read off the network (an interface, an SSID, a lease) would be markup. `[title]` costs one pair of brackets and is byte-identical in output for every real caller: no include in 24.10, 25.12 or master calls `renderBox` at all.

- **The login page encodes an auth plugin's message instead of printing it raw.** The theme drops upstream's `!fuser` gate on `auth_message` on purpose — `fuser` is set on the second step of a pluggable login too, so gating on it reports "Invalid username and/or password!" about a password that was right and swallows the backend's own messages. The cost of covering all four states is that the message also renders on the request that posted the form, and that page is unauthenticated: a plugin echoing the submitted username back would reflect it. The dispatcher hands markup over in its own `auth_html` (`dispatcher.uc:952`), so a plugin that needs tags already has a variable for them and this one is text — `entityencode` takes nothing away and closes the widening the gate bought.

- **An SVG wallpaper carrying script could pass the upload check three different ways, all of them a misread of an XML name.** `_svgObjection()` asked for `nodeName`, which in an XML document is the QUALIFIED name — the namespace prefix included — so it answered the wrong question everywhere it was used.

  On an element: `<s:script xmlns:s="http://www.w3.org/2000/svg">` reads as `s:script`, matches nothing in the refusal list, and is an ordinary `SVGScriptElement` to the browser. Measured executing on Chromium, Firefox and WebKit alike, as does the same element placed in the xhtml namespace. It compares `localName` now, which is `script` for every spelling of it.

  On the root: an SVG is its root's NAMESPACE, not its root's spelling, and `nodeName` got that wrong in both directions at once. `<svg xmlns="http://www.w3.org/1999/xhtml">` was admitted as a picture although it is an XHTML document — script inside it runs on all three engines — while `<s:svg xmlns:s="http://www.w3.org/2000/svg">` was turned away although it is an ordinary tile. The root is now checked by `localName` and `namespaceURI` together, which closes the first and stops refusing the second.

  And a vector that no name check can see: a `<?xml-stylesheet?>` processing instruction attaches an XSLT stylesheet carried inside the same document, and `<xsl:element name="script">` builds the element by NAME, so no node in the file being walked is called script at all. That one runs on Firefox (Chromium and WebKit decline XSLT on an `image/svg+xml` document) and is refused by declining any processing instruction — a tile has no use for one, and without the PI the embedded stylesheet is never applied.

  Each mechanism was measured to be necessary on its own: `localName` alone does not see the XSLT case, refusing the PI alone does not see the prefixed tag, and neither sees a root in the wrong namespace. What was measured NOT to be necessary is left out — a prefixed `s:onload` or `xlink:onload` fires on none of the three engines, so the attribute walk still reads the qualified name and matching `localName` there would only refuse files that do nothing.

  It matters because the file is reachable at its own URL: `uci-defaults` symlinks `/www/luci-static/footstrap/pattern.svg` at it and uhttpd serves it as `image/svg+xml`, same-origin with the admin's session, where the mask that hides script on a page does not apply. Uploading still needs an authenticated session with uci write rights, so this is the defence in depth the check was written to be — against a tile the admin downloaded from somewhere. Held on a live 25.12 router through the real Appearance uploader.

## [0.14.2] — 2026-08-24

### Fixed

- **A block a view builds itself no longer fuses with the card below it.** A view may return a bare widget where a section is expected — `s.render = () => new ui.Textarea(...).render()` hands the map a plain `<div>` with no `.cbi-section` on it, which is what luci-app-irqbalance does for its `/proc/interrupts` snapshot — and nothing gave that block the gap every section carries, so the next section started against it. Reported upstream from Firefox. Stock bootstrap measures the same 0px there; the difference is that a section is a stretch of page in bootstrap and a CARD here, so the missing gap reads as two cards fused. The rule is written against what a map contains rather than against that app: everything luci-base puts in a map and spaces itself — the heading, the description, the action bar, a tabbed map's tab bar and pane, the sections — is excluded, and any other top-level block gets the same 16px a card does. An empty placeholder is left alone — Status → Realtime → Wireless mounts a `<div>` with nothing in it, and 16px under a box of zero height is a gap out of nowhere.

## [0.14.1] — 2026-08-24

### Added

- **The login page has a top-level heading again.** It renders with no chrome, so header.ut's
  `.fs-title-main` h1 never reaches it and the document went out with `Authorization Required` as an
  h2 and no h1 at all — the one sentence saying where you are, and the target of a screen reader's
  `1` shortcut. Stock LuCI's h2 is inherited from a page that has a title bar above it; this one has
  none, so the card's heading is the page title and is marked up as one. Set back to the h2's 20px
  in `10-login.css`: the ramp puts an h1 at 26px, which wraps that string onto two lines in a 400px
  card, and the size was never what was wrong.

- **The login page says which router it is.** The card carried nothing but `Authorization Required`,
  so an admin with three of these open in three tabs had only the browser tab's title to tell them
  apart — and a focused password field hides even that. `sysauth.ut` now prints the hostname above
  the heading, from the same `ubus system board` call and with the same `?? 'OpenWrt'` fallback and
  striptags/entityencode pair the chrome's wordmark and `<title>` already use. It discloses nothing
  new: that string has always reached an unauthenticated browser through `<title>`, in this theme
  and in every stock one. Centred and set apart by the card's own 24px gutter — the shape an
  appliance console uses for this — but SMALLER than the heading it stands over and not a heading
  itself: `Authorization Required` stays the page's one heading, so the outline still has a login
  form in it rather than a section named after the router. Not in the eyebrow's uppercase either,
  because a hostname is a name and case is often the only thing separating two of them. Requested
  as openwrt/luci#8961.

### Changed

- **The Port status cards pack a row instead of leaving air beside it, and every card on the page is the same size.** An 11-port switch drew five 200px cards per row in three rows with 150px of empty column to the right of every one of them — a forum comparison against another theme showed exactly that. The wrapper asked `repeat(auto-fit, minmax(126px, 200px))`, and a grid takes its track COUNT from the definite MAX, so the 126px floor never decided anything; it is `minmax(var(--fs-port-min), 1fr)` now, where the count comes from the floor and `1fr` shares the remainder equally, so the short last row is exactly as wide as the rows above it. The floor is a MEASUREMENT rather than a guess: `▲ 1024.0 PiB` is the widest string luci.js's `%1024.1mB` can produce and those figures are `nowrap` by design, so a card narrower than that pushes its own numbers past its padding, silently. Stepping a card 1px at a time until that figure fits gives 94px at Normal, 80 at Compact and 109 at Large, so the floor scales with `--fs-density-type` and each setting gets its own answer (100 / 84 / 111). The gutter between cards is 8px rather than 10, which is what turns 10 cards plus a lonely eleventh into one row of 11 — two px taken off a gap rather than off a card whose width is a measurement. Section height with 11 ports, before → after: 340 → 153 at 1440 (5+5+1 cards of 200px → all 11 on one row of 101px), 340 → 315 at 1024, 456 → 315 at 768, and 1272 → 640 at 390, where a single 200px card per row used to sit in a 324px column; at Compact all eleven fit one row. Two sweeps hold it: 1800 combinations of name, speed, traffic, width and density on OpenWrt 25.12, OpenWrt 24.10 and ImmortalWrt 25.12, and every window width from 320 to 1900 in 10px steps at all three densities with 24 cards of maximal content — nothing overflowed.
- **The traffic figures on a port card are a pixel smaller (10px at Normal, scaled by the density axis).** They are the widest thing a card must fit whole, so their size is what sets how narrow a card may be: at 11px the floor was 106px, at 10px it is 94px, which is a row of 11 ports where a 1440px column used to take 10 and a card of its own for the eleventh.
- **A port's name is cut with an ellipsis instead of setting the width of every card.** It is still one line — the name was `nowrap` before too, but with no `min-width: 0` on it, so `10g-copper` (99px of text) was the minimum width of every tile on the page whatever else they held, and a name with nothing to break at simply overflowed. Wrapping to a second line was tried and dropped: it made cards two lines tall wherever one long name appeared, and levelling the rest of the card against that cost 19px of empty air in every card on a router whose ports are all called `lan1`.
- **Every port card has the same shape, whatever it holds.** The speed and the traffic figures shared a row when they fitted and split when they did not, so a `no link` port with zero counters read as a two-line card beside a linked port's three-line one — same width, different layout, and the zone bars and figures at different heights along the row. The figures take a row of their own now, always. The card is also tighter vertically — no row gap, a thinner zone-bar margin, one step less padding and the tight leading on the figures — which is 10px back per card, so a five-port device's Port status is 107px tall against 126. A name the ellipsis cut is still readable — `fs-overview.js` writes the full name onto the element as a native tooltip, without reading layout to ask whether this particular card needed one: 29_ports.js rebuilds every tile on every poll tick, so that question would be a forced layout twice a second.

- **Safari no longer creeps up the page while you read it.** A LuCI poll refreshes a section by emptying its container and filling it again; for that moment the document is shorter than the offset the reader sits at, the engine clamps the offset, and what happens on the way back is the engine's business. Chromium lands exactly where it started; WebKit overshoots — measured on the 24.10 stand's Overview, in both layouts and at 390 and 1440, a swap that grew a section by 120px moved the offset by 180, leaving the reader 60px up the page on every tick. The theme had stood aside from this because `CSS.supports('overflow-anchor')` says the engine handles anchoring, which is true and is a different promise. `fs-fit.js` now asks the reference it was already holding where it ended up, two frames after the mutation — long enough for the engine to have finished — and gives back whatever nobody put back. An engine that got it right reports zero drift and nothing happens. It is not a browser test and not a synthetic probe: the probe was tried, and it calls Firefox broken (a real page puts layout and a frame between the collapse and the refill), which cost Chromium and Firefox 15px of drift they did not have. Cost of the reference it now keeps on every engine: 0.2 ms typical, 6 ms worst on a poll-dirtied WebKit layout, never during a flick, and not at all while the page is at the top. A correction can still never land inside a scroll — a gesture or a second offset change in the same stretch of movement both stand it down.

- **Pages that are one long table hold the reader's place at last — on every browser.** Processes, Routes and the realtime lists put their table straight into `#view`, and two things then conspired: data tables are excluded from scroll anchoring on purpose (their layout is falsified inside one fit pass), and the theme's own reference climbs out of a table to its parent — which on those pages IS `#view`, so the climb gave up and there was no reference at all. Nobody was keeping the reader still there, on any engine: measured at 390px, 120px of growth above the fold moved the page 120px on Chromium, Firefox and WebKit alike, and it had been that way since the exclusion shipped. The reference is now the TABLE ITSELF where the climb would reach the host: what the fit pass rewrites is the height of the box, while where the box starts is decided by whatever sits above it — which is all a reference needs. 0px of movement after, on all three engines.
- **Finding the reference is a search now, and it finds one on every page shape.** It was a single hit test at one point, and two of its answers are useless: `#view` itself, which comes back wherever the point lands in a gap (the margin between two sections, the gutter of the Overview's two-column grid) and whose own top never moves when a poll changes something inside it — so every drift measured against it was zero and the correction stood down on exactly the ticks it exists for; and `.fs-content`, which comes back for a point above the first section and is not inside the host at all, which ended the search with no reference whatsoever. On 25.12's Overview at 1440 that was every tick: 120px of growth above the fold moved the page 120px, and the release's own gate never saw it because its probe was looking for a mark at the same three points down the same grid gutter and reporting "no content under the reader". The stack at the point is walked now (what a gap belongs to is directly underneath it) and the search steps down the viewport when a point yields nothing inside the host.
- **A reference that the tick replaces has a fallback that it does not.** `dom.content()` swaps a section's children, so the element the reference was taken on is usually gone by the time the correction runs — and where the same tick also grew the page nothing was clamped either, so the "give back what the engine took" path has no number to give and the theme took a fresh reference and measured a drift of zero. The nearest surviving ancestor — the `.cbi-section`, `.cbi-map` or the theme's own Overview grid — is kept alongside and used exactly then. Measured on 25.12 at 1440 with the engine's anchoring suppressed: 136px of movement before, 0 after.
- **The scroll gate measures two page shapes instead of one.** It only ever opened the Overview — sections with tables inside them — so the fault above, which lives on the shape where the table IS the section, passed unnoticed for as long as it existed. It now runs `/admin/status/overview` and `/admin/status/processes` by default, and its section-swap probe can collapse a `.table` rather than only a `.cbi-section > div`: on the table-shaped pages that probe had been reporting "nothing big enough to collapse" and passing. Two more blind spots went with it — the probe took its own mark from three points down the middle of the viewport, which on 25.12 is the Overview grid's gutter, so every run on that release measured nothing at all; and its swap candidates included any `#view` child, which matched the theme's Overview grid and deleted three sections at once, something no poll does.

- **The scroll gate runs on Firefox and WebKit in CI, and waits on the theme instead of a stopwatch.** It ran on Chromium alone, on the reasoning — written into the workflow — that the fault it hunts is "a WebKit fault by nature, no engine there implements scroll anchoring", so Chromium with the engine's anchoring suppressed stood in for Safari. WebKit has since shipped anchoring, so it takes the other path now and the stand-in could not see the 60px overshoot above. Two things had to change for the run to mean anything on that engine: the probes now park the reader and wait until `fs-fit` has actually taken a reference at that offset (`restAt()`, exported for this), because WebKit starts its motion sampler up to 1.2s after a programmatic scroll and a flat 1200ms wait measured the theme before it had one — three findings on WebKit, none on the other two, with the theme identical on all three. A unit test holds the export the gate depends on: dropped, the gate falls back to the flat wait and goes green while measuring the wrong moment. The two extra engines run in a job of their own: the three-engine matrix is ~290 measurements across two routers, two page shapes, two widths, both layouts and all three densities, and as one more step inside the page job it was cancelled at that job's 45-minute limit with the sweep still going.

### Removed

- **The link dot on a port card.** The card already says the same thing in words: the speed line reads `no link` in the dim colour instead of a rate in the link colour, and the name dims with it. The column the dot needed cost the name about two characters on every card of an 11-port switch. The colour bar is untouched — it is the port's ZONE (wan red, lan green), not its carrier, and it is stock's own element down to the inline colour.

### Fixed

- **A meter's value no longer sits on the label above it once its column becomes a card.** In a table the value is placed BESIDE the bar, because a column shares its row and a value floated over the bar would land on the row divider. A carded row is not that — each cell gets half the card — so "beside" was outside the cell: `RSSI: 52% (-59dBm)` ran across the neighbouring column and over its own SIGNAL STRENGTH label. Reported twice from a phone against luci-mod-dashboard's Wireless list, at every density. In a card the value goes back over the bar's far edge and the bar takes a line's top margin to make room for it: 6-9px of overlap at 390px before, none after, on all three densities.
- **A button row belonging to the page title has air above it.** `.cbi-title-buttons` had a bottom margin and nothing at the top, so Status → Channel Analysis rendered "Refresh Channels" touching the "Channel Analysis" heading — 0px, measured. Half the bottom gap, because a heading and its own action belong together.
- **The per-section Delete button no longer sits flush against what follows it.** `.cbi-section-remove` is what luci-base renders for every NAMED section — SQM's queues, the firewall's zones, any app that lets you add and drop instances — and it had no bottom margin, so it touched that section's own tab bar. Reported against SQM upstream; the fix is on the luci-base class, so it lands wherever the pattern does.

## [0.14.0] — 2026-08-21

### Added

- **OpenWrt 23.05 is a supported release again, and gated like the others.** A user reported that the
  Appearance tab was empty on 23.05.5 — the whole panel, not one control. The cause was one missing
  widget: `ui.RangeSlider` arrived in 24.10, the panel is built inside a single try/catch, and the
  miss took the tab down with one console line and nothing else to notice it. Everything else on
  that release already worked, which the numbers now say out loud: the chrome, the menu, client
  navigation, the Overview grid, the palettes, both layout and mode axes, the search palette, styled
  dropdowns, the tables and Save-as-default all behave, and 74 pages agree between a click and a
  full load. So the fix is the widget rather than the release: `fs-appearance.js` uses
  `ui.RangeSlider` where it exists and builds the same thing from `ui.AbstractElement` — the base
  class LuCI exports on every supported release — where it does not, with the same markup, the same
  `.cbi-range-slider` classes the stylesheet already dresses, and the same two events. 356 B for a
  release that still ships on a lot of hardware.
- **23.05 has a router of its own in the gates.** `owlab.yaml` gains `owrt2305`, `upstream-contract`
  gains the assumption that a range widget is reachable by one path or the other (exercised, not
  assumed — the fallback's own machinery is built and rendered in the check), and a release is not
  taggable until the wide live run has been through it. The bug reached a user because no gate had
  ever opened a 23.05 router; that is the part worth not repeating.
- **The installer knows 23.05, and it does not use the feed.** The feed publishes the two branches
  the package FORMAT splits on — apk from 25.12, ipk on 24.10 — and a 23.05 branch would be a second
  copy of a byte-identical artefact to sign and keep in step. So `install.sh` recognises the release
  and installs the signed GitHub asset directly, the same path and the same verification a router
  gets when the feed cannot serve it. The trade is stated where it is made: no `opkg upgrade` there,
  an update means running the script again.

### Fixed

- **The realtime graphs' axis labels are readable again.** Every `<text>` in LuCI's realtime `.svg`
  carries an inline light grey with a one-pixel black halo, drawn for the black background the file
  assumes rather than for the panel this theme paints behind it: on a light palette that is 1.16:1
  against white, so the numbers were legible only as the shadow around them. They take `--fs-text`
  now — 17.9:1 on the light panel, 14.7:1 on the dark one, where the halo is what had to go — and
  the SVG's hardcoded 9pt label, the smallest type in the theme, is set at the bold weight. The
  same box's black frame and its clipped width were already handled; only the labels were left.
  Reported on the OpenWrt forum.
- **A second heading inside a card is no longer flush against the table above it.** Status →
  Overview stacks `table + h3 + table` inside one `.cbi-section`, and the heading measured 0px of
  space above it, reading as one more row of the table it was captioning. The rule that gives the
  section's FIRST heading its gap cannot cover this one — `:first-child` is what makes it the first
  — so the pair gets its own: 20px above the heading, 12px below it. Reported on the OpenWrt forum.

## [0.13.5] — 2026-08-20

### Added

- **A fourth palette, `2020`, in light and dark.** The OpenWrt 2020 theme's colourway — the CI cyan
  `#00B5E2` on the navy `#002B49` — carried onto footstrap's surfaces, which is how that look
  survives if the theme it belongs to is dropped; proposed by LuCI's maintainers in exactly those
  terms. The theme it comes from has one scheme and no dark mode, so the pair splits the work: dark
  IS 2020's own scheme, navy canvas and the cyan nearly untouched, while light keeps the hue and
  darkens it, because `#00B5E2` on white measures 2.09:1 where the export tier apps print text in
  wants 4.5. The semantic three move for the same reason (green 2.28:1, amber 3.42:1 on white); the
  red at 5.25:1 is the one kept where it was. Registered in all four places a palette has to be, so
  `export-tier` and `a11y` now measure 56 combinations rather than 42 — 4352 contrast checks, all
  clear, and axe-core clean across 24 palette × mode × tint points.
- **`npm run fork-drift` says what the two trees disagree about.** Every shipped file compared
  against `themes/luci-theme-footstrap` in a luci checkout, with the differences that are supposed
  to exist named separately from the ones that are not. A report rather than a gate: an unproposed
  change is a legitimate difference, and a machine without a luci checkout gets a skip instead of a
  failure.

### Changed

- **The upstream workflow is a pull request now, not an amended branch.** The theme was merged into
  openwrt/luci on 2026-08-20, so the one-commit proposal branch is history: changes go as a feature
  branch off a fresh `upstream/master`, subject `luci-theme-footstrap: …`, `Signed-off-by` with a
  real name, `push -f` only inside the PR branch. Their `CONTRIBUTING.md` is the authority and
  `CLAUDE.md`, `docs/package.md` and `docs/design-system.md` now say so.
- **The sync no longer sends `po/`, and says out loud what it cannot carry.** Upstream translations
  are Weblate's — editing the catalogues by hand there is explicitly forbidden — so a sync that
  copied ours would overwrite translators' work in the one direction nobody wants. The far side's
  `Makefile` is hand-maintained too (`postinst`/`postrm`/`conffiles` do not travel), which had
  already been missed once: a postrm cleaned up here and left as it was there. Both are now
  reported on every sync.
- **The install script is 36 lines instead of 162, and migrates nothing.** `uci-defaults` registered
  the theme and then swept up after every footstrap that ever shipped: eight legacy theme names, four
  legacy media paths, the old top-bar layout carried into `luci.main.footstrap_layout`, two
  downloaded wallpapers, a pre-0.12.1 `fonts/` directory, a fallback to bootstrap when the active
  theme's files were missing, and a marker file to tell a fresh install from an upgrade. All of it
  served routers that predate the first version published in the LuCI tree, and OpenWrt expects a
  `sysupgrade` rather than a package upgrade, so leftovers go with the image. What remains is the
  registration, the three symlinks that expose the admin's own uploads out of `/etc`, and the same
  fresh-vs-upgrade rule the other themes in the tree use — `mediaurlbase` is written only in the run
  that first added `luci.themes.Footstrap`. Verified on both package managers that the behaviour is
  unchanged where it matters: a fresh install with a theme already chosen registers and does not
  switch, an upgrade changes nothing, a fresh install with no `mediaurlbase` activates the theme, and
  a second run in the same install is a no-op. `postrm` loses the same eight-name list and the
  marker, so the `@mirror theme/legacy-names` pin that held the two copies together is gone with
  them. Requested in review by the LuCI maintainer.

## [0.13.4] — 2026-08-20

### Fixed

- **A poll tick no longer moves the page at all, instead of moving it and being moved back.** The
  correction shipped in 0.13.3 puts the reader where they were after the engine has clamped an offset
  away; this is the half that means it never happens. The content column keeps a floor — `min-height`
  on `.fs-content`, the height it had at the last settled moment, held until the next one — so a
  section emptying inside it takes nothing off the document and there is nothing shorter to clamp
  into. Measured with the correction switched off, so the floor is what is being measured: a real poll
  tick on a 25.12 stand clamped 1882px away without it and 0px with it; on 24.10, where the theme
  cannot reach the poll at all, a 1206px clamp became no offset change whatsoever. On a live router
  the correction alone was still blinking four times in 20 seconds — 2072px away and back inside a
  single frame — and with the floor that is 12px. It runs only where the correction does
  (`ENGINE_ANCHORS`): an engine that anchors by itself reads a held height as one more thing that
  moved, measured at 15px of reader movement on Chromium in the sidebar layout against 0px without
  the floor, and gains nothing from it. The shape came from the field — a report wrapping
  `dom.content()` itself and releasing two frames later — and does the same work without patching a
  luci-base API every app on the router shares: 16 measurements per 30 seconds against 154 wrapped
  calls. `tools/scroll-anchor.mjs` now measures the two halves separately, the floor with the
  correction silenced.

- **The Overview's height pin is gone: it never took effect, and the reader was relying on the
  correction alone without anyone saying so.** `fs-overview.js` held each container's height across
  `dom.content()` so the document could not get short enough for the engine to clamp the offset into
  — except the pin was written and released inside one statement sequence with no layout in between,
  so no layout ever observed it. Measured on a 25.12 stand with the theme's own corrections switched
  off and the pin still in place: a real poll tick clamped 1882px away and left it there. With the
  corrections back on and the pin removed, the same park sees four clamps in 25 seconds, each handed
  back inside a single frame, and the page ends exactly where the reader left it. Reported in review
  on the upstream proposal; the measurement it doubted was a harness that forced a layout the real
  poll path does not.
- **A navigation no longer looks like a clamp.** `fs-router` resets both scrollers for the incoming
  page and stamps `body[data-page]` a require later; a poll tick from the outgoing page landing in
  between reads an offset of 0, a remembered offset from where the reader was, nobody scrolling and
  the old page stamp — every condition the correction uses to recognise an engine's clamp. It would
  have answered by putting the reader back on the page they had just left, with the incoming one
  committing mid-scroll. The router now tells `fs-fit` to forget the resting offset at the moment it
  takes the scrollers over (`fit.forgetRest()`), instead of leaving it to a stamp written afterwards.
  Measured window on a stand: 18ms, and three separate accidents were keeping it shut.

## [0.13.3] — 2026-08-20

### Fixed

- **A poll tick no longer throws the page across the screen on Safari and iOS.** The compensation
  0.13.2 added kept the reader's place for a section that GROWS, and the Overview kept jumping
  anyway. `dom.content()` — what every LuCI poll calls to refresh a section — empties the container
  before it refills it, and for that moment the document is shorter than the offset the reader is
  at: the engine clamps the offset into what is left, the section fills again and nothing puts it
  back. Reported from Safari on macOS and iOS with the offset moving 200-887px per tick. Both halves
  are fixed. `fs-fit.js` can now tell a clamp from a reader who scrolled — a clamp only ever moves
  the offset down, and a reader who moved is one `scrolling()` still answers for, because their
  scroll starts the sampler while the clamp's own scroll event arrives after the mutation callback —
  so the reference from the last still moment is kept instead of thrown away, and the clamped amount
  raises the one-viewport ceiling that had refused exactly the worst jumps. `fs-overview.js` holds
  each section's height across the swap, so on the one page whose poll the theme owns the document
  never gets short enough to be clamped at all: prevention costs one `offsetHeight`, a correction is
  a scroll the reader did not ask for. That pin reaches one release: 24.10's `view.status.index`
  keeps its poll step in a closure, so there is no `poll_status` for the theme to replace and every
  tick there empties its sections the hard way. The correction had to cover it, and could not — the
  element it anchors to is one `dom.content()` replaces, so on the tick that mattered the reference
  was gone and a fresh one measured a drift the ceiling refused. It no longer needs the element: an
  offset that dropped with nobody scrolling, on the page it was taken on, has a number attached, and
  giving that number back IS the correction. It cannot run away with the page either — if the
  document really did get shorter, the browser clamps the write straight back.
  Measured in WebKit with the engine's own anchoring off, a 30-row section swapped for a 35-row one
  two screens above the reader: 255px of page moved under them before, 0px after, and 815px against
  0px with the reader parked at the foot of the page. On a 24.10 router, its own poll running and
  the reader parked 120px from the foot: 1206px of page moved and stayed moved, against a clamp
  handed back within a single frame after. `tools/scroll-anchor.mjs` now refills a section the way a
  poll does as well as growing one — the old case inserted a pad, so it never collapsed anything and
  could not see this.
- **The Overview's stock helpers can no longer arrive after the page that calls them.** The three
  globals `admin_status/index.ut` defines in an inline script — `progressbar`, `renderBox`,
  `renderBadge` — are called bare by stock includes and are this theme's to define on an SPA
  arrival, where that script never runs. They were defined at `fs-overview.js`'s module eval, which
  was free while that module sat in the chrome's require prologue and evaluated at chrome init.
  Making it a page module (0.13.0, to keep 3.8 KB off every other page) turned that into a race: the
  module is now required DURING the navigation that needs it, in a chain that runs beside the
  router's own require of the view class, and losing it is a `ReferenceError` thrown from a stock
  include on a page already committed to the document. The ~40 dependency-free lines moved to
  `menu-footstrap-common.js`, which every page evaluates before the router exists; the Overview
  layout code stays where it was. Three comments that still described the old ordering say what the
  code does instead.
- **A foreign stylesheet's gutter no longer outlives the page it came from.** `measureShell()`
  memoised the content column's padding against density and window width, and neither changes on a
  client navigation — but `fs-sheets` enables and disables a view's injected CSS on exactly that
  event, and `.fs-content` carries no chrome mark, so an app is free to re-pad it. Navigating off
  such a page left the chrome's model holding that app's gutter until the window was resized. The
  page (`body[data-page]`) is the third term of the key now. Both consumers are lower-bound tests
  (`< contentMin`, `< CRAMPED`), so the fault could only ever have cost one borderline stacking
  decision — which is why it is worth three tokens of key rather than a re-read per call.
- **The scroll gate stopped reporting its own instrument as a jump.** `tools/scroll-anchor.mjs` picks
  the element under the reader with one hit test, and accepted `#view` itself when the test landed in
  the gap between two sections — which happens at 390px. The host's own top does not move when
  content grows inside it, so a page the engine had compensated perfectly read as 120px of movement:
  two findings on ImmortalWrt 24.10, in the top layout, on the released build as much as on this one.
  The host is excluded now and two more rows are tried before the case is skipped.

## [0.13.2] — 2026-08-19

### Added

- **LuCI can be installed to a phone's home screen.** The theme now ships a web manifest and the app icon that goes with it (`manifest.json` and one 512 px raster, 4.6 KB), linked from every page including the login. A router's web interface is opened from a phone precisely when the network is misbehaving, and a browser tab is a poor place to keep it: installed, it has an icon, its own window and no address bar. Both files are static and cannot be otherwise — a theme may not register a dispatcher node — so `start_url` is uhttpd's own `/cgi-bin/luci/` and the splash colour is the default palette's page colour, the two values that cannot follow a per-install choice. Nothing is on the critical path: a manifest is fetched at idle priority and blocks no paint. Chrome's install prompt needs a secure context, so over plain HTTP this is iOS's Add to Home Screen plus the icons. The rasters are generated from the shipped `logo.svg` by `tools/build-icons.mjs` and committed, because the OpenWrt buildbot has neither node nor a browser; a gate re-renders them and compares. It compares what an installed icon has to be true of, not bytes: the raster still matches a fresh render per channel within a tolerance that absorbs antialiasing and nothing else, the canvas is the size the manifest declares, no pixel is transparent, nothing is painted outside the maskable safe zone a round crop may cut away, and the middle is not the background colour. Byte equality was a test of the renderer — a Chromium bump reddened the gate on a commit that never touched the logo.
- **A unit suite, for the branches a router cannot show you.** `npm test` (`node --test`, no browser, ~100 ms) evaluates a shipped `fs-*.js` inside the same wrapper luci.js uses — so the file under test is the file that ships — and drives its pure logic directly. It is deliberately narrow: the two stands ship every luci-base surface, and no shipped menu contains an alias loop or a `firstchild` tie, so those cases could not be reached from a page at all. 41 cases across the router's boot contract, the menu resolver, the chrome's column arithmetic, the hidden-tab timer pause and the session verdict — including the AND-down-the-path readonly rule that was measured wrong once in each direction, and three faults this suite is what found. Anything about layout or behaviour stays on a live userland, where it can be measured instead of stubbed.
- **A size budget on what the router actually sends.** `tools/size-budget.mjs` reproduces the package build's asset half — `build-css.sh` plus the token mangle for the stylesheet, terser over a copy of the resources for the JS — and weighs the result: 123.9 KB of CSS and 82.5 KB of JS today. The numbers were dropped once because they had been counted on the source, which nobody downloads; the artefact is only ever assembled inside the package build, so an edit-and-check loop never saw it. uhttpd serves `/www` uncompressed, so these are wire bytes read off flash by a core that is also routing packets.
- **A gate for the thing a reader sees but a screenshot cannot: the page moving while they scroll.** `tools/scroll-jank.mjs` (`npm run scroll`, and part of `npm run live`) scrolls a page with a real wheel — up and down, long enough that a poll tick lands inside the window, which a short flick never met — and fails if a table re-decides its remedy mid-scroll, if an element's document position moves under the reader, or if Chromium scores a layout shift over 0.02 for the window. It runs in BOTH layouts, because they scroll different elements (the bar scrolls the document, the sidebar scrolls `.fs-main`), and on any engine asked for: `--engines chromium,firefox,webkit`, Chromium alone in CI because WebKit needs system libraries every job would have to install. The pass the theme deliberately defers to the moment the reader stops is measured in a phase of its own and reported, never failed — that one is the contract working. Measured across the three engines on Status → Overview, which rebuilds 12 tables inside one 6.6-second scroll: no re-decision, no drift, no shift, on any of them.


### Changed

- **On a luci-base missing something the client router calls, the theme falls back to ordinary full-page navigation instead of a half-working client one.** `fs-router` looks up the twelve surfaces it uses — `L.require`, `L.Class`, `L.dom.content`, the five `L.env` keys a navigation re-points, `L.Poll`'s queue and start/stop, both interceptor registries, and the four `ui` methods — before it wires a single listener, and on a miss it logs which name is gone and returns. The page is then the server-dispatched interface the theme was before the router existed: every link a full load, nothing else lost. The live coupling registry asks whether those surfaces still *behave* as assumed, which is the deeper question, but it only ever runs against the two userlands this repo owns; a fork, a backport or a distribution that trims `luci.js` is a luci-base nobody here can run, and there the first symptom used to be a click that opened nothing — the interception ran, the swap threw halfway, and the reader was left on a page the theme had half torn down.
- **The Log out icon points the way out.** Its arrow ran leftwards, into a doorway on the right — the glyph for signing IN. Mirrored about the centre of its 24x24 box, so the doorway is on the left and the arrow leaves through it; every path is the same path reflected, with the arc sweeps flipped to match, so no stroke, radius or metric changed.

- **The live gates take about a tenth of the time, and say what they left out.** They opened every leaf of the menu on all four containers, which on a router with a couple of `luci-app-*` installed is 169 paths each and over an hour of wall clock — long enough that the honest description of the suite was "the thing nobody runs before pushing". Three cuts, none of which changes what a finding means. `call` and `function` nodes are not pages: 105 of those 169 leaves are RPC endpoints an app registers for its own JS, and opening one answers JSON into an empty `#view`, so `menuPaths()` now returns the leaves that render and are titled (169 → 52). A page is then classified by what it is MADE OF — data table, config table, form, tabs, editor, svg, file input — and one representative of each shape is measured, because the theme does not know what a page is about, only what it is built from (52 → 31). And the default is the OpenWrt pair rather than all four: it covers both package managers and both release lines, while ImmortalWrt is the same luci-base under a different brand. The structural gates now also run their routers concurrently; `scroll-jank` stays sequential, because frame pacing is its subject. Measured: `live-audit` on one router 6m40s → 3m35s, the whole of `npm run live` 11m35s. What keeps it honest: every path the baseline names and every page a field report came from is measured whatever its shape, every dropped page is printed with the page standing in for it, a narrowed run may not rewrite the baseline, and `npm run live -- --all --pages-all` — which `docs/releasing.md` now requires before a tag — takes the four routers and every page.
- **`live-audit --update` unions into the baseline instead of replacing a router's set.** That file is a union across platforms by design, and a run only sees the apps the machine it ran on installs: rewriting a router's entries from one machine deleted every finding belonging to mwan3, acme and the dashboard — 256 signatures — which the next CI run would have reported as new. A green run producing a red one is the worst shape a ratchet can take. Removing entries is now `--prune`, the deliberate act of a maintainer who has read the "no longer reproduce" list.
- **A gate for the jump a poll tick can produce, reproduced on purpose rather than sampled for.** luci-base's poll does not append a row to a data table, it REPLACES the table, and the replacement carries none of the marks the fit pass stamps: for the moment between landing and being answered it is a full-width table, at 390px several screens taller than the card stack it is about to become. `theme/30-tables.css` holds such a table out of the flow, which is what stopped the Обзор jumping — but nothing proved it kept doing so, and the state cannot be sampled: it lasts a microtask, and with the rule removed a per-frame sampler saw 0 of 108 frames while the page grew by 269px. `tools/table-tick.mjs` performs the tick instead — rows out, rows back in, marks stripped, then a layout forced the way an app reading a width right after rendering forces it — and fails if the table was laid out unanswered. Measured with the rule removed: 613px on Обзор at 390px and 817px on Processes, which is the 612px the field report described; 0 with it in place. `tools/table-contract.mjs` holds the other half statically: it derives the roots fs-select scans from the JS and fails if the stylesheet's rule does not name each of them, or is not guarded on `:root[data-fs-fit]` — a root added to the JS alone is a table nothing protects.
- **Safari and the iPhone keep the reader's place now, like every other browser.** A poll tick changes the height of things above the reader, and Chromium and Firefox quietly compensate the scroll offset so the page does not move under them — scroll anchoring, which WebKit has never implemented. On Safari and on iOS the same tick therefore moved the page, which is what "the Overview jitters" was; it was reported from those two while the same router looked still in Chrome. `fs-fit.js` now does that job where the platform does not (`CSS.supports('overflow-anchor', 'auto')` decides, never a browser name, because doing it where the engine already does means two corrections and a jump the other way): a reference element is taken at the top of the content while the page is still, carried with the offset it was taken at, and the scroll is corrected by whatever the next mutation moved it. Measured with the engine's anchoring suppressed: 120px of growth above the reader moved the page 120px before, 0px after — in both layouts, on chromium and firefox, at 390 and 1440. Three things it deliberately does not do: correct while the reader is scrolling (the compensation is for a page being read, and a correction inside a flick is itself a jump), anchor on a data table (the fit pass falsifies its layout inside one pass, which is why the stylesheet excludes it from the engine's anchoring too), or correct more than one viewport's worth — a view that replaced its whole subtree is not a tick, and jumping there is worse than staying put.

### Fixed

- **A page can no longer render with no tables on it and say nothing.** `theme/30-tables.css` holds an unanswered data table out of the layout until something marks it `.fs-fitted`, and that rule was armed from fs-fit.js — while the only code that ever writes `.fs-fitted` is in fs-select.js, which the footer requires SEPARATELY, with no dependency edge between the two. A document that loaded one and not the other — a failed fetch, a parse error, a throw in fs-select's own init — armed a rule nobody could clear, and Status, Leases, Processes and Wireless rendered with no tables at all, no empty state, no message. The arming moved to the module that does the clearing, one line before it registers. Proved by refusing to serve fs-select.js: 10 tables, 0 hidden, the rule not armed at all, where before it was armed and every one of them was `display: none`. The same registration also stopped bundling five independent passes into one callback — fs-fit catches per registered fitter, so a throw in the first (which walks third-party markup, the shape most likely to surprise it) took the other four with it.

- **A table that stops needing its remedy gets it lifted.** The decision cache asks "does this still fit?" of a table that is already wearing its answer, and every answer makes a table fit by construction — a card is a pile of flex rows, `.fs-drop-xs` has hidden the expendable columns, a broken column shreds. So the question could only ever come back "yes", and a remedy applied once was permanent for as long as the room and the column count held still: one station with a long hostname makes Associated Stations drop its `hide-xs` columns, and those columns stayed hidden after that station left, on a screen with room to spare. The re-decision is now asked for by the content instead — a remedied table whose row count has gone DOWN has lost something, and losing something is the only way it can stop needing the remedy. Rows are counted from the tree, so nothing is measured to ask. Verified against a table forced to card by an injected long row: carded when the row arrived, a plain table again when it left.

- **Nothing reads layout in the frame loop that decides whether the reader is scrolling.** `scrollTop()` is what every pass consults before it dares to measure, and it probed `scrollHeight`/`clientHeight` on every frame for as long as the page moved — a forced synchronous layout per frame, in the one path the rest of the file is arranged to keep clear, and a poll tick lands as a microtask that dirties layout just before it. It ran on a plain tap, too: `touchstart` starts the sampler, so a tap on a button bought ~24 of them. Which element scrolls cannot change without the room changing, so the verdict is cached against the resize counter and the offset is then read straight from the scroller.

- **A hidden tab stops calling the router.** The poll was already paused on `visibilitychange`, which is most of the traffic — but a view is free to run a plain `setInterval` of its own (luci-app-podkop's log tailer does), and those kept hammering ubus in a background tab for as long as it stayed open. The registry that navigation already used to clear them now pauses them: cleared on hide, re-armed on show with the same callback and period. Measured with a 250 ms timer: 7 ticks in 2 s visible, 0 in 3 s hidden, 7 again in 2 s after the tab came back. A paused timer keeps the id its caller was handed: re-arming it under a fresh one left the view holding a dead number, so a poller it stops itself — a log tailer's stop button, a teardown — could no longer be stopped, and ran until the next navigation swept it. And it stays in the registry that sweep reads, armed on nothing, instead of waiting in a private list beside it: a tab hidden across a click used to hand the previous page's timers back on the way in, for a page that had already been replaced. `spa-parity` now hides and shows the tab around every navigation it compares, and fails on an interval left armed in a hidden tab or a registry that came back a different size.

- **A stylesheet that fills itself after it lands is fenced like any other.** `insertRule()` produces no mutation record of any kind, so an app that appends an empty `<style>` and fills it later — lazily, on first hover, from a `.then()` — was judged empty, found not invasive, and never looked at again unless another sheet happened to be added afterwards. Measured with `* { padding: 0 !important }` inserted that way: the sidebar's 20px padding went to 0 and the sheet stayed unlayered and unfenced for the life of the document, which also turned every navigation into a full load. One deferred look per such element, and nothing at all in the ordinary case where a `<style>` arrives with its rules in it.

- **The colour probe cannot be answered for by somebody else's stylesheet.** The Appearance axes resolve `color-mix()` and relative colour by writing the expression onto a hidden element and reading it back, and that element was a plain `<span>` with a plain inline style — while the theme's other probe declares every property `!important` for exactly this reason (issue #19): it is an unmarked element in a document shared with `luci-app-*`, the sheet fence deliberately does not spare it, and an app's unlayered `* { color: … !important }` outranks a layer and an inline style alike. The reading is written into the hex field, painted into the swatch and graded for contrast, so a stolen answer became the admin's saved axis on the next confirm. Proved with a hostile `* { color: … !important }` in the document: the probe reads its own colour, before and after.

- **A table judged mid-scroll is judged against its column, not the window.** For a slot nobody has measured yet — and every navigation makes fresh slots — the mid-scroll pass has to answer without reading layout, and it compared `window.innerWidth` against the cramped threshold. In the sidebar layout those differ by the sidebar: an 800px window whose content column is 520px cleared the threshold, so the table stayed unstacked at full natural width and was clipped by `.fs-main { overflow-x: clip }` until the reader held still. The width now comes from `fs-chrome`, which already memoises the shell's geometry against the density attribute — still no layout read. That width is now the same arithmetic `fitShell()` folds the sidebar on, in one function instead of two copies that had already drifted apart twice: `--fs-content-pad` is one side's gutter and `shellGeometry()` already doubles it, so subtracting it again lost 56px of column, and the top-BAR layout carries no `data-narrow` — `fitShell()` removes it on the way out — so a 224px sidebar went on coming off a window that has none. On a 900px window in the bar layout the model said 564 where the column is 844, i.e. under the cramped threshold: cards for a table with room to spare, un-carded a moment later when the scroll stopped. And the gutter is now MEASURED off the column rather than read off `--fs-content-pad`: `theme/20-shell.css` re-paddings `.fs-content` to 16px a side below 767px while the token stays 28, so the model was 24px short on every phone width — the same trap the alert-message rule under that media query carries a paragraph about, repeated in the JS. The breakpoint itself stays out of the JS, where a copied width literal is exactly what these reads exist to avoid. It also knows where the column stops growing: `.fs-content` is capped at `--fs-content-max` with the surplus becoming margin, so above roughly a 1500px window the model answered ~2280 for a column that is 1224 wide — true of nothing any caller asks today, both being lower-bound tests, and exactly the term the next caller would inherit without being told. Both that gutter and the window's own width are read in ONE place — from a fitter, which never runs during a flick — and everything after it, including the mid-scroll answer, reads what was stored: `clientWidth` is a layout read and `getComputedStyle` resolves style, and neither belongs on the path this export exists to keep free of them. Held by a unit table over every combination of layout, rail and width, and checked against the real box on a stand: `live-audit` now compares the model with `.fs-content` on every page at every width it visits, which is what found the gutter — 1800 findings at 320, 390 and 568 — and reports none after it. The same gate now also ENTERS one width instead of only resizing into it: every measurement after the first was taken on a page already laid out, fitted and corrected by the resize itself, which is exactly the event that hides an arrival fault — the Processes table above was invisible to all six widths and is caught by the arrival at 768 on every run. One extra page load per page, signed `768a` so an arrival-only fault cannot hide behind the identical resize signature — and it records ONLY what the resize at that width did not already say: a fault both passes see is one fault, and the first CI run after this landed reported 80 copies of findings the resize at 768 had already made, every one on a third-party widget and none of them reproducible on a machine that does not install that app.

- **The router can take back its verdict that the session ended.** When a `session.access` reply or an HTTP 403 says the session is gone, the client router turns itself off and hands every later click to the browser as a full load, which lands on the login form — right, and it was a one-way latch. An interceptor is handed a reply only once the transport succeeded and the body parsed (luci-base rejects before that), so a missing frame is not a network flap — but it is a captive portal's page, a proxy's error body, one truncated reply, and any of those took client navigation off for the rest of the document while the session was alive throughout, explained by a single console line. A `session.access` that answers `access: true` proves the sid is live, so it now counts as evidence the other way; if the session really has ended none arrives, because every call carries the same dead sid. Which reply means what was measured on all four stands rather than assumed, and the assumption would have been wrong: a dead sid does not make that probe FAIL — it answers `[0, {access:false}]` with HTTP 200 and no error frame (the `-32002` lands on the ordinary call that made luci-base fire the probe). Reading "the reply parsed" as "the session is back" would therefore have cleared a verdict with the very probe that confirms it. `access: false` moves the verdict in neither direction, because an ACL denial for a restricted user looks exactly the same — which is also why it may not expire a session. A frame that is not JSON-RPC 2.0 is no longer read as an expired session at all: it says the reply is malformed, not that the session ended.

- **A data table no longer arrives past the edge of its column.** Reported on Status → Processes: the table renders wider than the page and its right-hand columns are cut off, with no scrollbar and nothing to say a column is missing. `theme/30-tables.css` holds a data table out of the layout until the fit pass answers for it — and the first pass over a fresh table therefore measured a `display: none` box, read `scrollWidth: 0`, found that 0 overflows nothing and cached "no remedy" against the slot. The table then appeared at its natural width: 777px inside a 712px column at 768px of window, clipped by `.fs-main { overflow-x: clip }`. A second pass about 60 ms later usually fixed it, which is why this reached a user instead of a gate — that pass only exists if something mutates `#view` again, and Processes renders once and stands still. A zero measurement is now no answer at all: the gate is lifted so the next frame can see the table, one frame is asked for, and nothing is written to the slot. Measured on all four stands, entering the page directly at 768px: 2 of 8 arrivals on 0.13.1, 0 of 12 after the fix; and one mutation of any kind — a poll tick, a resize — always fixed it, which is what hid it.

- **`container-name: fs-map` retired.** No `@container fs-map` query has existed since the ones it was written for were deleted, and a name in the vocabulary comment above it reads as an established seam — the next rule that wanted the form's column would have been written against a container the sheet does not publish. The containment on `.cbi-map` stays: it is what makes `fs-content` resolve to the form's own column rather than to `#view`.

- **A tab left in the background no longer makes the page poll faster every time you come back to it.** The hidden-tab pause swept LuCI's own 1 s tick along with the view timers, and gave it back on an id `L.Poll` had never heard of — after which `L.Poll.start()` armed a second tick, because `active()` had nothing to see. Measured on the stand: 3 poll steps per 3 s before, **9 after two hide/show cycles**, with three 1 s intervals holding `Poll.step`; 3 and one interval with the tick skipped. Only a client navigation swept the orphans up, so it was invisible on a page you click away from and unbounded on a Status page you keep returning to. Which id belongs to LuCI is now derived in one place for both the pause and the navigation sweep, and when it cannot be told apart from a view's timer, nothing is paused at all.

- **A fitter that throws the first time it runs no longer takes the fitters registered after it.** `fit.add()` ran the new fitter bare while every later run went through the pass loop's `try`/`catch`, so a throw during registration propagated out of the theme's init and the remaining passes were never registered — with the "an unanswered table takes no room" rule already armed, that is a page whose data tables are `display: none` for good. The registration run is now caught like any other, and the guarantee is pinned by a unit test that registers a throwing fitter and a working one behind it.

- **Which element the layout scrolls is read from the stylesheet, not guessed from the content.** The answer was memoised against a stamp that only moves when a WIDTH does, while the test behind it — "does this element overflow" — changes with content height, so a page that grew after the verdict was cached kept the stale answer, and `applyAnchor()` asked the same question a second time, uncached, so the two could disagree inside one frame. Both now read the computed `overflow-y` of the content column, which is exactly what `theme/20-shell.css` decides and needs no viewport literal copied into JS. (The consequence the review supposed — every mid-scroll guard inert — does not follow: the motion listeners are capture-phase, so an inner scroll still reaches them; measured on the stand, the guard held up both before and after.)

- **The rail flyout and the search overlay fade in again.** `@keyframes fs-fade` was deleted together with the poll's `.fade-in` rule in 0.13.1, but the two chrome surfaces that ride it were not — and an unresolvable `animation-name` is dropped in silence, so both simply appeared. The keyframes are back beside the theme's other private one, with the note that its riders are one-shot surfaces, which is why the 4px rise is right there and was wrong on a class the poll rewrites once a second.

- **CI runs the same gate set the local suite runs, and no job can hang for six hours any more.** Four gates were enforced only by somebody remembering to run the whole suite locally: `table-contract` and `page-modules` statically — the first fails when the "an unanswered data table takes no room" rule stops naming a root `fs-select` scans, the second when the page-module map names a page that no longer exists, and each of those renders a page with something missing and says nothing about it — and `table-tick` and `scroll-anchor` live, which are the two faults a screenshot cannot show: a replaced table laid out before anything answered for it, and the page moving under the reader on an engine with no scroll anchoring of its own. The live pair costs 2m16s on the two routers (23s and 113s), because both inherit the page-shape reduction the other live gates already had — CI was never walking the whole menu, it was missing gates. Every job also carries a `timeout-minutes` now, and every network install runs under `tools/ci-retry.sh` with a deadline of its own: the default job timeout is six hours and a hung step is not a failed one, which is how an apt mirror and two playwright downloads stalled three jobs of this very tag for 68, 68 and 17 minutes while GitHub reported everything operational, with nothing retrying them because nothing had failed. Six minutes a try for apt, seven for playwright, three tries, so a stall is a retry a few minutes in rather than a release blocked behind a download. Each attempt is a process GROUP: `timeout` signals only the child it started, so killing `playwright install --with-deps` left the `apt-get` under it alive and holding `/var/lib/apt/lists/lock` — measured, with attempts 2 and 3 dying in seconds on that lock and the retry proving nothing. Running them there also taught the quiet half of `scroll-anchor` what a page standing still looks like: it counts a correction the theme makes mid-flick as a fault, and the theme waits 400 ms of a motionless offset before it decides the reader has stopped. Its scripted flick moved 160 px a step from wherever the page happened to be, which at 1440 — where the Overview has 1582 px of room — reached the bottom in three steps and then assigned the same offset for the rest of the half-cycle. Assigning a scrollTop that is already current fires no scroll event, so the theme rightly concluded nobody was scrolling and put the two pads' 240 px back, and the gate called its own contract a jump. The flick now travels inside the page — a margin at each end, from the middle, a step sized to fit — and a step whose offset did not move for 400 ms, or which the runner itself took that long over, is excluded from the verdict, counted and printed. And apt is now asked for as little as possible, because retrying a stalled apt is still waiting for a stalled apt — a run spent its whole 20-minute budget doing that: `gettext` is installed only when the image lacks it, and the browser comes off Playwright's CDN and is then LAUNCHED, with apt reached only if the launch fails.

### Performance

- **19.7 KB less on every page the router serves.** Three measured cuts, none of them a change to what the theme looks like. The app icon is ONE raster instead of three, quantised to a 32-colour palette: 25.9 KB → 4.6 KB, because the picture is a flat background, one ink colour and the ramp between them, so RGBA was the wrong encoding — every browser that installs a page picks the largest icon and downscales, and iOS reads the `apple-touch-icon` link, which now points at the same file. The two page modules are no longer `require`d on every page: 15.2 KB of terser output that only System → System and Status → Overview have any use for, now loaded when `body[data-page]` says the page is theirs. And naming the hairline and the field transition turned 80 longhand declarations into two tokens, −1.5 KB of stylesheet, with a computed-style diff over the whole gallery showing 0 of 2900 elements changed across four palette × mode combinations. A cold visit downloads 122.8 KB of CSS and 68.8 KB of JS where it downloaded 124.3 and 84.0; the flash cost falls by the 21.8 KB of icon as well. `tools/size-budget.mjs` now budgets the cold-page set separately from the flash set, because they are different numbers and only one of them travels over the link.

## [0.13.1] — 2026-08-17

### Fixed

- **The message catalogue names the lines the strings are actually on.** A refresh had been taken against a tree that still carried a function deleted in the same change, so `Expand menu`/`Collapse menu` pointed 8 lines past where they live — a translator following the reference lands in the wrong function. Regenerated; the two references now read `fs-chrome.js:415`.

- **The Overview stops jumping down by a fixed distance every five seconds.** Reported from Safari on both a phone and a laptop, against a live router: the page stepped downwards once per poll tick, hardest while scrolling. Bisected on that router by halving the theme itself — a stock theme on the same page is still, so it was ours; with the theme's stylesheet withdrawn the page was still, so it was CSS and not the JS; with the sheet cut to its cascade layers, tokens+base+theme was still and the page layer jumped; and inside the page layer it came down to a single declaration on the Overview's port cards. `container-type: inline-size; container-name: fs-port` had been left behind when the two `@container fs-port` queries it existed for were deleted (the flex wrap below them replaced their pixel threshold) — so it named a container nothing asked about, and it was not free: the poll rebuilds those cards once a tick, a freshly built size-contained box is laid out before its containment resolves, and everything below it moved by the same amount every time. Removed. A container query here in future belongs on a wrapper the poll does not replace, never on the card.

- **A table that has outgrown its column is re-judged instead of being clipped.** The decision a table gets is cached against the room it was measured in and its column count, and neither of those changes when a poll tick puts LONGER VALUES into the same columns — so a table that fitted a second ago kept a "fits" answer it no longer deserved, and `.fs-main { overflow-x: clip }` quietly cut the surplus off. Measured on a live router at 900px: `status_leases6` stood 1000px wide in an 810px column and `wifi_assoclist_table` 896px, both plain tables, columns simply missing with nothing to say so; after the change all three tables measure 808px in the 810px they have. The cache now also asks whether the table still fits, which the pass has the layout for anyway.

- **A pause in a slow scroll is no longer mistaken for the end of it.** Work put off during a scroll runs once the offset has held still, and the wait was 200ms — shorter than the pauses a reader leaves between one movement and the next. The deferred pass then landed mid-gesture: every table stripped of its marks, measured, and marked again, i.e. a full relayout of a page that is visibly moving. Measured on a stand with that motion imitated (a slow rock at the tables, 60 frames, summing the error between the movement asked for and the movement made): 137-256px of roughness with every twentieth frame off by 40px at 200ms, and 59px — one pixel of rounding per frame, the same as switching the fitters off entirely — at 250ms and above. The wait is 400ms.

- **The page stops shaking under a finger on a phone.** Reported from an iPhone against a remote router, where the Overview was "unusable"; a stock theme on the same router, the same page and the same poll scrolls smoothly, and that comparison is what eventually named the cause. It was not one bug but four, and three of them were only visible on the device — the laptop's headless WebKit reproduces none of them:

  *Nothing may read layout while the reader scrolls.* A poll tick woke the fitters once a second, and each of them asked the engine a question — `roomFor()` per table is a forced synchronous layout of the whole page — in the middle of a flick. iOS holds the main thread back during momentum scrolling precisely to keep the frame rate, and this walked straight into it; a stock theme has no JS in that path at all. A pass that happens mid-scroll now only WRITES: a fresh table gets the answer its slot already has, nothing is measured, the chrome's own fit is skipped outright, and everything deferred runs when the scrolling stops. Measured over 25 s of scrolling with the poll running: the worst frame gap went from 70 ms to 49 ms and gaps over 50 ms from three to none.

  *A fresh table inherits the answer of the one it replaced.* The poll replaces these tables rather than updating them, so each tick handed the fitter an unmarked element that was laid out full-width — at 390px, several screens taller than the card stack it was about to become. The answer is now kept on the SLOT (the section frame, which survives a tick) rather than on the element, keyed by columns and room; row count is deliberately not part of it, because a lease list gains and loses a row on almost every tick and that made the cache miss every time.

  *An unanswered table takes no room at all.* Applying the answer first is not enough on its own: an app that reads a width right after rendering forces layout before the theme's MutationObserver can run. So a data table waits outside the layout until it carries `.fs-fitted`, under a rule guarded by `:root[data-fs-fit]` — an attribute this theme's own JS writes at module eval, so a document where that JS never ran shows every table exactly as before.

  *The fade the poll re-triggers no longer moves anything.* `luci-mod-status` re-marks every section — and the wrapper around all of them — with `fade-in` on each tick, and this theme's animation for that class slid the box 4px as it faded. Once a second, on the whole content column. It is opacity only now; opacity is composited and takes no part in layout.

- **Scroll anchoring, on engines that have none.** A poll changing the height of a section above the reader moves everything below it, and an engine with scroll anchoring absorbs that by moving the scroll offset instead — WebKit has none, and it is every browser on iOS. The theme now measures the drift of a reference that survives a tick (the section frame the viewport's top edge crosses) and gives it back. It watches the first three mutations without touching anything: if the reference held still the engine anchors and nothing of ours may move the offset for the life of the document. That order is the whole safety of it — an earlier version corrected from the first tick and, on Chromium, landed a correction on top of the engine's own, which measured 10 movements up to 1616px against 0 without it.

- **The shell is sized in `svh`, not `dvh`.** `dvh` is defined to track the viewport as browser UI comes and goes, and on iOS the URL bar slides continuously while the user scrolls — so a shell keyed on it is re-laid-out on every frame of that animation. `svh` is the height with the UI shown and does not move while the UI does, which is also the right value for a floor: the shell must be at least one screenful with the bar visible, and nothing needs re-measuring when the bar hides.

- **A checkbox and a radio are 24px targets, and nothing around them moved.** WCAG 2.2 SC 2.5.8 lets an undersized target pass on spacing — 24px centre to centre — and a 16px tick box has always relied on that. It holds while the theme decides the layout and stops holding the moment a third-party app lays out its own rows: CI's luci-app-filemanager listing put this checkbox and a file link inside the 24px and the page gate reported both, on a router where the same page here spaces its checkboxes 42-43px apart. A target that passes only because of what someone else's markup happens to do is not a target that passes. The element is now 24px (`max(24px, --box)`, so the Large density never shrinks it) with the drawing still `--box` and centred inside it by `inset: 0; margin: auto` — direction-agnostic, unlike the translate pair it replaces. The extra area is pulled back out of the flow with a negative margin, because the obvious version costs a page its layout: grown outright, filemanager's rows went 42px → 51px, i.e. a third-party page redesigned by a theme's accessibility fix; with the margin they are 43px against 42px and the target still answers a hit test at its centre.


- **A development deploy can no longer be invisible to the device under test.** Every asset is versioned with `?v={{ pkgs_update_time }}`, which luci-base derives from the mtime of the package database — installing a package moves it, `scp`-ing files over an existing install does not. So a dev deploy left every URL identical while the bytes underneath changed, and a browser was entitled to keep serving what it had. That is not a theory: an afternoon of "still shaking" reports from a phone were taken against a stylesheet several deploys old, which made two correct fixes look like failures and sent the hunt down a wrong branch twice. `dev-sync.sh` now touches the package database, which is exactly what an install would have done to it, so the next page carries a new `?v=` for everything. Router-only and dev-only; nothing in the package does this.

- **The page stops juddering while you scroll it on a phone.** Every browser on iOS grows and shrinks the viewport height as the URL bar slides away and comes back, and each step of that animation is a resize the theme's fit engine treated as a reason to re-measure everything. Simulated on a 390px viewport — twenty height-only steps, the width never touched — the fitters rewrote **1054** class attributes, each one a forced synchronous layout of a page the reader is scrolling; the same run now costs **0**, against a control of 232 that is the Overview's own poll updating its meters. Nothing a fitter asks is about height: `roomFor()`/`overflows()` compare a table against its column, `fitChrome()` asks whether the menu fits beside the brand, and the one case that looks like a counter-example is not one — a vertical scrollbar appearing takes width from the content box, so the observer still sees it. The `ResizeObserver` and the menu's own resize listener therefore act on a change of width and ignore a change of height. Reported from an iPhone, where Overview was the worst of it.

- **A superseded Back no longer scrolls the page the user asked for instead.** The staged swap moved the scroll replay from the popstate handler to the commit, and with it the saved offset moved into a module variable — which outlives the navigation that set it. Sequence: Back sets the offset, the user clicks a menu link before that render commits, and the clicked page is scrolled to the Back target's offset under a generation check that passes because it is the newer one's. The offset is now taken out of the slot at the top of `navigate()`, so it belongs to the navigation that claimed it and a supersession discards it with everything else. Clearing it on the superseded path would have been wrong for the same reason it looks right: a second Back may legitimately have parked its own offset there by then. Reported in review.

- **An app's own stylesheet is no longer stripped off the page you are still reading.** Sheet scoping has to run before the staged render — a view must not measure itself through a sheet that does not own its page — but it also disables every sheet owned by another page, and during the staging window the page on screen IS another page. On a cold route that is the 600-1800 ms this design exists to fill, spent watching an app page lose its own CSS before it goes away. The scoping now runs in two halves: the incoming page's sheets are enabled before the render, the departing page keeps what it owns until the swap takes it off screen. `body[data-page]` cannot be split the same way and is not — page-scoped CSS is keyed on it, so a staged render under the wrong value measures itself through the wrong rules; what that costs is now stated where it happens rather than claimed away. Reported in review, along with three stale comments and a catalogue whose source references were generated before the footer line was withdrawn.

## [0.13.0] — 2026-08-16

### Changed

- **A document the router could not have rendered is one it no longer navigates away from.** A `call`, `cbi`, `function` or foreign `template` page may carry inline scripts and timers set before this module was evaluated, so the interval hook never saw them and no teardown of ours can retire them — only the document's death does. `wireRouter()` now asks whether the page it booted on resolves to a node the theme can serve, and stays out of the way when it does not. The test is deliberately narrower than "did the path resolve": a path the tree does not know is a wildcard URL such as `admin/network/wireless/radio0.network1`, and refusing to wire there would switch the router off for the whole document on some of the most-used pages in LuCI. On the stands it is a no-op today, which is the point — of 243 menu nodes the 110 `call` and 8 `function` ones answer with JSON or a redirect and never render this theme, and the single `template` node is the Overview, which the router does serve.

- **Elements the router removes by hand are discarded the way luci-base discards them.** `dom.data()` does not live on the element: luci.js keeps it in `dom.registry` keyed by a `data-idref` attribute, and the only thing that ever deletes an entry is `dom.content()`. `#view` was never affected — the incoming view's own `dom.content()` reaps the outgoing page — but the siblings a template emits next to it and the runtime notification banners are swept by the router, and a plain `remove()` leaves their entries, and through them the elements and any class instance stored on them, reachable for the life of the document. They now go through a helper that moves the element into a detached container and calls `dom.content(bin, null)`, which reaps the element's own entry as well as its descendants' — public API only, with today's behaviour as the fallback if that surface ever moves. Measured before writing it: nothing the sweeps remove carries a `data-idref` on the stands (banners 0, siblings 0) and the registry does not grow across laps (83 entries after the first lap of four pages, 83 after the third), so this closes the class rather than fixes a leak that is visible today.

- **The incoming page is rendered off screen and swapped in when it is ready.** A client navigation used to empty `#view` at the click, paint luci-base's "Loading view…" spinner and let the incoming view render into the live page — so the reader watched an empty page for as long as the module and its first RPC took (measured at 600 ms latency: 1800 ms of nothing on a first visit), and a superseded render could not be stopped, which is why the router carried three mechanisms to repair the damage afterwards. It now renders into a `#view` of its own inside a hidden stage placed first in tree order, which is what LuCI's own chain resolves at paint time, and swaps the nodes into the live `#view` when the render completes. The stage is `visibility: hidden; height: 0` and never `display: none` — the realtime graphs size themselves from `#view.offsetWidth` inside `render()`. The swap moves the children rather than the element, because this theme binds observers to `#view` itself (`fs-fit`, `fs-appearance`) and replacing it would leave them watching a detached node, i.e. the fitters would silently stop. Renders are serialized: a navigation waits for the previous one to finish before it stages anything, so a chain that is superseded paints into its own stage, which is then dropped unswapped. That retires the paint-time generation guard on `prototype.render`, the stale-render repair and the cold-route spinner — about 80 lines of mechanism and the double-render class of bug they contained. Completion is observed by a MutationObserver rather than assumed, and a render that has not finished in 15 s is treated as a failure, not a completion, because committing a spinner would let the still-running chain paint into a later navigation's stage. Measured against the previous shape on the same stand, six pages, three runs each: warm median 136 ms before and 142 ms after, cold 197 ms before and 196 ms after — the change is not about speed, it is that the page stays readable and three repair mechanisms could be deleted. Back keeps its scroll under the staged swap too: the replay starts at the commit rather than at the traversal, because while the incoming page renders off screen the outgoing one is still on it, and the height that satisfies "tall enough for the saved offset" can be the page being left — measured in the top layout, parked at 386, restored to 386 while the old page was up, then clamped to 197 when the swap put a shorter page in its place. Verified after the fix: 411 restored to 411 in the top layout, 370 to 370 in the sidebar.

- **A navigation that outlives 150 ms says so.** With the outgoing page left on screen, a cold route would otherwise look like a click that did nothing. `#fs-nav-progress` is a two-pixel hairline at the top of the content area; below the threshold it never appears, so a warm click cannot flash it, and overlapping navigations share one bar through a counter. It animates `transform` and `opacity` only, so it cannot cost the render it reports on, and `prefers-reduced-motion` keeps the bar and drops the animation.

- **The package is 7.4 KB smaller, and every page the router serves is 7 KB smaller.** `strip-templates.sh` took only `{# … #}` template comments out of the shipped `.ut` files; the `/* … */` code comments — ucode inside `{% … %}`, JavaScript inside an inline `<script>`, CSS inside an inline `<style>` — stayed, on the argument that removing them safely needs a lexer that knows ucode strings. That argument is right about the general case and wrong about this one: the rule that ships now is not "remove `/* … */`" but "remove a comment that owns its lines", and for that to eat live code a string literal would have to span lines *and* contain a line that is nothing but a comment. Measured across every template here, 18362 of 18362 comment bytes are whole-line, none are inline, and no multi-line template literal contains a line-leading `/*`; anything that does not fit the rule is left in place and counted, which is what happens to the one real case in the tree, a glob whose `/*` sits inside a string. 63 KB of templates become 21 KB, the compressed package goes from 72.4 KB to 65.2 KB, and since uhttpd serves `/www` uncompressed the head of every page loses about 7 KB. Verified on a live router: the pages the stripped templates serve are byte-identical to the ones the source templates serve once the comments are removed from both.

- **`fs-version.js` stops exporting two names nobody imports.** `VERSION` (the bare string) and `isReal()` had no caller anywhere in the theme or the templates — `label()` is what both readers want, and it is the single place that decides how a dev build names itself. An export nobody imports is a promise to keep a shape stable, for nothing.

- **The theme no longer names itself in the footer.** The line added in 0.12.8 put `Footstrap v<version>`, linked to the project, beside LuCI's and the distribution's own links — the sentence is about what renders the page, and two of the three components already linked to where they live. The upstream maintainer does not want a theme advertising itself there, and that is their call to make about their footer: `nameThemeInFooter()`, its call site and the `fs-version` dependency it pulled into `fs-chrome.js` are gone, and the footer is again exactly what `partials/footer.ut` emits. The Appearance tab still prints the installed version, which is where a user looks for it and which needs no link. The footer's leading stays as it was corrected in the same release — `max(26px, calc(var(--fs-type) * 2))` — because that is about the Density axis and LuCI's own footer text, not about the line that was withdrawn.


### Fixed

- **A click after the session expired now lands on the login form instead of browsing on through a dead session.** luci-base answers an expired session with `notifySessionExpiry()`: `Poll.stop()` plus a modal whose only button reloads, which the dispatcher turns into the login page. Every navigation of ours does the opposite of both halves — `ui.hideModal()` and `Poll.stop()` + `start()` — so the first click after the session died dismissed luci-base's own warning and carried on. Measured on the stand: kill the session from inside the document, let one rpc reject (`SessionError`, the modal up, polling stopped), then click a menu link — the router swapped the view, the modal was gone, and the page sat on "Loading view…" with every call behind it failing; only a reload reached a login form. The router now learns the session is gone from luci-base's own two decision points, through the documented interceptor APIs — a `403` carrying `X-LuCI-Login-Required: yes`, and the `session.access` probe upstream fires after a `-32002` when that probe's frame is the one `rpc.js` rejects on — and from then on claims no navigation, so the next click is a real one. An `access: false` answer is deliberately not treated as expiry: the probe is declared `expect: { access: true }`, so a `false` resolves rather than rejects and luci-base itself carries on; treating it as a dead session would drop a restricted user out of the client router for the rest of the document over a permission they do not have. Neither interceptor may throw — luci-base runs both through `Promise.all(…).catch(req.reject)`, where an exception would reject the caller's own request — so both bodies are wrapped. The flag is never reset, and a tab returning from the background no longer restarts a poll the session cannot answer. `tools/upstream-contract.mjs` grew an `expiry-signals` probe for the day upstream renames any of it.

- **A page whose section is read-only but whose own ACL is writable keeps its Save & Apply on a click.** `nodespec.readonly` drives `L.hasViewPermission()`, so the client has to reach the same answer the dispatcher does — and the dispatcher collects `depends.acl` from every node on the path into one list and asks `check_acl_depends()` once, which answers writable as soon as **any** group in that list grants write. A page is therefore read-only only when *every* acl-bearing node on its path is, not when one of them is, and the fold was the wrong operator: a leaf declaring a writable acl of its own re-opens a path that runs through a read-only section. Verified live rather than argued — with `admin/status/logs` (read-only `luci-mod-status-logs`) given a child carrying a writable acl, a full load reported `nodespec.readonly` false while the client said true, i.e. a Save & Apply the server allows, taken away by a click. Nodes without `depends.acl` are skipped, because the dispatcher contributes nothing for them and the `readonly` flag alone cannot tell "gated and writable" from "not gated"; `/admin/menu` serves both fields (66 of 243 nodes carry an acl on the stand), and a new `menu-acl-shape` probe in `tools/upstream-contract.mjs` says so if that ever stops being true. A walk of the whole menu comparing the server's stamp against the old and the new fold agrees on all 110 comparable pages of an unmodified stand; only the constructed case separates them.

## [0.12.9] — 2026-08-16

### Fixed

- **The page no longer jumps a screenful up and back while you scroll a polled page.** `fitTables()` decides a data table's tier by taking its marks off and measuring it un-stacked (fs-fit rule 1: a stacked table is a pile of flex rows and always "fits"), and the measurement forces layout — so for the length of that pass the document really is laid out with a table several screens taller than the one on screen. Scroll anchoring then does its job on a lie: it re-picks the node it keeps still whenever the offset changes for another reason, which while you are scrolling is every frame, so the pick can land inside a table in the state the fitter is about to undo, and the next frame it "corrects" the offset by the difference. Measured on Status → Overview at 390x844 with the poll driving real re-renders while the page scrolled: 18 movements nobody asked for in 1500 frames, worst 1877px, always a pair — down a screenful and back. The tables the fitter re-stamps are now declared ineligible as anchors (`.table.fs-dt { overflow-anchor: none }`), which is the smallest region that can be excluded: the same run measures 0 afterwards, on 25.12/apk and 24.10/opkg, at 390, 768 and 1024 and in both layouts, and putting the declaration back reproduces 16 movements up to 1867px. Turning anchoring off on the scroll container instead — the answer that suggests itself — was measured and is worse: 12 movements up to 788px, because it also throws away the compensation that keeps the page still when a lease appears or a station leaves. That half is unchanged: six poll ticks growing and shrinking a section above the viewport move the content 0px, before and after. The cost is that a row of a data table can no longer be the anchor, and on the page where that would matter most — Processes at 390px, one long table — a row inserted above the reader moves the content 285px with the rule and 285px without it.

## [0.12.8] — 2026-08-15

### Added

- **The footer names the theme beside LuCI and the distribution, with its version and a link to where it lives.** The sentence at the foot of every page is about what renders that page, and the markup is the theme's, so the theme belongs in it: `Powered by LuCI … / OpenWrt … / Footstrap v0.12.8`, the last one linking to the project the same way the other two link to theirs. It sits after the distribution and before "Lua compatibility mode active", which is a state rather than a component. Written from the client rather than from `footer.ut`, and that is the whole reason it is in `fs-chrome.js`: the version is stamped into `fs-version.js` by file name — the Makefile, `tools/stage.sh` and `dev-sync.sh` all rewrite that one literal — so a second copy in a template would be a second stamp site to keep in step, and a footer quietly disagreeing with the Appearance tab is worse than no version at all. Once per document, since the footer outlives a client navigation; no request, and no new translatable string. Of the four themes in luci's own tree none names itself, while argon and kucat both do with a build-time stamp; luci's theme tutorial settles the question in one line — "`footer.ut` … may add a footer bar. But hey that's your choice: you are the designer".

### Fixed

- **The installer gate stops failing a correct install on the release line.** It demanded the installed version EQUAL the newest the feed serves, and a release run is exactly the case where it cannot be: CI installs the build under test, which the feed has not published yet — 0.12.8 on the router against 0.12.7 in the feed — so the opkg leg failed while the router was right. The apk leg passed only because `apk list` includes the installed version among its candidates, which is how a gate looks correct until the other manager disagrees. It now asserts the router is not left BEHIND the feed; being ahead of it is what a pre-release router looks like. The four branches were exercised in a router's own shell: ahead passes, equal passes, behind fails, and `sort -V` orders 0.12.10 above 0.12.9.

- **The footer's leading follows the Density axis instead of ignoring it.** It was a flat `26px` against a `font-size` of `calc(13px * var(--fs-density-type))` — the one leading in the file that stayed put while the text it leads moved. A bare ratio would have tracked the axis straight back under the 24px the rule exists to hold (Compact is 0.9, so `line-height: 2` is 23.4px there, and Compact is where the sentence wraps first), so it is `max(26px, calc(var(--fs-type) * 2))`: measured on the stand at every density, the closest pair of footer links is 26px apart at Compact and at the default, 30px at Large. Reported in review, with the ratio suggested; the floor is why it is a `max()`.

- **One spelling of `rel` on the two links that point at the project.** The Appearance tab's version link wrote `noopener noreferrer` while the new footer link and `footer.ut`'s own two anchors wrote `noreferrer` — `noreferrer` implies `noopener` wherever it is honoured at all, so the pair read as two rules where there is one, and two spellings of one rule is how they drift. Both say `noreferrer` now. In the same pass the footer link is built with quoted keys and an array child like every other `E()` call in the file, and `fs-version.js`'s comment on `REPO_URL` names both of its readers rather than claiming it is used once. All three reported in review.

- **The page gate measures a hit target per line box, not per element.** An inline link that wraps has one rectangle per line, and `getBoundingClientRect()` returns their union — whose centre lies on neither of them. In the footer, where three links now share three wrapped lines at 390px, that phantom centre sat 15px from a real one and `live-audit` reported a WCAG 2.5.8 spacing violation no pointer can reach; measured per line box, the nearest real pair is 96px apart. `getClientRects()` is what the criterion is about anyway — the target is the area a finger can land on. The baseline was rebuilt with the corrected measurement, which is also what the `/admin/status/overview` target entry recorded from CI turned out to be.

- **The release stops carrying `notes.md`, and the theme stops naming a package that no longer exists.** The notes were an asset because the retired self-update package fetched them from the release and hash-checked them against the manifest; that repository is archived, so the file was one more thing to write, sign, mirror and keep true for nobody. The notes still fill the release page — they are written to the runner's temp instead of `dist/`. What is left in a release now all has a reader: the two packages and their signatures, the manifest and its signature (`install.sh` installs from it when the feed cannot be read, and reads the newest version out of it for its feed-lag line), and the installer with its signature (the mirror the README names). The docs, the security policy and the comments that still described the update package as a live consumer were rewritten to say what actually holds today; the history in this file is left as it was.

- **The install one-liner points at `main`, with the signed release copy as the fallback it names.** The documented command fetched the installer from the release, which is a script frozen at the tag: a fix to the installer only reached users at the next release, and the two most recent installer bugs were exactly that shape. `main` serves the current script from the moment it is pushed. The release asset stays and the README names it, because `raw.githubusercontent.com` is rate-limited per address — the user behind CGNAT whose budget is spent is the one who most needs the installer (issue #17) — and because that copy is signed, which is the only way to check the script before running it as root.

- **The installer prints what happened, not what the package manager was doing.** `apk update` lists every repository the router has — nine lines on an ordinary box, none of them ours — and `apk add` prints its own progress on top; run from `wget | sh`, that buried the one sentence the gesture is for. Both managers are captured now and stay silent unless they fail, where their output is the only diagnosis there is and is printed in full (never `>/dev/null`: a silent failure is a half-installed router under a green message). What the user reads is the outcome, told apart by comparing the version before and after: `Installed luci-theme-footstrap 0.12.7-r1`, `Upgraded luci-theme-footstrap 0.12.6-r1 -> 0.12.7-r1`, or `Already current: … — the feed carries nothing newer`. Verified on the stands across all four paths — fresh, upgrade, nothing-to-do and a failing install, which prints the manager's error and exits 1.

- **The installer says which version it left on the router, and when the feed has not caught up yet.** It used to end with "Installed from the owfeed-packages feed" whatever happened, which is equally true of a router that kept the version it already had — the sentence a user reads after an upgrade that did nothing. It now names the package and the version it can actually see installed, on both managers. And because a release reaches GitHub before it reaches owfeed-packages (a pull request against that repository, usually minutes, sometimes a day), it also compares the two and says so in one line — "Release 0.13.0-r1 is out; this router has 0.12.7-r1" — instead of leaving the difference between the release page and the router unexplained. Read from `releases/latest/download/manifest.txt`, never `api.github.com` (rate-limited per address, and no jsonfilter on a small router), for a MESSAGE only: nothing is installed from it, so an unreachable GitHub stays silent. Being unable to compare is also silence — never a claim that the router is behind.

- **The one-line installer upgrades an existing install again.** `apk add` does not upgrade: apk 3 reads it as "make sure this package is present", so a router already carrying the theme kept the version it had while the script printed its usual "Installed from the owfeed-packages feed" and exited 0. Reproduced on a 25.12 stand holding 0.12.5 with 0.12.7 in the feed — after the documented one-liner, `apk list -I` still said 0.12.5, and the only place a user could see it was the version in the Footstrap tab. That is the shape of #16, #28 and #30, and it survived the gate that was written for exactly those reports, because "installed, registered, cascade.css present" was all true. `apk add --upgrade` is what asks for the newest the feed carries, and it installs on a router that has nothing yet, so one line covers both paths — the opkg leg has always asked for the upgrade explicitly. Verified on the stand in both directions: a clean router ends at 0.12.7, and one pinned to 0.12.6 moves to 0.12.7. `tools/install-check.sh` now compares the installed version against what the feed serves, on the router itself, which is the assertion whose absence let this through.

- **The two links in the footer keep 24px between them when the line wraps.** The footer is one sentence carrying the LuCI link and the OpenWrt link; on a wide screen they sit side by side, but at the width where the sentence breaks they land on consecutive lines, and with the inherited 1.5 leading that is 16px between their centres — inside the 24px envelope WCAG 2.2 SC 2.5.8 requires around any target smaller than 24×24, which an inline link always is. Found by the new live gate on CI's runner and not on the maintainer's stands: the wrap width depends on text metrics, so the same 568px viewport breaks the line there and not here. The footer's line box is now 26px rather than 24 — the criterion is that the two circles must not meet, so 24 is the boundary rather than a pass — and nothing moves at any width where the sentence still fits one line.

## [0.12.7] — 2026-08-15

### Added

- **Four gates that open a page instead of reading a file.** Every gate this repository had measured a file, and every bug users reported was about a page: a column shredded to one character per line (#11), a clipped submenu title (#22), an indicator that did not fit the sidebar (#14), phantom scroll from a hidden pane (#10), a doubled scrollbar in one engine (#12), a third-party app laid out wrong (#8, #33, #36), an installer that reported success and changed nothing (#16, #28, #30), and two pages that came back empty after a client navigation — all of them green under every static gate at the time. `npm run live` boots nothing and needs an owlab router: **`upstream-contract`** is the registry of what this theme assumes about luci-base (a deprecated `L.Poll` alias, uci's private `state.values`/`loaded`, `uci.load()` answering "which packages did THIS call fetch", `network.js` loading its three packages exactly once, `require()` publishing onto `L`, the modal contract, where a notification lands, an open dropdown being `position: absolute`) — 14 assumptions, each naming the module here that was written against it, checked against the luci-base the router runs; **`spa-parity`** opens every page of the menu by click and by full load and compares content, uci's cache, `network.getWifiDevices()` and console errors, with no baseline because a difference is always a bug; **`live-audit`** sweeps every page at 320/390/568/768/1024/1440 for a sideways document, an element past the content column with nothing to scroll it, a clipped non-scrolling box, a sub-24px hit target with a neighbour, an unnamed control, two stacked scrollports and JS errors, ratcheted against `tools/baselines/live-audit.json`; and **`install-check`** runs `install.sh` twice on each stand — fresh, then over its own result, which is the path all three installer reports were about. Proved by breaking each one on purpose: a 900px section makes `live-audit` report 258 findings on one page, disabling the uci refill makes `spa-parity` name Channel Analysis with "0 devices on a click, 2 on a load", and a typo in the installer's package name fails `install-check` on apk. CI runs them on two release lines on a push and one on a pull request, and a tag cannot publish without them. `npm run check` also gained the two static gates that ran in CI and nowhere else — `sh -n` over every shell script, and the `scan.mk` marker.

### Fixed

- **A data table inside a dialog pins its header row to the dialog, not a bar-height below it.** The sticky header landed in 0.12.6 written for the page, and the same release made a dialog a table root — so a table in a dialog reached the rule for the first time and took the offset meant for the page's sticky bar. Inside a dialog that offset is wrong twice over: `#modal_overlay` is its own scrollport (`overflow: auto`), and the bar does not overlap it — so in the bar layouts, which is every phone, the header would have pinned a whole bar height below the dialog's top edge with rows scrolling through the empty band above it. The wireless scan dialog is exactly that shape. Every one of these rules now names its root: `#view` takes the measured bar height where the document scrolls and 0 in the vertical sidebar, `#modal_overlay` takes 0 always. Measured on the stand: top layout — page header sticks at 46px (the bar), dialog header at 0; sidebar layout — 0 and 0. Reported in review on the luci PR.

- **A scrolling `<table>` keeps the role it was born with.** The scroll tier gives a table a tab stop and a name so a keyboard user can reach it, and it was also writing `role="group"` — which on a real `<table>` throws away the structure the tab stop exists to protect: HTML-AAM maps `<td>` to `cell` and `<th>` to `columnheader` only while the table element's role is `table`, so a screen reader would have read a flat run of text with no rows and no columns, the exact opposite of what WCAG's own two-dimensional-layout exception preserves. The role is now written only where there is none to lose — a `<div class="table">` — and the name and the tab stop, which work on either, are unchanged. In the same pass the teardown stopped guessing whose attributes it removes: it took `tabindex` away from anything reading `0` and `role` from anything reading `group`, so an app that had set its own lost them the moment its table fitted again. What was written is remembered per element and only that is removed. Verified on three shapes at two widths: a `<table>` keeps no role and loses its tab stop when it fits, a `<div class="table">` gets and loses `group`, and an app-owned table with its own `tabindex`/`role`/`aria-label` is untouched throughout.

- **A page opened by client navigation reads the same configuration a full load hands it.** Reported in review on the luci PR: Status → Channel Analysis and Network → Switch "only work after reloading the page" — the first painted its title and its Refresh Channels button with no band tabs under them, the second its description and Save/Apply with no VLAN sections. Both read their content out of the uci cache through luci-base's `network.js`, which loads `network`, `wireless` and `luci` exactly ONCE: `initNetworkState()` fills its `_state` and every later call returns `Promise.resolve(_state)` without touching uci again, while still answering out of that cache — `getWifiDevices()` is `uci.sections('wireless', 'wifi-device')`, and network/switch reads `uci.sections('network', 'switch')` in its own render. So the router's cache flush on navigation — which exists so that an app reading `uci.load()`'s return value as an existence check is not told its config is missing — did not make that module reload anything; it left every consumer of it reading an EMPTY config for the rest of the document. Measured on 24.10 one navigation away from Interfaces: `uci.state.values` `{}` and `network.getWifiDevices()` 2 devices → 0, against 2 on a full load of the same URL. Those three packages are now refilled in the same pass and the incoming view waits for them, because a cached module resolves within a microtask and would otherwise be constructed against the cache it was about to read; every other package is still dropped, which is what the flush was for, and nothing is spent when `network.js` is not in the document. Verified on 25.12/apk and 24.10/opkg: the client arrival and the full load now report the same packages and the same device count. The list is a coupling to a module this project does not own, so `verify` now asserts it on both release lines against the `network.js` the router itself ships — a fourth `uci.load()` there, or a renamed package, fails the build instead of emptying a page.

## [0.12.6] — 2026-08-14

### Changed

- **A control's minimum width no longer exceeds the column it sits in.** Three widgets carried a floor written as a bare pixel number, and a floor wider than the room is not a floor but an overflow: the dynamic list held `min-width: 240px` inside a 210px field, the file browser 210px inside a 203px one, and a `<textarea>` took its width from the `cols` attribute rather than from its box. Measured in the component gallery at a 300px viewport: the dynlist's chips, its add row and that row's input stood 29px outside the card, the browser's whole upload row (the file field, Upload file, Cancel) 7px outside, and two textareas 19px — while every other control in the same column fitted. Each floor is now `min(N, 100%)` and the textarea has `max-width: 100%`; nothing moves at any width where the field is wider than the floor. A dialog's `<label class="btn">` — the sentence LuCI writes for a checkbox row — gained the same treatment for the same reason: it is an `inline-flex` box, so it could not shrink below its content's min-content until it was given `min-width: 0`, and its last token is a path (`/etc/backup/installed_packages.txt`) that no dialog at 320px has room for, so it breaks like any other value in a tier that can neither card nor scroll. Swept afterwards across 184 widths from 280 to 1600px × 3 palettes × 2 modes: nothing overflows its column, nothing is clipped, every hit target is 24px or spaced, every operable control has a name.

- **A table with no header row but a control in it now stacks instead of being cut.** Network → Diagnostics is a host field, a method select and a Ping button in one header-less row: it cannot card (a card prints captions it does not have) and it must not scroll (`overflow-x: auto` computes `overflow-y` to `auto` as well, so the select's open list would be clipped by the box the table just became — and luci-base sizes that list against the nearest scroll parent). Measured at 320px of room: the row needed 338 and the Ping button sat past `.fs-main`'s clip with no way to reach it. Such a table now becomes a block stack — its rows are a FORM, so there is nothing to compare across them and nothing to keep in columns — which cannot overflow anything and creates no scroll container. Verified at 320 and 390 (stacked, inside the card, dropdown opens unclipped) and at 568 and above (still a table). `theme/90-responsive.css`'s per-page rule for that one page below 767px is gone with it: the shape belongs to no page in particular, and the width that decides is the room, not the viewport.

- **`fs-fit` observes the two content roots with two observers, because one cannot carry two option sets.** `MutationObserver.observe()` REPLACES the options of an existing registration for the same node, so watching `<body>` for the dialog's open flag silently dropped the `{childList, subtree}` registration on any page where `#view` does not exist and `body` IS the content host — after which no content mutation would ever re-fit anything, and nothing would say so. Merging them into one call is the other wrong answer: `subtree: true` with an attribute filter wakes the fitters on every class change in the document, and the poll rewrites row classes once a second.

- **A table now tells the truth about the width it needs, and the theme answers with the cheapest remedy that works.** Every value cell was told it may break `anywhere`, the one break value that also lowers the cell's min-content to a single character (css-text-3 §5.4) — so auto table layout was free to starve a column instead of the table overflowing, and `fit.overflows()`, the one question a browser answers exactly, went blind. Three JS heuristics and four per-page rules existed to reconstruct the number the engine had before the theme threw it away: a canvas re-implementation of min-content that split on whitespace only (it measured `WPA2-PSK/CCMP` at 144px against a real 93, i.e. it carded tables that had room), a line counter for the first column, and a `white-space: nowrap` per page. The break value now follows the TIER: a data table keeps an honest floor for as long as it is a table, and `anywhere` stays the containment default for every tier that can neither card nor scroll (the key/value includes, the config table, the meter rows, the realtime legend) — `base/40-tables.css` is untouched. What replaces the heuristics is a ladder, re-measured at every rung: it fits → drop the columns the view itself marked expendable (`hide-xs`, which upstream copies onto every body cell) → let the widest breakable column shred, never the first and never a `nowrap` one → card. No new threshold anywhere: the guard is the second measurement, so one long token keeps a wide table a table instead of carding it, and a table that is over its share everywhere cards as before. Census over 216 menu pages × 17 widths from 320 to 1920px, before and after, same pages same data: values cut mid-token **97 → 11** (and the 11 are the tier that has no card to go to), **0** newly shredded anywhere, **0** clipped either way, cards **558 → 553** — the change buys readability without turning tables into card piles. Two facts had to be found first: `theme/90-responsive.css` gave `table.fs-dt` `display: block` below 767px, which discards the table formatting context and makes an overflow impossible to see at any phone width; and `luci-mod-status`'s processes.js writes `word-break: break-word` INLINE on its Command span, which erases the floor one level below anything a cascade layer can reach — measured at 720px, the column sat at 126px against a 353px token and answered the same to all three break values, and reports 963px of need in 688px of room once neutralised (the theme's 28th `!important`, for the one adversary a layer cannot outrank).

- **A long table keeps its column headings while you scroll, and a table that must scroll sideways keeps the row's name in view.** The card view has always printed the heading above each value; a table that fits had no equivalent, so past the first screenful of Processes (114 rows) or Connections every value was an unlabelled string. The header row now sticks — to `.fs-main` in the vertical sidebar, and in the bar layouts to the bar's own measured height, which fs-chrome publishes as `--fs-bar-live` because the bar grows when the brand wraps or the menu takes a row of its own and `--fs-bar-h` is only its designed height. A header-less table (a log, a matrix — the shape that must never card, because a card prints captions it does not have) is measured and, if it really overflows and holds no widget, scrolls inside itself with its first column pinned, a focus ring, a tab stop and an accessible name: Chrome only auto-focuses a scroller with no focusable children, Firefox's rule differs and WebKit has not shipped it at all, so a scroll box the keyboard cannot reach is content the keyboard cannot read. The widget refusal is not caution — `overflow-x: auto` computes `overflow-y` to `auto` as well (css-overflow-3 §3.1), so a scrolling table clips every popup inside it, and luci-base sizes an open dropdown against the nearest scroll parent. Verified on the stand: an over-wide log table scrolls 810px of 1395 with the first column fixed at left 0 through a 200px scroll, and the same table with a `ui.Dropdown` in it is left alone.

- **`npm run tables` is a new gate, and `docs/gallery.html` finally renders the shapes that broke things.** The contract is now held rather than remembered: where a cell may break is one allowlist checked selector by selector against the built sheet (a fifth place to decide it fails the build, and so does any of them appearing under a viewport query), and the render half squeezes a data table to prove the floor holds, cards one to prove the caption prints, and refuses any `.cbi-dropdown` that has ended up inside a scroll container. The gallery gained the values that only ever appeared in bug reports — a MAC (no break opportunity at all), `WPA2-PSK/CCMP` (two), a hyphenated package name, a 130-character token and an 8 000-character one — plus the log tier and the `.fs-dt` tag the JS writes on a live page. Its Modal section was invisible: `#modal_overlay` is `opacity: 0; visibility: hidden` until `<body>` carries `modal-overlay-active`, so the section rendered nothing and axe, which skips what is invisible, had never once measured a dialog in 18 palette × mode × tint combinations. It renders now, and the a11y gate stays green.

### Fixed

- **A table in a dialog is tagged, captioned, measured and carded like every other table.** `ui.showModal()` builds its dialog inside `#modal_overlay`, which luci-base appends to `<body>` beside `#view` — and every table selector in the theme said `#view`, so a table in a dialog was reached by none of it: never tagged `.fs-dt`, never captioned, never measured, and never re-measured when the dialog replaced its rows, because a dialog's content mutates nothing inside the observed host. Reported from a phone against the wireless scan dialog, whose seven-column table `luci-mod-network` builds by hand and polls once a second. Measured on the stand with that exact markup at a 390px viewport: the table rendered 373px wide inside 317px of dialog and the Encryption column was given 10px, spelling `mixed WPA/WPA2 PSK (CCMP, GCMP, GCMP-256)` one character per line — the screenshot in the report. It now cards at 317px with every value on its own labelled line, keeps the cards and the captions across four polls, and the roots are listed once so no query can drift from the others. A dialog counts as a root only while it is OPEN: `hideModal()` drops a class and leaves the markup, and the hidden overlay shrink-fits to 270px, so a closed dialog's table was being measured against 236px of room it will never have, on every pass a polled page makes — measured open at 1440px, closed, then narrowed to 320px, the page's copy of the table cards and the dialog's copy is left exactly as the dialog last had it, and reopening at 320px cards it in the same frame. That last part needs the flag watched as well as the content, because `showModal()` writes the content first and flips the flag after. Two rules follow the same scope, each with its own measurement: a header-less table — a log, a matrix, the shape that must scroll rather than card — now scrolls inside itself instead of scrolling the dialog off the screen (636px of table in 317px of room gave the overlay 282px of horizontal scroll, now 0), and a carded data table inside a dialog's `.cbi-section` clips its zebra to the 12px frame it already takes from `.cbi-section .table[id]`. Verified on 25.12/apk, 24.10/opkg, ImmortalWrt 24.10 and SNAPSHOT; a census of every table on all 216 menu pages at 17 widths from 320 to 1920px shows the page itself unchanged.

- **A router the feed cannot serve now gets the theme installed instead of a URL to go and fetch by hand.** Reported from a SNAPSHOT router that refused with "the feed carries no apk branch for aarch64_cortex-a53" — three lines after its own `wget` had downloaded the installer over the same protocol. The cause was the downloader choice: `fetch()` took the first tool that EXISTED, and `uclient-fetch` needs libustream-mbedtls to speak https at all, which an image shipping wget-ssl or curl instead does not carry. Every tool is now tried in turn until one succeeds — none of them ever asked to skip certificate checks — and reproduced with a stub that always fails, the old script printed exactly the field report while the current one installs from the feed. When no feed index can be read at all, the script no longer stops: it names the URLs it probed and the three things that break reachability (DNS, the clock, TLS), then installs the **signed release** — the artifact named by `manifest.txt`, never guessed from an asset name (issue #6), with the chain failing closed in order: verified TLS, `usign -V` against the release key pinned in the script, then the manifest's sha256 over the download. A wrong key leaves nothing installed. Measured on snapshot/apk, 25.12/apk and 24.10/opkg.

- **The open menu category no longer wears the same plate as the page inside it.** `li.active` marks the SECTION that contains the current page as well as the page's own row, so on System → System two identical accent plates sat one above the other, both reading "System" — measured before the change as the same fill, the same ink and the same 13px/600 on both, differing in 2px of padding, with the next root category after a ten-item section reading as an eleventh child. The plate now belongs to the page alone, which is what the markup already said (`aria-current="page"` is on the leaf, never on a section header), and the ancestor keeps the accent ink. In the expanded sidebar the accordion also gains what an indent alone could not say: root rows in bold, a hairline down the group's reading edge and 6px more air before the next category. Bold rather than lighter children on purpose — `--fs-weight-normal` is documented as having no face of its own, so it would look like hierarchy on a system stack and like nothing on a router carrying a 600/700 subset. Reported in #37 with two mockups; this is the lighter of them, plus the duplicate-plate fix the mockups worked around.

- **The "Applying configuration changes…" dialog no longer prints its spinner on a line of its own.** `ui.changes.displayStatus()` builds that dialog as a block box carrying `alert-message notice spinning` with a `<p>` inside it, and the spinner is a `::before` on the box — an `inline-block` glyph, which is right for the button labels and `em.spinning` texts that are its usual hosts and wrong here: a block child cannot share a line with it, so the message dropped underneath the glyph and against the dialog's start edge. Reported on the luci PR with a screenshot. The alert now lays the two out as a two-column grid — glyph, then everything else — which also survives the shapes `displayStatus()` and `addNotification()` can hand it: measured at 1440px, one `<p>`, `h4` + `<p>` and bare text all used to start 24.6 / 20.6 / 19.5px below the glyph's line and now start on it, and the one-paragraph dialog is 57.5px tall instead of 78.1px.

- **A sheet injected by a view the user has already navigated away from is credited to its own page again, and stops painting the page that superseded it.** The router names the owner for the length of a `require()` precisely because a require in flight cannot be stopped — but it did that for every require, including one resolving from LuCI's class cache, which injects nothing and cleared the slot again a microtask later. The next click therefore wiped the hint out from under the require that needed it. Two halves, both measured with a view whose module appends `body { outline: 3px solid rgb(9,9,9) }` while the user leaves for a cached page: only a COLD require names an owner now, and the slot carries the navigation that set it so a stale cleanup cannot clear a newer holder's; and the sheet is switched on or off the moment it is taken rather than at the next navigation, as the last step of re-hosting — assigning `textContent` to wrap a sheet in `@layer theme` builds a fresh, enabled `CSSStyleSheet`, so doing it earlier switched the sheet off and straight back on. Two cold requires overlapping still credit the older sheet to the newer page, and that one cannot be closed from here: LuCI evaluates a view module inside `eval()`, so nothing observable says which module is running when a `<style>` appears.

- **A claimed foreign table keeps its row classes and its card captions across a poll.** `tagDataTables()` skipped tables it had already tagged, so the adoption ran once per element while the app kept replacing the rows inside it — every batch after the first arrived without `.tr`/`.td` and without a `data-title`, on a table that may by then be carding, where `overflow: hidden` clips them with no scrollbar. That is the exact failure the adoption exists to prevent, arriving one poll later. Both halves are additive, the one judgement — is this table ours to rewrite, or is it LuCI's own markup? — is still taken once and remembered on the element, and each half answers the common case before it walks anything: the adoption on that memo, the captioning per ROW, since a row whose first cell already carries a caption has been walked (which is also the limit of the skip: a cell replaced inside a row whose first cell survives is skipped with it — narrower than the table-level probe that stalled a whole table, and reached by no emitter in the tree, since every one of them swaps whole rows). Per row rather than per table because no single row speaks for the rest: a `<tfoot>` of per-column totals is captioned on the first pass and never bare again, so a table-level probe that asked the last row reported "done" while every fresh row a poll put in the `<tbody>` went uncaptioned — reproduced on a live table. Measured on Processes, 114 rows and 678 cells: 0.134 ms per pass for the full walk against 0.053 ms with the per-row skip, with the same tagged, carded and captioned counts as before and no long task across eight poll ticks.

- **`clearViewIntervals()` no longer reads the deprecated `L.Poll` alias without a guard.** It is the one function in the router whose reasoning is about that alias going away, and it was the only place reading it blind; every other read in the file is guarded. With the alias gone the call threw where a throw costs most — `navigate()` runs it after `#view` has been swapped for the "Loading view…" spinner, so measured with the alias removed, one click left the page on the spinner with no view rendered and a `TypeError` in the console. A missing alias is now the same answer as an unreadable timer: sweep nothing, say so once, let the navigation finish.

- **A browser that refuses a 2D canvas context no longer breaks table fitting.** `wordFloor()` created its measuring canvas without checking, so an anti-fingerprinting extension or a WebView with canvas disabled turned every fit pass into a throw — and because the pass strips `fs-stacked` before it measures, the throw escaped with the class already gone: every stackable table left flat, every later table in the pass unfitted, once a second on a polled page. The context is now taken the way `fs-widgets.js` already takes its own, and a refusal makes this one test report nothing rather than take the other two down with it.

## [0.12.5] — 2026-08-12

### Fixed

- **banIP, adblock and travelmate stop reporting "No … config found!" on the second visit.** Their views read `uci.load()`'s return value as an existence check, but that call answers "which of these packages did THIS call fetch" and skips whatever is already in uci's cache — so the first visit gets `['banip']` and the second gets `[]`, and the page renders an error notification with nothing under it until a reload. Reported on banIP, where switching between its own tabs and returning to Overview is the ordinary gesture. The apps' reading is wrong, but the divergence is the router's: a config cache that outlives the page that filled it is state a fresh load does not have, exactly like the poll queue and the view intervals already flushed beside it. `navigate()` now unloads it, which is upstream's own idiom for the same thing — `uci.save()` ends with `unload(pkgs); load(pkgs)`. Pending unsaved edits go with the cache, as they do on a full load; changes already saved live on the server and the Unsaved-changes banner is unaffected. Read through `window.L.uci` rather than a `require` pragma, so no page that never touches uci pays for uci.js, and a luci-base that keeps the cache elsewhere gets one loud console error instead of a silent no-op.

## [0.12.4] — 2026-08-12

### Changed

- **Four comments that describe the Density axis, the tint strength slider and the control-height derivation now match what they do.** `02-tokens.css` opened its density block with "one axis, two multipliers" and then listed three, and said Compact "does not touch" the type multiplier while `[data-density="compact"]` sets it to `.9` — the whole rationale for `--fs-density-box` existing rests on that premise, and `docs/design-system.md` had inherited the two-token version. The Large step is not the mirror of Compact either: type and box grow while the air stays put, which is what keeps the mode from reading as zoom. The tint's strength multiplier was called "Tint DENSITY (Appearance → Density)" in the palette file and in `head.ut` — Density is the UI-density select four rows above it, and `fs-appearance.js` refuses that name in a comment of its own — so both were corrected and the row's stale `.fs-ap-density` hook renamed with them. And `--fs-control-h`'s derivation cited `--fs-text`, the ink token, where the arithmetic uses `--fs-type`.

- **Two claims about the router-identity tint are stated as measured rather than as designed.** "0 = none" is not what a multiplier of 0 does: the rule is a relative colour that replaces chroma, so it also strips the slight cast the palette's own canvas carries — footstrap dark's `rgb(28,33,40)` paints as `rgb(33,33,33)`. It cannot be conditional either, since the only element that would have to carry the condition is `:root`, which a style query cannot reach; clearing the Tint hue is the real off, and the comment now says so. "No gamut clipping at these values" holds in dark and not in light, where the canvas has no headroom: measured, footstrap light at hue 0 wants 1.011 of the red channel and is clamped. On the bootstrap colourway's pure-white canvas that costs the cue most of its hue discrimination — 180° and 258° land one unit apart — which is the price of copying a stock theme's surfaces exactly.

- **Five failures that used to be silent now say something, and one guess about LuCI's internals asks a documented question instead.** A stylesheet whose `@import` never becomes readable within the deadline leaves the app's rules unfenced while every later pass counts the document as clean — it prints that now, including the case nobody would guess (a page opened in a background tab gets no `requestAnimationFrame` at all, so the deadline passes without one retry). The chrome's width measurement falls back to the literals `CLAUDE.md` forbids copying into JS when a `--fs-*` token is renamed or a foreign sheet reaches its probe; it still falls back, and now says so, because a page that folds at a width nobody chose still looks laid out. The Appearance tab reads three private `ui.tabs` facts to attach itself — one neighbouring fact, `data-tab-group`, has already been dropped between 24.10 and 25.12 with no announcement — so a run that finds no tab group five seconds after arriving on System → System reports that every Appearance axis is unreachable, rather than rendering a perfect stock page and saying nothing. `clearViewIntervals()` protected LuCI's own 1-second tick by reading `L.Poll.timer`, a private field that `stop()` deletes; it asks `L.Poll.active()` first now and only treats a MISSING id on a RUNNING tick as the anomaly, then declines to sweep rather than risk killing every live value on every later page. And the overview's grid reads the first non-empty text node of a section heading instead of `firstChild`, which lands on the title today only because 25.12 happened to append its hide/show `<span>` after the words.

- **Three release-conditioned decisions stopped keying on the release.** The DHCP lease tables were split by upstream's `lases` typo — fixed on 25.12, still present on 24.10 and on ImmortalWrt's fork of it — so a one-character upstream fix would have handed the 24.10 table the 25.12 column plan and silently un-fixed issue #7's wrapping. Both tables now ask the markup the way `base/95-luci.css` says to: five columns is the old shape, six or more the new one, with both spellings accepted. Verified on both containers — 24.10 wraps the hostname column only, 25.12 wraps the hostname and the DUID, exactly as before. `header.ut` reaches `config.main.footstrap_layout` on every page render, where ucode raises a hard reference error through a null: the dispatcher defaults that section today, and `?.` costs nothing to not depend on it — the CI gate could not have caught it either way, since `ucode -T -c` compiles the template rather than running it. And a data table's card captions now count COLUMNS rather than cells, so a `colspan` anywhere but last stops shifting every caption after it by one — "Hostname" over an IP address, with nothing saying the mapping was guessed.

- **A release page now links the installer that release shipped.** `release-notes.sh` printed the `raw.githubusercontent.com/main` one-liner, which undoes both reasons `stage-release.sh` attaches and signs `install.sh`: raw.githubusercontent is rate-limited for unauthenticated callers, so the user whose IP has run out of budget cannot fetch the installer meant to rescue them (issue #17), and a reader of an OLD release page got whatever `main` says today rather than the script that release was tested with. In the same pass `build-apk.sh` — the only thing that still exercises the Makefile, luci.mk and jsmin — defaults to the SDK for 25.12.5 rather than 25.12.2, which downloads.openwrt.org has since moved to the archive, and takes an override for the compiler string that is baked into the filename beside it.

- **Three migrations and one memo now say how long they are needed for.** The `fonts` cleanup in `uci-defaults` is the one that costs a working feature if it is ever tidied away: every router whose last footstrap was 0.12.0 or older has a REAL directory at that path, `ln -sfn` into one exits 0 with the link planted a level deeper, and the admin's webfonts stop serving with nothing reporting it — so it now carries the version floor rather than looking like old history. The legacy palette migration is the opposite: it is already a no-op, because the live applier reads a stray value as the built-in default, and the note says so before someone carries it forward forever. And the search palette's index is built once per document deliberately, because it is a projection of the same client menu tree the sidebar draws from — invalidating one half would make the two disagree about a package installed without a reload.

- **Six pieces of code with no caller, and three that measured time in animation frames, are gone.** A sweep over the whole tree with one question per file — does this comment still describe this code, and is this code load-bearing — turned up dead weight the gates cannot see, because none of it is a dead *selector* or a dead *token*: `widgets.placePopover()` and the `EDGE_GAP` export beside it (the Appearance panel stopped placing anything when it became a tab; the menu's clamp was the last reader, and now owns the constant), `fs-overview.js`'s `isFootstrapTheme()` gate (the module is loaded by the chrome's own footer partial, so `L.env.media` can only ever be this theme), the router's `_curId == null` seeding (`seed()` adopts an entry id before `wire()` makes `navigate()` reachable, and the branch below overwrites it anyway), a second `tree.viewClassFor(node)` where the value was already in scope, `.td.cbi-value-field` in a selector list that already carried `.cbi-value-field`, and `fs-fit.js`'s ResizeObserver feature test (the shipped CSS needs `:has()` and container queries, both years younger in every engine — and the window-resize fallback could not see a rail collapse or a layout toggle, which is the pair the observer exists for). `silence()` in `fs-sheets.js` is now `setEnabled(el, false)` plus the bookkeeping, instead of a verbatim copy of its body. Three empty `catch` blocks now report: an `ui.hideModal()` that throws during a navigation, an `ui.hideIndicator()` that throws on `poll-stop`, and a poll pause/resume that throws on tab switch were each indistinguishable from success. And the two frame-count budgets — 60 frames called "~1 s" for the `@import` fence, 300 called "~5 s" for scroll restoration — are deadlines in milliseconds now: the same budget was 2 s and 10 s on a 30 Hz panel. Behaviour re-measured on the routers: the Appearance tab still builds and still carries 24 rows, all 14-15 selects on a page are still enhanced, a ten-hop walk through the client menu stays in one document, and the chrome boxes measure the same at the default density.

- **A select that cannot be enhanced now fails once, loudly, instead of every mutation frame in silence.** `fs-select.js` caught a `ui.Dropdown` constructor throw and returned — without marking the element, so the next `scan()` re-selected it through `:not([data-fs-select])` and threw again, forever, with nothing in the console. It is marked `skip` in the catch now, the way `multiple` and "not in a CBI field" already were, and the error is logged.

- **Three chrome boxes that opted out of the Density axis are back on it.** The rail's poll glyph and its sibling indicators were a bare `30px`, the dropdown's chevron plate a bare `34px` and the rail toggle a bare `28px` — every one the same size at the default density and no size at all at Compact or Large, which is precisely what `02-tokens.css` legislates against. They read `--fs-ctl-h-sm`, `--fs-btn-size` and a `--fs-density-box` multiple now. Measured on the router: identical at Normal (30/34/28 px), and Compact/Large finally move them (23.8-32.2 px on the toggle).

- **The two chevron glyphs are pinned to each other instead of quietly diverging.** The overview's card toggles and the Appearance folds draw the same 7px rotated square with the same nine declarations, in two page files, because one host is a stock element keyed by attribute and the other is ours keyed by class — no single selector list can carry both. `tools/css-dup.mjs` could not see it (both copies sit under the same guard, which that gate deliberately ignores), so they are `@mirror chevron/closed` and `chevron/open` now, and a change to one fails the build until the other follows.

- **`npm run check` and CI check the same things again.** `conffiles.mjs`, `bang-ok.mjs` and `changelog.mjs` were in the local suite and in no workflow — enforced only when a human ran the whole thing. Each guards a failure nothing observable reports: a conffile the package manager replaces on somebody else's upgrade, an `!important` that drifted out of its allowlist, a changelog bullet with no bold lead, which `release-notes.sh` drops from the release page in silence. All three run in the lint job now.

- **Two gates that could pass while the thing they guard was broken now actually check it.** `axes.mjs` derived the list of stamped attributes with a pattern anchored on `root.setAttribute(` — and `applyLayout()` spells it `document.documentElement.setAttribute(`, so the layout axis was invisible to that section and a new axis could opt out of the check by spelling. Its css-orphans cross-check asked whether `'fs-<key>'` appeared anywhere in `fs-orphans.mjs`, which a key quoted in that file's prose satisfied; it parses the `IGNORE_EXACT` set literal now, comments stripped, and a key commented out there fails the gate (verified by doing it). Three of its success lines were gated on the GLOBAL error list being empty, so one unrelated failure elsewhere in the run deleted them from the report and left an operator unable to tell a passing check from one that never ran; each is gated on its own section now.

- **`npm run minify-js` is gone, and the tree-reading helper is shared.** That script pointed a tool that rewrites files IN PLACE at the checked-in source: one `npm run` away from mangling and comment-stripping all 14 shipped modules. Nothing called it — `tools/stage.sh` runs the minifier over the staged payload, which is the only correct target — so the script is removed and the tool's header now says where it does run. In the same pass `lib/root.mjs` grew the `readAll(dir, ext)` its own comment claimed to have consolidated: `axes.mjs` and `chrome-fence.mjs` had a byte-identical readdir-and-join each, `css-i18n.mjs` and `fs-orphans.mjs` a private `filesIn`, and `filesIn` in the library had no importer at all. `mirror.mjs` and `minify-js.mjs` keep their own walks, and the library says why (a mixed file/directory list, and roots outside the repo).

- **The docs stopped describing a theme with two palettes, eighteen axes and sixteen stylesheets.** A sweep over every checkable number and name in `docs/` found the same drift the code comments had: a `bootstrap` colourway was added and eight places still said two palettes; twenty-one Appearance axes were counted as eighteen in both READMEs; `styles/` is thirty-nine files, not sixteen; `Build/Prepare` has six steps, not seven; the `!important` ratchet is 27 in three tables that said 26; the a11y matrix is 18 combinations and the export tier 42 / 2856 checks, against 12 and 28 / ~1900. Behaviour claims drifted too — `clampDropdown` is gated on `barDropdown()` and runs on a phone, not on a `topBarMode()` that does not exist; `ensureOverviewHelpers()` belongs to `fs-overview.js`, which is where the boundary it enforces is documented; `--text-color-low` is a genuinely distinct third ink now, so the outward styling guide no longer tells app authors it equals `-medium`; `check-packages.sh` is a CI step rather than part of `npm run check`; and the stylesheet's own sizes were re-measured (467 615 B of source, 135 655 B built). The Density axis has three multipliers in `design-system.md` as it does in the tokens, and the pages layer lists `90-processes`.

- **A foreign table is claimed by its header row now, not by carrying LuCI's class.** `.table` is LuCI's own name and every table rule the theme has hangs off it, so an app that emitted a bare `<table>` matched none of them: nothing tagged it, nothing measured it, nothing carded it, and `.fs-main`'s `overflow-x: clip` silently CUT its right-hand columns — the only thing that ever reached it was a phone-tier scrollbar. `tagDataTables()` now takes any `#view table` that has a header row in any of four markups (`.tr.table-titles`, `.tr.cbi-section-table-titles`, a `<thead>`, or a first row made entirely of `<th>` — the shape an app writing plain HTML emits), adds `.table.fs-dt`, and copies the column headings into `data-title` so the card has something to print above each value. A parsed `<thead>` nests a real `<tr>`, which the caption copier did not expect: it was reading the header row's whole text, so every cell of such a table would have been captioned "HostAddressSignal". A table with **no** header row is deliberately left alone and scrolls instead — a card prints a caption per value and a matrix has none, so stacking one produces a column of numbers with nothing saying what they are. That scroll rule is also no longer scoped to `@media (max-width: 767px)`: whether a table fits is a property of its content and its column, which is the argument the whole fit engine rests on, and a 400px panel on a 1600px desktop hits the wall a phone hits. All of it is deliberately unmeasurable here — a census of `#view table:not(.table):not(.cbi-section-table)` across all **196** menu pages on the stand, openclash / justclash / ssclash / dashboard / statistics included, found **zero** — so it is checked against three synthetic shapes on Blink and WebKit at 1440px and 390px instead: both header forms card with the right captions, the header-less matrix stays a scrolling matrix at both widths. Claiming the table is not enough on its own, and finding that out was the point of re-testing: everything that makes the CARD is written one level down — `.table.fs-stacked .tr { display: flex }`, the `.td[data-title]::before` label, the hidden header row — and a bare `<table>` carries none of those names, so the fitter set `.fs-stacked` and changed nothing. Measured at 390px on a bare four-column table: rows still `table-row`, cells still `table-cell` at 80px each, no label, and `overflow: hidden` clipping the columns with no scrollbar to reach them — worse than the phone-tier scroll it replaced. The rows and cells are adopted into `.tr`/`.td`/`.th` too now, which is LuCI's own vocabulary for those roles and the same act as writing `.table` onto the table itself.

### Fixed

- **The prefetch no longer keeps a copy of luci.js's built-in class list.** Six class names have no file — `baseclass`, `dom`, `poll`, `request`, `session`, `view`, which `luci.js` seeds its registry with — and fetching one is a guaranteed 404 in the console, so the walk carried that literal to avoid them. It was a copy of somebody else's software, and a seventh built-in would have cost one 404 per name per session until this theme caught up. The SHAPE of the name answers it instead: a class name is a path, so a name with no dot is either one of those virtual classes or a flat library (`ui`, `form`, `network`, `uci`, `rpc`, `fs`, `validation`) — and every one of those is already loaded before a prefetch can run, because the chrome itself requires `network` for the overview grid, which drags in firewall/uci/rpc/validation, and `ui` comes with the widgets. Measured from three landing pages including the lightest there is (System → Reboot): all eight flat libraries were instances on arrival, and driving the walk over seven pages fetched 10 files, every one of them nested. So declining the flat half outright costs nothing measurable and covers a future built-in before it ships. The dotted half is now asked properly rather than assumed missing — `require()` attaches a class at its path, so `tools.widgets` reads back as `L.tools.widgets` once any form page has pulled it, and a second walk over the same pages re-requests nothing at all (measured: 0).

- **A slow page no longer pulls the reader back to where they were.** Restoring the scroll after a client navigation has to wait for the incoming view to grow that much height — it renders behind an RPC, and setting an offset before the content exists is clamped to 0 and reads as success — so the router waits up to five seconds for it. On a slow router that is long enough for the reader to give up waiting and start using the page, and the restore would then take the scroll off them mid-read, which is worse than opening at the top (which is what a full load does anyway). Any sign that the scroll is theirs now cancels the restore for good: `wheel`, `touchstart` and the keys that scroll are intent even when nothing moves yet, and a `scroll` event is the catch-all for what those cannot see — a scrollbar drag, a trackpad fling, Find-in-page, assistive tech. Our own writes come back through that same event asynchronously, so the position last written is remembered and a scroll landing exactly there is not counted as the user's. All four listeners are passive and are removed the moment the restore lands, is cancelled or times out. Measured on the stand: Back still returns to the saved offset exactly (400 → 400); with the page made short and a wheel tick applied during the wait, the reader stays where they put themselves and growing the page by 4000px afterwards does not move them (11 → 11, not 900).

- **The SPA's memory behaviour is measured rather than assumed, and it is flat.** The standing charge against a client router on top of a framework that was never designed for one is that cached view instances and subscriptions pile up in a long-lived tab. Soaked it: 72 navigations over 12 distinct pages on 25.12 and 96 on 24.10, sampling on the same page after a forced GC each time. After the first pass every number is pinned — heap 21.16 → 21.13 MB, DOM nodes 26998 → 26998, listeners 8110 → 8110, documents 13 → 13, poll queue 1, view intervals 1 — against a full-load run of the same walk at a flat 4.4 MB. The gap between the two IS the cache, and it is one-time: per page the first visit costs 0.02–1.18 MB, except the package manager, whose package index costs +16.9 MB and holds it until a real reload. Nothing the theme owns grows: its structures are `WeakMap`/`WeakSet` or capped, and one document-lifetime `ResizeObserver` in `fs-fit.js` is why the listener count does not move at all. Written into docs/spa-router.md's Verified section beside the older 20-navigation reading.

- **The chrome fence is measured against modern CSS, not just against the two apps that motivated it.** The recurring review of this theme is that `fs-sheets.js` parses selectors with regexes and will therefore lose to nesting, `:has()` or `@scope` sooner or later. It does not parse CSS: every selector it reads comes out of the browser's own parser as `selectorText` and every one it writes goes back through the same parser's setter, which does nothing at all on a selector it cannot parse. Proven with 21 hostile sheets, one per syntax, each carrying `padding: 0 !important` on an unpinned selector and injected into `<head>` of the live theme — `*`, a selector list, nesting with `&`, without `&` and two deep, `:has()`, `:is()`/`:where()`, `:not(:has())`, bare `@scope` and `@scope … to …`, `@supports`, `@media`, the app's own `@layer`, an escaped leading digit, an escaped `@`, a comma and an IPv6 `::` inside an attribute value, a pseudo-element, and two sheets built entirely through `insertRule()`: **0 of 247 chrome elements moved in any of them, on Blink and on WebKit**, against a negative control — the same payload marked `[data-fs-shell]` so the module skips it — that flattens 63. Gecko 153 rewrites all of them identically. Recorded in docs/third-party-apps.md with the two things that fell out: a nested rule under a pinned parent is fenced redundantly and harmlessly, and a probe that injects before the theme's own JS has loaded measures the load gap and mistakes it for a fence failure (121 of 247 on the first attempt).

- **The claim that third-party views leak global listeners is answered with a count.** The proposed fix — hook `window.addEventListener` the way `setInterval` is hooked and sweep on navigation — would be the same one-way deletion as sweeping a view's CSS, because `L.require` caches a module for the life of the document and a listener registered at its top level never comes back. Which shape the real apps have is measurable: 9 view files on the stand register global listeners, and 8 SPA round trips through the File Manager move the `window`/`document` count from 27 to 28 on the first visit and then not at all. Nothing accumulates because nothing re-registers, which is exactly what makes a sweep a permanent deletion rather than a cleanup; and a global hook could not tell those from the 21 that `luci.js` and `ui.js` register on `document`. Written into docs/spa-router.md beside the same conclusion for `setTimeout` and rAF.

- **Three races the SPA router opens, all measured on the stand.** The overview went blank for a full poll interval when it was arrived at twice quickly — double-click its menu item, or leave and return inside the first-load window, and the second render "joined" the run already in flight, which was filling the FRAMES the content swap had just detached: 5.9 s of `display:none` sections against 0.4 s on a single arrival, and stock LuCI has no such guard, so the blankness was ours. The in-flight guard is keyed to the frames it belongs to now; re-measured, a double click fills in 0.9 s, the same as a single one. The Appearance tab built itself into the OUTGOING page: the router stamps `body[data-page]` before the incoming view renders, so on a warm route `#view` still held the previous page and `mount()` found ITS tab strip — one wasted build per arrival and, for the length of the incoming view's `load()`, a live, clickable "Footstrap" tab sitting on Network → DHCP that opened all 24 Appearance rows. Every tab group present at the moment of the stamp is disqualified now; measured after, one build per arrival and the tab only ever on its own page. And a stylesheet injected by a view that was superseded mid-load was credited to the page that superseded it — for `luci-app-filemanager` that is `.cbi-button-save { display: none !important }` bound to somebody else's config form for the life of the document, reproduced as a System page that came back with no Save button and stayed that way. The router now names the owner for the length of a cold require, which is the window where the require IS the render and cannot be stopped.

- **The type ladder survives an engine without `round()`, and the theme's real browser floor is written down.** `round()` in `calc()` is the youngest thing this theme depends on — Chromium 125, Firefox 118, Safari 15.4, years after `:has()`, `color-mix()` and `@layer` — and a custom property that uses it does not degrade: it parses, then fails at substitution, so `font-size: var(--fs-type)` computes to `unset`. Measured by serving a sheet with the function renamed: 5881 of 5912 elements on the Overview change, body type goes 13px → 16px, 5880 `font-size` and 5733 `line-height` declarations are lost, and `--fs-control-h` takes every field's min-height with it. The ladder is declared plainly now and rounded inside an `@supports (width: round(1px, 1px))`, so such an engine keeps every size and pays a fractional pixel at the two non-default densities — verified both ways on the router, including the simulated no-`round()` case.

- **Two selector lists stopped taking their `:has()`-free half down with them.** An engine that cannot parse one selector discards the whole rule, so `base/95-luci.css`'s card labels and `theme/25-progressbar.css`'s ordinary form-row meter — neither of which needs `:has()` — were lost on Firefox older than 121 along with the table selectors they were grouped with. Each list is now one rule per shape, with the declarations they share pinned as `@mirror` so the copies cannot drift.

- **The current page is marked in the menu under Windows High Contrast, and a long hostname can no longer grow the bar without limit.** With `forced-colors: active` the active item's two cues — a 10 %-alpha accent background and the box-shadow rail — are both dropped by the OS, and measured across all twelve menu links every one reported the same weight, colour, border and shadow: the page you are on was not marked at all (screen readers were fine, `aria-current` is on the link). It carries a real 3px `Highlight` border there now. Separately, `.fs-wordmark` had a width cap and no line ceiling, so the bar grew downwards instead: measured at 1280px, 63 characters — the kernel's own nodename limit — gave a 73px bar, and a hand-set 4000-character hostname gave a 4273px one with the page starting below it. Three lines is past every real hostname and still a bar; the rest is clipped.

- **The Appearance page's colour fields told the truth about hue-mode axes for the first time.** A colour set as a hue is applied through a relative `oklch()`, and a computed colour keeps the space it was authored in — so `getComputedStyle` returns `oklch(0.54 0.19 300)`, which the readback happily parsed as an rgb() triple. Every consumer believed it: the hex field, the `<input type="color">` swatch beside it and the WCAG verdict. Measured on the stand with `tint=120, accent=300`: the near-white green canvas, whose real text contrast is about 16:1, printed **#010078** and "Too faint to read on the canvas" — and confirming the swatch would have written that navy over the admin's own hue. The colour is rasterised into a 1×1 canvas now and read back as pixels, which is the method `tools/export-tier.mjs` already uses against exactly this trap; the string parse survives only as the fallback for an engine with no 2D context. Same page, same axes, after: **#f6faee** / "Easy to read on the canvas" and **#824aca** for the accent.

- **A browser that refuses to store preferences is told so, instead of being told everything is saved.** With site data blocked (Chrome/Safari "block all cookies", Firefox `dom.storage.enabled=false`, several WebViews) every write threw and was swallowed, so each axis applied on screen and persisted nothing — and because `current*()` then read the ROUTER default back, the comparison behind the Save row was true no matter how far the page had been dragged from it. The one control that IS the status sat disabled reading "Saved as default" while the page was painted in three axes that default does not carry, and a reload dropped all of them. The preference layer now remembers that a write failed and the Appearance tab says it: the button stays enabled — pushing this browser's look to the router is the one thing that still works — with a line explaining that a change here lasts until the page is reloaded.

- **An install whose uci writes fail is retried instead of being recorded as done.** `30_luci-theme-footstrap` ended in an unconditional `exit 0`, so a full or read-only overlay, a locked `/etc/config/luci` or a mid-upgrade ubus left the theme unregistered while OpenWrt's `default_postinst` — which deletes a uci-defaults script only when it exits 0 — deleted the script that would have retried. The marker file was written regardless, so the NEXT install took the upgrade branch, which by design never activates a theme: one unwritable file turned into a permanently unthemed router, silently, and the Makefile's `>/dev/null 2>&1` swallowed even the uci errors. Every write is checked now (deletes excepted — `uci -q delete` on an absent entry exits 1 as a matter of course); a failed run prints why, leaves the marker unwritten and exits non-zero so the next boot runs it again. Reproduced on the 24.10 container by making the config unwritable: before, `EXIT=0` with the theme unregistered and the marker present; after, `EXIT=1`, no marker, and the reason on stderr.

- **An uploaded background that could not be recorded is taken back off the router.** The wallpaper and pattern uploads write the file first (cgi-upload) and the token second (uci), and the second half fails on its own — no `settings` section yet, a narrowed ACL, ubus busy. The page showed the rpc error, which reads as "nothing happened", while the image sat in `/etc/footstrap` at mode 0644 and was served **without a session** at `/luci-static/footstrap/bg`, because the `/www` symlink does not depend on the token. Remove is hidden exactly when the token is empty, so the page offered no way to delete what it had just published. The file is now rolled back when the token cannot be written, and a rollback that itself fails is appended to the message, because at that point the admin has to know the file is there.

- **Remove now reports the router's refusal instead of reporting success.** Both remove paths discarded the rejection from `file.remove` on the grounds that "already gone is success" — but the catch discriminated nothing, so a read-only overlay, an immutable flag or a path replaced by a directory ended the same way: preview gone, button gone, token blanked, and the file still on flash and still fetchable without a session. The call is declared without `reject: true` now, which makes the ubus status a NUMBER the code can branch on: "not found" is success, everything else is an error the admin sees.

- **The one-liner installer survives an OpenWrt release the feed has not published yet, and a rotated feed key.** The parsed-branch path wrote `releases/<branch>/…` into the repository list without ever asking whether the feed carries it — so the first 26.x router would have had a 404 line written, `apk update` would have failed under `set -e` before the theme was installed, and a re-run would have taken the "already configured" path and died in the same place, leaving every later `apk update` on that router failing too. It is probed now, exactly like the fallback path already was, and falls back to the newest branch the feed answers for (sound here because the package is noarch with `+luci-base` as its whole dependency list). The signing key is fetched on every run rather than only when the feed line is written, so a key rotation is repairable by re-running the script the header promises can be re-run.

- **A browser that refuses localStorage gets the router's saved Appearance defaults instead of none of them.** The pre-paint that stamps twenty of the twenty-one axes wrapped everything in ONE `try`, and its first statement read storage — so in Firefox with `dom.storage.enabled=false`, in Chrome/Safari with cookies blocked for the site, and in several WebViews, a `SecurityError` on that line skipped the whole block. Dark mode still applied (it guards narrowly, three blocks up), while palette, density, rounding, wallpaper, the pattern url/size/strength/ink, the five colour axes, the four surfaces, the login photo, tint strength and photo dim were never applied at all: the page painted the built-ins, the Appearance tab read the router defaults it was not painted in, and Save-as-default greyed itself out because both sides of the comparison resolved to the same unused values. Each read is guarded on its own now, which is what the live applier's `lsGet()` has always done — storage failing means "this browser has no override", not "this router has no defaults". Measured on the stand with storage made to throw: before, `data-palette` and `data-density` absent and rounding at the built-in 12px; after, the router's `bootstrap` / `large` / 4px. `npm run axes` moved with it — its "does head.ut read this key" derivation only knew the bare `localStorage.getItem(` spelling, so it silently went from 15 keys to 4 the moment the pre-paint started guarding itself, and still reported OK.

- **`prefers-contrast: more` no longer republishes one grey twice to every app reading the export ramp.** That media query re-states the ink tokens, and it set `--fs-faint` to `--fs-dim` — which are `--text-color-low` and `-medium`, the pair `02-tokens.css` spends twelve lines keeping apart. No gate saw it, because nothing emulated the query. `tools/export-tier.mjs` now runs its whole contract a second time with `prefers-contrast: more` on (the six untinted combinations — the query moves the inks, the tint moves the surfaces, and the first pass already walks the wheel), which turns the ramp promise into something measured there too. It fails on the old value, which is how the replacement was chosen: the window is narrow, and 82% of `--fs-text` is inside it — 80% drops the fainter ink to 4.51:1 on footstrap dark's `--fs-panel2` and 84% flattens the high-to-low spread to 0.098 against the 0.10 the tier promises. 82 clears both at 4.68:1 and 0.110.

- **The package build survives a checkout path with a space in it, and leaves no temp file behind when it fails.** `strip-shell.sh` and `strip-templates.sh` both iterated `for f in $(find "$DIR" …)` — the path was quoted inside `find` and then word-split by the shell around it, so a clone under `~/My Projects/…` fed the loop two halves of a directory name and the build failed pointing at the tree rather than at the path. Both walk a file list now, and both carry the single `trap` the repo's other scripts already use: under `set -e` an awk failure used to leave `<file>.tmp<pid>` beside its target, and since `tools/stage.sh` runs these over the STAGED payload, a leftover `30_luci-theme-footstrap.tmp1234` would ship in `/etc/uci-defaults/` — a file the router executes and deletes on its next boot. In the same pass `tools/check-packages.sh` strips the padding BSD `wc -l` writes, without which the gate compared `2` against `       2` and failed on a correct package on the maintainer's own platform while passing in CI, and the uci-defaults script reads `${PKG_UPGRADE:-}` rather than a bare expansion that would abort the whole registration under `set -u`.

- **The dev router's translation catalogue is named the way the release names it again.** An earlier commit in this round moved `dev-sync.sh` to `footstrap.<lang>.lmo` on the grounds that luci.mk installs `<po basename>.<lang>.lmo` — but nothing released comes from luci.mk: owfeed bundles the catalogues inside the theme package under `footstrap-theme`, deliberately, because a v0.8.4 router still owns `footstrap.<lang>.lmo` through the old `luci-i18n` package and the same path would be a file conflict apk refuses. `lmo_load_catalog` globs `*.<lang>.lmo`, so the two names coexist and glob order decides which strings a maintainer sees — exactly what the comment above the loop warns about.

- **A quoted `::` no longer lets the chrome fence rewrite a third-party rule into one that matches nothing.** `fenceSelector()` found the pseudo-element boundary with `indexOf('::')` on the RAW selector text, in a file whose own header rules that every scanner of that text must read the masked copy first — and `::` is legal inside a quoted attribute value, where an IPv6 literal puts it: `[data-addr*="::"]` came back as `[data-addr*=":where(:not([data-fs-chrome],[data-fs-chrome] *))::"]`, and `a[href*="[::1]"]` was cut in the middle of its own value. Both are still valid CSS, so the setter reported success and the app simply lost the rule with nothing in the console. The split point is found on the mask and sliced out of the original now, exactly as `selectorParts()` does it; verified against the real bodies — the two IPv6 selectors come back untouched, `.cbi-button::after` still fences before the pseudo-element, and `[title="a::b"] .x::after` splits at the right one of its two.

- **A throw while the Appearance tab is being built no longer kills the tab for the life of the page, silently.** `mount()` sets a re-entrancy flag, calls `render()` and clears the flag in `.finally()` — but `render()` was `Promise.resolve(build())`, which runs `build()` as its ARGUMENT, i.e. synchronously and before any handler is attached. A throw in those 600 lines (a `ui.Select`/`ui.RangeSlider` shape that changes under us is the realistic case) therefore unwound out of `mount()` into the MutationObserver that called it: the flag stayed set, the guard on the first line bailed on every later mutation, and the `.catch` written for exactly this printed nothing. `render()` defers the build one microtask now, so the same throw lands in that `.catch` and the next navigation to System → System tries again. Re-measured on 25.12 and 24.10: the tab builds with its 24 rows, and still rebuilds after leaving the page and coming back.

- **The theme's Log out control inherits LuCI's own translation instead of rendering in English.** The chrome's strings are deliberately msgctxt-free so they collect luci-base's translations in the ~40 languages this theme ships no catalogue for — but the msgid was `Logout`, which is nobody's msgid: luci-base has `Log out`, translated in every language it ships. Renamed, and the theme's own ru/es catalogues re-attached to it. Of the five chrome strings, two now collect (Skip to content was already one); Menu, Collapse menu and Search stay bare so a future luci-base string can adopt them.

- **Two dead CSS rules and one dead declaration, each kept alive by a comment that was no longer true.** `theme/60-inputs.css` hid `.cbi-select::before` "because base still names it in the disabled list" — but nothing in `styles/` gives that pseudo-element `content` any more, so it generates no box and both rules paint nothing; `base/70-buttons.css` set `border-color` on the page-actions Save button, which `theme/55-buttons.css` overwrites with the `border` shorthand in a later layer, so the colour was never once painted. The file's own comment 70 lines up makes exactly that argument for its siblings.

- **Roughly sixty comments now describe the code beside them.** The sweep checked every claim that could be checked, against the source it names — upstream LuCI included — and the corrections fall into a few shapes. Names that moved: the Appearance panel is a TAB, not a popover, in twelve places across `fs-prefs.js`, `fs-widgets.js`, `fs-version.js`, `fs-search.js`, `menu-footstrap*.js`, `axes.mjs`, `search.ut` and the uci-defaults script; `data-fs-count` is `data-fs-badge`; `header.ut` in `fs-prefs.js` and `fs-sheets.js` meant two different files, one of them luci-base's. Counts that drifted: eighteen axes are twenty-one, three named defaults are five, two palettes are three (a `bootstrap` colourway was added and eight docs still said two), sixteen style files are thirty-nine, seven `Build/Prepare` steps are six, `form.js` emits the forcing utilities four times and not fifty-nine. Measurements that went stale as the values under them changed: eleven contrast ratios across `03-palettes.css` and `02-tokens.css` (the largest 0.9 off), the source and built sizes of the stylesheet, the templates and the token mangle, and the hover cue's own argument — `filter` recolours the ink as well as the fill, so `brightness(.90)` lands at 4.94:1 rather than the 6.16 the comment claimed, which is still the right choice for the reason underneath (brightening breaks AA at 4.08). And causes that were wrong even where the symptom was real: a class-based pane probe failed because a modern `form.js` pane carries no class, not because the panes are nested; `90-responsive.css`'s dropdown cap fights a rule in `theme/65-dropdown.css`, not one in base; the `.modal.login` button rule is inherited coverage vocabulary, not a live control; `dev-sync.sh` named a build command for `po2lmo` that cannot work (`plural_formula.c` is generated) and wrote its catalogue under a basename the package does not use, which is fixed rather than re-described.

- **Two template guards that could not fire, and one that hid a contract.** `partials/head.ut` defaulted `fs_defaults` to `{}` although its single include site always builds and passes it — a `?? {}` that only hid the requirement from a second caller — and read `dispatcher.lang ?? 'en'` thirteen lines above printing the same value bare into `lang="…"`; the dispatcher sets it unconditionally and returns `'en'` when nothing matches. `strip-shell.sh`'s heredoc refusal scanned every file under `root/`, including the two it never rewrites, so a `<<` in the rpcd ACL or the uci config would have aborted the package build for a hazard that cannot apply to them; it runs over the files the loop actually edits now.

- **The bootstrap colourway's two quiet inks are two colours again in dark mode.** Making `--text-color-low` follow the theme's third ink was the point of the previous round — the export name apps print muted text in had been a duplicate of `-medium` — and in this one palette the fix had immediately collapsed back onto one value: `--fs-faint` was raised to `#9a9a9a`, which is what `--fs-dim` already carried, so `-low`, `-medium` and `--fs-eyebrow-color` all resolved to the same grey there while the other five palettes kept them apart. The raise itself stands, because AA is what forces it: on a tinted `--fs-panel2` the old `#969696` measures 4.46:1, and `#9a9a9a` is the first step that clears the floor. So the floor pins the fainter tier and the step between them comes from above instead — `--fs-dim` moves up 12 channel steps, the same distance the hicontrast dark ramp puts between its own two, leaving 191 / 166 / 154 under bootstrap's `#bfbfbf` body ink. Bootstrap's own muted grey (`#7f7f7f`) is darker than either, so both tiers were already this palette's rather than bootstrap's; one step more of that is cheaper than two export names that cannot be told apart. Found in review on openwrt/luci#8903.

- **The bootstrap colourway's light text is as readable as the default palette's.** It reproduces `luci-theme-bootstrap`'s own values, and those put the body ink at `#404040` and the muted tier — LuCI's page descriptions and every field title — at `#6a6a6a`: 10.4:1 and 5.4:1 on white, the second of which is the same "help text you have to lean into" the default palette had just been corrected for. Matched to that palette's light ramp instead, ratio for ratio: 15.7 / 11.7 / 10.0 against its 15.8 / 11.8 / 10.0, in neutral greys so the colourway still reads as bootstrap. What this palette copies is bootstrap's hue, not its readability — the same trade it already makes on the four semantic colours, none of which clear AA at bootstrap's own values.

- **A menu.d stylesheet is matched by its whole path, not by the tail of it.** `documentCarries()` asked whether this document already holds the sheet a node names, and compared hrefs by suffix on the grounds that the resource base was not the theme's to assume. It is: `header.ut` hands the same `resource` value to the runtime that the template prints, so `L.resource(css)` reconstructs the server's href byte for byte and only the cache key has to come off. A suffix is what that assumption cost — anchored at nothing but a `/`, `custom.css` matches any sheet ending in that filename, and two in-tree apps put exactly that in `<head>` at module eval: `luci-app-adblock` and `luci-app-banip` both append `L.resource('view/<app>/custom.css')`, outside `#view`, where this module disables rather than removes them, so they stay for the life of the document. Measured on the router: standing on Adblock → Feeds, a node declaring `"css": "custom.css"` read as already-carried and the router swapped into a page with no stylesheet linked at all; with the whole path compared, the same click is a full load and the page arrives with its sheet. Equality also keeps the failure safe in the direction that costs only speed: `L.path()` drops a part that leaves its charset — no `+ ~ ( ) @ ! ' $ &`, nothing non-ASCII, no leading `/` — while `head.ut` prints the value raw and uhttpd serves such names without complaint, so a third-party node naming one still gets its sheet linked and pays a full load on every entry into that page. A suffix match covered those names, and losing them is what closing the false positive costs; no in-tree node sets `css` at all. Found in review on openwrt/luci#8903.

- **An empty table no longer prints "This section contains no values yet" across its own totals row.** The placeholder plate was `position: absolute; bottom: 0` inside the `position: relative` table — the bottom of the whole TABLE, which is the same place as its own row only while the placeholder is the last row there is. `form.TableSection` renders its `footer` into a `<tfoot>` after the `<tbody>`, so every empty section that declares one had the two printed on top of each other: measured on `luci-app-dockerman`'s Containers, Images and Volumes tables (issue #36) as a **1190×35 overlap, the full width of the table**, identically on Blink, WebKit and Gecko 153. Dropping `bottom` leaves the box at its static position — where its row actually is — which is what was meant; the reserved row height holds that space open, and the plate is now padded to exactly that height so it cannot hang out of the frame at either end (measured on Wireless, which pads its cells 10px and had the plate 4px below the border, and again in the carded state, where the card's row inset left 41px of the 63px the plate needs). Everything else on the page is untouched: a computed-style diff over 15 pages at 1440px and 390px moves **27 elements out of 18 425**, every one of them a placeholder row or its cell.

- **A key/value table's first column can no longer be starved to one character by a huge value.** Cells break `anywhere` so an unbreakable value cannot hold a column open, but that costs a min-content of one character — and auto table layout hands width out by each column's max-content, so a two-column table whose value is one enormous token squeezes the key column down to that character and the header above it with it. Measured against `luci-app-dockerman`'s Environment table, which prints `JSON.stringify()` of every field `docker info` returns: at 8 000 characters of value the key column fell from 95px to 55px and "Driver" began to wrap, and on the reporter's own host it reached about one glyph, so the column header read `E N T R Y` straight down the page (issue #36). The first column breaks at word boundaries now — the same trade the header row already makes, for the same reason: it is the row's identity and it is what you read the table by. A carded row is exempt, because once every cell is on its own line there is no neighbour left to starve it. Zero width changes anywhere on the stand's 15 measured pages.

- **A table now cards when it is narrower than its own content needs, and the width at which that happens is computed per table.** `overflow-wrap: anywhere` gives a cell a min-content of ONE CHARACTER, so a data table can be starved to a ribbon of fragments and still report — truthfully — that it fits. Reported from a hardware router at 700-790px of window: the DHCPv4 lease table cards there, because its `nowrap` IPv4/MAC/IAID columns give it a floor and it really does overflow, while the DHCPv6 table beside it breaks the DUID THROUGH — 5 lines at 674px of room, 7 at 654px, against one line at 1160px; the reporter's screenshot shows three characters to a line, twelve lines tall. The associated-stations table never carded at all above the 568px cramped floor, for the same reason. `fs-fit.js` grew `wordFloor()`, which returns the narrowest a table can be without cutting through a value: per column, the width of the widest WORD it has to show, in that column's own font, summed. **No threshold is picked anywhere** — on the reporting router the number is 935px for the DHCPv6 leases, 966 for associated stations, 645 for the v4 leases, 794 for Processes, 550 for Connections and 381 for Startup, so the two tables that were unreadable card at roughly a 1000px window while the four that were fine stay tables until the room they actually need runs out. Both rules evaluated over the same DOM: **15 of 136** table-states change on the router, **5 of 88** on the stand. The engine cannot be asked this question — Blink returns the same table min-content for `normal`, `break-word` and `anywhere` (measured at 645px on Processes while its widest word alone needs 367), so the floor is computed with a canvas, sampling the font once per column and measuring only each column's longest-by-characters word; both approximations are stated in the function and take the walk over Processes' 114 rows from 6ms to about **1ms**.

## [0.12.3] — 2026-08-11

### Changed

- **The router no longer re-derives what fs-sheets.js knows about stylesheets.** The `menu.d`-`css` guard added last round scanned the document for the sheet itself, and with it came a piece of knowledge that belongs to the other module: which sheets survive a swap. It now asks — `sheets.documentCarries(path)` — and the module that owns sheets answers, so the router decides only what to do about the answer. Inside `fs-sheets.js` the same move went one level down: the "a sheet inside `#view` dies with the swap" test was written out three times as `el.closest('#view')` in `documentPoisoned()`, `scopeToCurrentPage()` and `dedupeViewSheets()`, and is now the named predicate `outlivesPage()` those three and the new query share. The condition is a fact about position; the name is what follows from it, which is the part every one of those call sites actually means. Behaviour re-measured on the router: standing on `luci-app-nlbwmon`'s page, whose view injects its stylesheet inside `#view`, a navigation to a `menu.d`-`css` page is still a full load and still arrives styled, while eight ordinary client navigations through ssclash, justclash, homeproxy and stock pages remain swaps in one document with no console errors.

- **Three values the last rounds left written twice now have one source each.** None of it changes a pixel — the gallery diffs clean in both modes and 342 measurements across 114 router pages at three widths move nothing — but each was a copy waiting to drift. The chosen-row rail (`inset 2px 0 0` accent) was stated in the open dropdown's row, in a native `select option:checked` and a third time inside the focused row's ring; the first two are pinned to each other by `tools/mirror.mjs`, the third was outside that net, so it is now `--fs-row-rail` and the ring references it. The meter's "value beside the bar" geometry was written twice with the same four declarations and two different gutters — one `var(--fs-space-2)`, one a literal `8px`, which is that token — for the CBI form row and the data-table column; the geometry is stated once for both selectors now and the only thing that actually differs, how much room the out-of-flow value needs, is the knob `--fs-meter-value`. The bare meter's own 4px gap joined the scale in the same pass: every other gap in the theme scales with the density axis and that one did not.

- **The dev toolchain moved to playwright 1.62.1.** A patch release in the `dev` dependabot group, and the only thing in this repository that drives a browser: `tools/a11y-gallery.mjs`, `tools/export-tier.mjs` and the computed-style diffs all launch chromium through it. Nothing under `node_modules` ships to a router. All gates green on the new version.

- **`npm run axes` now holds the uci field name each axis reads, which is the hole `pattern_ink` went through.** The factories reach the router default through `window.__fsSD`, and they name the field two ways: `enumAxis`/`colorAxis` derive it from the localStorage key, `propAxis`/`surfaceAxis` are handed it. Nothing checked either against the template that emits those fields, so `fs-pattern-ink` asking for `pattern-ink` while head.ut prints `pattern_ink` was invisible to every gate — the axis then reports the built-in default however the router is configured, and Save-as-default writes that built-in over the admin's stored value, all silently. The gate now runs the deriving factories' **own** formula, lifted out of `fs-prefs.js` and compiled, rather than restating it: written the obvious way it would hold head.ut against itself and stay green while the JS said something else, which was measured — a version with the hyphen fold reverted to a bare `slice(3)` passed the restated check and fails the derived one. `surfaceAxis` joined the key scan in the same pass, so the four surface axes are covered by the css-orphans check they had been missing (21 keys → 25). Found in review on openwrt/luci#8903.

- **The webfont comments now say what the package does and where the installer is, instead of pointing at a file that is not in it.** Four comments named `fonts/set-font.sh` as though it sat beside them; it lives in this repository, not in the package, and deliberately so — it names third-party font hosts, which is exactly what the theme may not carry. What the package ships is the **serving half**: it reads `font_sans` / `font_mono` / `fonts`, serves whatever is in `/etc/footstrap/fonts` through the symlink uci-defaults creates, and keeps that directory across a sysupgrade. So the comments now state the manual path too — drop the `.woff2` files and a `fonts.css` beside them, then `uci set footstrap.settings.fonts=<md5>` — which is all the script automates. In the same pass, `fs-sheets.js`'s page-ownership example was corrected against the in-tree app rather than the release build it was measured on: in `luci-app-filemanager` only `HexEditor.js`'s injector runs at module eval (the view's own sheet is injected from `render()`), and the selectors that make either sheet invasive are the bare ones — `:root`, `.cbi-page-actions`, a `td:last-child` riding as the second half of a pinned selector — not the `#file-manager-container .hexview:focus` first quoted, which the module's own `pinnedToApp()` test correctly clears. Found in review on openwrt/luci#8903.

- **Three comments that named a label, a rule and a LuCI file the tree no longer has now name what is there.** The `uci-defaults` note on the background upload still called the control "Appearance → Background image", a string nothing renders since the axis became three-valued — `fs-appearance.js` builds the row as Wallpaper with the options Pattern and File, which is what the sibling upload eight lines below it already said. `propAxis`'s worked example claimed the sd() field name is passed in explicitly because it is "NOT the key minus `fs-`", offering `'fs-tint-strength' -> tint_strength` as the case — exactly what the hyphen fold in `enumAxis` and `colorAxis` now produces; only one instance of five genuinely needs the argument, and it is a rename rather than a spelling (`'fs-radius' -> rounding`). And `fs-sheets.js` justified page ownership with `view/status/cpu.js` "and its four realtime siblings" injecting `svg text { fill: #eee; font-size: 9pt }` at module eval: that file exists on none of the four dev routers, and the realtime graphs style their SVG text with an inline `style=` attribute instead — stock LuCI adds nothing to `<head>` on 24.10/25.12 at all. Re-measured on owrt2512 against what actually injects there: `luci-app-filemanager` (a stock app, two `<style>`s at module eval) and `luci-app-ssclash` (four more as Ace initialises). With ownership removed from `documentPoisoned()`, leaving either page is a full load, 5 runs of 5; with it, all 5 are in place — medians 24 ms and 27 ms, against a page that injects nothing as the control. Found in review on openwrt/luci#8903.

### Fixed

- **The light theme's secondary text is no longer a whisper: page descriptions and field titles went from 5.2:1 to 11.8:1.** LuCI writes a page's explanation under its title and every form label in one muted tier, and this theme took the GitHub-light greys for it — `#656d76` and `#68727e`, which measure 5.2:1 and 4.9:1 on a card. That clears AA and still reads as help text you have to lean into, which is the wrong trade for pages whose descriptions are the part you read once and act on. Reported on openwrt/luci#8903 by @hnyman, reading the light theme on a real router; four candidate strengths were rendered on the same page and the second-darkest was chosen. The tier is now `#33383d` / `#3d4348` — 11.8:1 and 10.0:1 — still a step below the 15.8:1 body ink, which is what keeps a label a label. The hicontrast palette moved with it, to 13.5:1 and 12.0:1: its own note promises "genuinely above the default palette", and that promise is relative, so it broke the moment the default passed it. Two knock-on corrections came out of the gates rather than the eye: `--text-color-low`, the export name apps print muted text in, had been a duplicate of `-medium` on the grounds that the fainter ink is illegible in dark — with light's tier moved, the duplicate flattened the exported ramp to 0.082/0.094 against the 0.10 spread it promises, so `-low` now follows `--fs-faint`, the theme's real third ink; and in the bootstrap palette's dark mode that ink measured 4.46:1 on a tinted panel, so it gives way to the step above it. 2856 export-tier checks across 42 palette × mode × tint combinations pass, axe is clean across all 18.

- **A page whose stylesheet only the server can emit is no longer reached by a swap.** A menu.d node may name its own sheet (`"css": "view/foo/foo.css"`) and `partials/head.ut` links it from `<head>` on a full load — but a client navigation replaces `#view`'s children rather than rendering a document, so nothing produced that link on the way in. The page therefore looked one way when reached by URL or F5 and another when reached by clicking its menu entry, with the app's CSS simply missing on the second path. The router now declines such a navigation exactly as it declines a poisoned document: `navigate()` returns false when the incoming node names a `css` this document does not already carry, and the browser's own full load emits the link. It costs ONE full load per such page — after it the `<link>` is in the document, the test passes, and every later visit is a swap again, with `fs-sheets.js` owning the sheet and re-lighting it per page. The scan skips a `<link>` that lives inside `#view`, which is the one shape `fs-sheets.js` needs no handling for because it dies with the swap — `luci-app-nlbwmon` returns `E('link', { rel: 'stylesheet', href: L.resource('view/nlbw.css') })` from `render()`, so standing on its page that sheet IS in the document and is exactly the sheet the next `dom.content()` throws away. Measured with a menu.d node naming `view/nlbw.css`: counting the in-view link, leaving that page was a swap and the incoming page arrived with no sheet at all; skipping it, the same click is a full load and the link comes back in `<head>`. Injecting the `<link>` from the router would also have worked and is deliberately not done: it would put the theme in charge of fetching and ordering a foreign stylesheet, which is the job `fs-sheets.js` exists to keep out of the theme. Measured on imm2512 with a menu.d node carrying `"css"` and the `css: 'string'` schema line added by hand: cold click from the Overview is a full load and the rule paints, leaving is a swap, returning is a swap and the sheet lights again — two document loads for the whole sequence, no console errors, and ordinary pages still swap. On a `luci-base` that predates the schema entry the property never reaches the client, so the test is never true there. Found in review on openwrt/luci#8903.

- **On a phone the Memory and Storage figures no longer print through the end of their own label.** The value on a meter row is out of flow — the bar's `::after`, pinned over its far edge — so the only thing keeping it off the label is a reserve on the label's padding, and the two are sized by different things: the reserve is a fraction of the CARD, the value is however wide LuCI's formatter made it. `16.66 GiB / 16.66 GiB (100%)` measures 218px in the mono face at `--fs-type-xs`, and 50% of a 380px phone card is 190 — so the figure ran straight into the label: "Дисковое пространство330.54 MiB / 7.98 GiB (4%)", reported from a 390px screen. Measured across the range on the router: the reserve is at its cap and clear of every value from a ~460px card up, and short of the longest ones below that, so the cap is raised to 230px AND the row stacks below `fs-view` 560px — the label keeps the whole line, the bar drops by one `--fs-type-xs` line, and the value sits right-aligned in the band between them. It costs one line per row on a phone and cannot collide at any label length; mount-point labels (`/dev/vdb1 (/etc/resolv.conf)`) stop wrapping into two lines as a side effect. Nothing changes above the threshold: across eight router pages at 1400/1024/560/390px, before against after, the only rows that move are these, and only at 560 and 390 (row 43px → 59px, three fewer wrapped label cells).

- **The log filter bar keeps each filter on one line instead of breaking a label away from its control.** Both log views build the bar as a run of inline text — `tools/views.js` (LogreadBox: the System Log and every third-party page built on it) and `view/status/dmesg.js` (the Kernel Log) emit bare rows of label / control pairs with nothing around a pair — so inline flow breaks wherever the line runs out, and on a phone that is between a label and the control it names. Reported from a 390px screen: the second `Не` sat alone at the end of one line while the `уровень:` it inverts opened the next one without it, and `Макс. строк:` broke INSIDE the label, leaving `Макс.` above `строк:` and the field they belong to. The rows are flex now, so a wrap can only fall between items and a label is one unbreakable item; a field may SHRINK to share the line but none of them GROWS past its own width, which is what keeps `Макс. строк:` a small box beside a wide search field without any rule having to name it. The one field that does grow states itself: `input:not([type])` is the free-text filter in both views — every other input under `#content_syslog` declares a type (`checkbox` for the four inverts and the sort flag, `number` for Max rows and for the Kernel Log's boot-time range) — and it is the only one whose content has no length. Below 560px every field takes its own line with its labels above it: no flex rule can bind a label to the field that follows it, but a full-width basis can, because the field always starts a line. That holds for every row of both views — the range pair, the severity select with its trailing `and above`, the lone sort checkbox — without any of them being named or counted, and it is one rule rather than a grid template that would have to know how many children a row has. The two tiers are DISJOINT container queries rather than a base rule and an override, so neither can win or lose by source order — the trap the first cut of this file fell into, where generalising the row selector silently out-specified two rules meant to override it (the Max-rows cap and the narrow layout both stopped applying, measured: the number box stretched to 510px against 98px at 1280). Scoped by shape rather than by page or id: `data-page` differs between the two logs, a third-party box has neither, and the ids belong to LogreadBox alone — the Kernel Log's rows carry `logFromTime`, `logToTime`, `invertLogRangeTime`, `invertSeverity` and `invertAscendingSort` instead. Measured on both userlands at 360/390/412/768/1024/1280/1536/1920: nothing overflows the view, every row is one line above the threshold and one field per line below it, and both number fields hold their widest realistic value — including the Kernel Log's `1209600.000000`, which an earlier cut of this fix had capped at 12ch. Found in review on openwrt/luci#8903.

- **A multi-select dropdown draws its options in the theme's own face again, and a chosen row stops wearing a broken frame.** Three separate slips in one widget, all visible at once on `luci-app-modeminfo`'s Bands page (issue #32). **The font**: `ui.js` wraps every row of a MULTI-select in `<form><label>…</label></form>`, and `.cbi-value-field *` in theme/60-inputs.css hands mono to every descendant of a field — it matches that form and that label directly, while the menu's own `font-family: sans` only reaches the `<li>`. So the same widget drew two faces depending on one option: a single-select list, whose text sits in the `<li>` itself, came out sans; every multi-select came out mono, in the open menu and in the closed control alike, which is what makes a wordy option list (`3G Band 1`, `LTE B1`) read stretched. Measured on the router with `ui.Dropdown`: `<li>` Manrope, its `<form>`/`<label>` JetBrains Mono. An option label is a LABEL, the same distinction `<strong>` already gets. **The rail**: a chosen row is painted with an inset 2px accent bar, and the row has an 8px radius, so the bar is drawn as an ARC — fine as the single-select cue it was designed for, one row at a time, and wrong down a column of them, where three chosen bands stack three blue crescents against the menu's edge. A multi-select row says "chosen" with its CHECKBOX, a non-colour cue in its own right, so it no longer also carries the rail; a single-select row has no checkbox and keeps it. **The ring**: `ui.js` focuses a row as it opens the menu, and the UA answers a programmatic focus with `outline: auto` — a system-blue capsule drawn OUTSIDE the row, following its radius, on every dropdown that already holds a value. It wears `--fs-accent-soft` inset now, like every other control in the theme, and inset because the menu clips its own overflow. The gallery gained the case that would have caught all three (`docs/gallery.html`: an open multi-select, in a `.cbi-value-field`, with two rows chosen) — it had only ever rendered the single-select shape, which is why the theme's own note about axe never seeing an open dropdown was true. Axe now measures it, minus one exclusion stated in `tools/a11y-gallery.mjs`: LuCI's checkbox is presentational (out of the tab order, clicks cancelled) and its label neither wraps it nor carries `for`, so the `label` rule fires on markup no stylesheet can fix. Across the 668-element gallery the whole change is 12 font-family swaps, 2 rails and their box geometry; across eight router pages at four widths, nothing moves at all.

- **A meter that IS a labelled row's field puts its value beside the bar, not above it.** The placement above the bar assumes the shape the Overview has, where the meter owns a full-width line and its name sits on the line above — there the value lands at the far end of the name's own line and the two read as one row. A `.cbi-value` row is the other shape: the name is already in the left column, on the bar's own line, so a value floating above the bar has nothing to pair with and lands against the row divider, nearer the row above than the bar it belongs to. Reported against `luci-app-modeminfo`'s Antennas page, where every card carries three of these and every dBm figure read as though it belonged to the meter above it (issue #32). The row is now `name | meter | value` on one line, with the values aligned in a column because the reserve is fixed (`2 x --fs-space-10`, enough for `-140.0 dBm`) rather than shrink-wrapped. Scoped to `.cbi-value-field > .cbi-progressbar`, which is exactly "the meter is the field of a CBI form row": the Overview's meters sit in a `.td` and the package manager's in a bare `.controls` div, and both keep the value above the bar — verified unchanged, along with the whole of eight router pages at four widths. Two of these rows joined `docs/gallery.html` beside the bare meters, so the two shapes are now checked side by side.

- **A table header no longer shreds its labels one character per line, and a PID no longer breaks in half.** Every cell carried `overflow-wrap: anywhere`, which exists so an unbreakable value — an ICCID, a DUID, a base64 key — can never push a table outside its card. Its price is a min-content contribution of ONE CHARACTER, and an auto-layout table hands the surplus to whichever column asks loudest: with every text column's floor at one character, the header row is what pays. On Status → Processes at 1228px against a Russian catalogue, where the actions column is `nowrap` and 477px wide, `PID` came out as "PI/D", `Владелец` as "ВЛ/АД/ЕЛЕ/Ц" and `root` as "roo/t", with the header row 104px tall. The property is now set per role — a VALUE may still break anywhere, a LABEL breaks at words — so the header row's floor is its longest word again: 54px, every label and every owner cell on one line, the value columns at 47/94/152 against 39/49/90, and the table still inside its card to the pixel. The PID column takes the same `white-space: nowrap` the MAC column on Wireless and the IPv4 column on DHCP leases already carry, for the same reason a MAC must not split (issue #5): a PID is atomic, and it was breaking on 23 of 26 rows where stock `luci-theme-bootstrap` breaks none of the same 26. Two knock-on effects, both wanted: the header row is shorter in English too (71px against 87), and at ≤1024px in Russian the table now cards instead of standing — `fs-fit`/`fs-select` measure whether the content fits, and what used to "fit" was a header column one character wide. Across eight router pages × four widths, before against after, nothing but Status → Processes moves at all, and across the 616-element widget gallery in both modes the whole change is `overflow-wrap` on 17 `.th` elements — no box, no colour, no layout. Measured on both userlands (imm2512/apk 25.12.1, imm2410/opkg 24.10.6). Reported by @Schiz23 in issue #32.

- **The realtime graphs are no longer framed in black.** Every stock realtime view writes `border:1px solid #000;background:#fff` inline on the box it draws into (`bandwidth.js`, `load.js`, `wireless.js`, `connections.js`, `channel_analysis.js`, and every `luci-app-*-status` copy of them), and only an author `!important` outranks an inline declaration — so the theme, which had already taken the `<svg>`'s background and its black grid lines, still drew a black frame around every graph, landing exactly on the card's own border edge because the box is bled out to it. Recoloured to `--fs-border`, the hairline every other card contour uses. Only the colour moves: the 1px stays because it is the graph's own edge, and `background: #fff` is deliberately left alone — the `<svg>` is sized to the box's content edge, so the white never paints and a flag against it would be a rule that changes nothing. Scoped wider than the bleed rule it sits beside, and by shape rather than by page: `channel_analysis.js` measures its own box and must not be bled, but its border is just as black. Seven graphs on Realtime → Traffic and one on Realtime → Load verified in dark mode on 25.12/apk and 24.10/opkg, `rgb(0, 0, 0)` → `rgb(68, 76, 86)`. `tools/css-metrics.mjs`'s `!important` ratchet goes 26 → 27 with it, which is the sanctioned kind: one property, fighting an inline declaration no cascade layer can outrank. Reported by @Schiz23 in issue #32.

- **A typo in the sans font stack no longer takes the mono one down with it.** `font_sans` and `font_mono` are printed unescaped into one `<style>`, and the charset whitelist that guards them has to admit both quote characters — the shipped default is `"Manrope",system-ui,…`. A quote does not *end* anything, it **extends**: `font_sans=My"Font` opens a CSS string that runs to the end of the sheet, swallowing `; --fs-font-mono: …; }` with it, so a router that set only the mono font correctly lost it because of a mistake in the other option — two settings the code calls independent, one taking the other down. Measured on owrt2512 before the guard: `:root {--fs-font-sans: My"Font; --fs-font-mono: JetBrains Mono; }` renders as one open string and neither property survives; after it, the malformed value is refused and `--fs-font-mono: JetBrains Mono` is printed alone, while a properly quoted stack still renders in full. Not a security hole — root already owns the config, and an invalid declaration falls back to the `tokens` layer — but a silent cross-contamination between two independent options. Counting the quotes is **not** the test, because tokenizing is stateful: inside `'…'` a `"` is literal and vice versa, so `"O'Reilly Sans", 'Fira Sans` — a family name with an apostrophe beside a stack whose closing quote was forgotten — holds an even count of each and still leaves the second `'` open. The value is scanned in order instead, the way it is actually read: the quote that opens wins until its own kind closes it, and one still open at the end refuses the value. Eight shapes are checked against real `ucode` on 25.12 and 24.10 — the default, an unquoted stack, single quotes, the two malformed cases, the interleaved one and its properly closed twin — and the end-to-end render agrees: the open value costs only itself, the closed one prints in full. `head.ut` compiles under `ucode -T -c` on all four dev routers. Found in review on openwrt/luci#8903.

- **A wrong password on a router running `luci-plugin-2fa` says so again, instead of only "Additional verification required".** `auth_message` is not "the credentials were accepted": the dispatcher's first branch copies it out of `get_challenges()` **before** the password is checked at all (`dispatcher.uc:956`), and that call answers with a message on every pending result — the literal `'Additional verification required'` when the plugin has none of its own (`authplugins.uc:312`). So on a router with a login plugin enabled, both it and `fuser` are set at once whenever a password is rejected, and the message-first spelling this theme took from `luci-theme-bootstrap` then rendered only the plugin's boilerplate: the user is never told the password was wrong. The generic template's `auth_message && !fuser` gets that case right and the other one wrong — on the OTP step the credentials were correct, so it reports "Invalid username and/or password!" about a password that was right and swallows "Too many failed attempts" / "System time is not calibrated" entirely. Neither spelling covers both, because neither variable says which of the two dispatcher branches rendered the page. `auth_plugin` does: it is set **only** in the second one (`dispatcher.uc:1018`), i.e. exactly when `session_setup()` accepted the credentials. The credentials alert is now gated on `!auth_plugin` and the backend's message renders **beside** it rather than instead of it, so all four states are distinct — a wrong password, a wrong password with a challenge pending (both alerts), the OTP prompt, a failed OTP. The credentials alert also moves to `.alert-message.error`, the danger variant bootstrap uses here, because once the two can appear together an amber box for each makes a rejected password read as a routine notice. Found in review on openwrt/luci#8903.

- **A stylesheet an app names in its menu.d node is linked by the server again — it never once was.** The `css` property lets a page declare its stylesheet to the dispatcher instead of injecting it from view JS, and `partials/head.ut` had carried the link for it since the theme was written. It never fired: the guard read `node?.css`, and the dispatcher binds the resolved node as `dispatched` (`runtime.env.dispatched = resolved.node`) and never binds a `node` at all. Every ucode theme carried the same wrong name, which is why nobody noticed — it was fixed upstream in openwrt/luci#8920 (`1e54d884d40e`), and that commit is also what makes the property survive the trip: `build_pagetree()` copies a node's fields through a whitelist, so a `luci-base` without `css: 'string'` in it drops the property before any template can see it. Both halves are needed, so on 24.10 and 25.12 this changes nothing at all and the feature lights up on `luci-base` master. Measured on imm2512 with that one schema line added by hand and a menu.d node carrying `"css": "view/fstest.css"`: the page emits `<link rel="stylesheet" href="/luci-static/resources/view/fstest.css?v=…">` and no other page does, the rule paints on its own page (`outline: dashed rgb(255, 0, 255) 2px`), and it costs the client navigation nothing — the link is deliberately **not** `data-fs-shell`, so `fs-sheets.js` re-hosts it into the theme layer like any other app sheet and `scopeToCurrentPage()` darkens it on the way out: `none` on the overview, painting again on the way back, all three states inside one document with no full load and no console errors. Both package managers re-checked for regressions on the release `luci-base`, where the guard stays false: every page renders, no theme fallback, client navigation intact (imm2512/apk 25.12.1, imm2410/opkg 24.10.6), and `header.ut` and `partials/head.ut` compile under `ucode -T -c` on all four dev routers. In the same pass the `<body>` class stopped interpolating `node?.title` — the other half of that upstream commit, the same wrong name, so it had always rendered empty; bootstrap deleted it rather than fixing it, since nothing keys off it. Reported by @pktpls on openwrt/luci#8903.

### Security

- **Two high-severity advisories in the dev toolchain are closed again (`fast-uri`, `brace-expansion`).** `fast-uri` ≤ 3.1.4 still resolves a literal backslash differently from Node's WHATWG `URL`, so the host-confusion desync this project pinned against in 0.11.3 was only narrowed, not closed — the fix is 3.1.5, and the `overrides` entry moved with it (`^3.1.4` → `^3.1.5`), because a range that still admits the vulnerable version is a pin that stops working the moment a lockfile is regenerated. `brace-expansion` went to 5.0.9 in the same pass. Both are transitive — `stylelint → table → ajv → fast-uri` and `eslint → minimatch → brace-expansion` — and nothing under `node_modules` reaches a router: `luci.mk` copies `htdocs/`, `ucode/` and `root/`, and the npm tree exists for the CI gates alone. `npm audit`: 0 vulnerabilities, all gates green.

## [0.12.2] — 2026-08-04

### Added

- **A third palette, Bootstrap: the stock theme's colours on this theme's chrome.** Appearance → Palette now offers the surfaces, greys and semantic colours of `luci-theme-bootstrap`, so an admin who wants the look they already know keeps it and still gets the sidebar, the client navigation and every Appearance axis. Bootstrap computes its colours from HSL axes; this is those axes evaluated — `#ffffff / #f9f9f9 / #f5f5f5` and `#404040 / #808080` in light, `#222222` and `#bfbfbf` in dark — and the canvas and the card are deliberately the same white, because bootstrap is flat and lets the border carry the structure. Where it deviates it had to: bootstrap's semantic colours do not clear AA on bootstrap's own surfaces, and `tools/export-tier.mjs` holds every palette to 4.5:1 on all three, because the export tier is what other people's apps print text in. Measured on `--fs-panel2`: success `#00ac59` 2.73:1, warn `#efbd0b` 1.61:1, error `#f62b12` 3.65:1, primary `#1976d2` 4.22:1, and in dark error `#d15653` 3.44:1. So each one is taken from the step of bootstrap's own ramp that clears it where such a step exists — primary, success and error in light are its `-medium`/`-low` values verbatim — and where none does, hue and saturation are kept and only the value moves until it clears 4.95:1. Warn is the one large move, for the same reason the default palette's is `#946300`: no yellow readable as text on white is still that yellow. One surface moved too — bootstrap's dark `--background-color-high`/`-low` are 0.016 apart against the 0.02 the ramp check wants, so an app asking for a gradation would get one colour twice, and `#2c2c2c` became `#303030`. What a palette cannot reproduce is bootstrap's dark header gradient: the chrome reads `--fs-panel`, so giving the bar its own colour is a change to the chrome, not a colourway. Adding it turned the palette axis from the two-valued `enumAxis` into the list shape wallpaper and density already use — an `enumAxis` has one opt-in name and reads every other stored string, including a real palette, as the default — and it is registered in all five places that each fail differently and quietly, the fifth being `matrix()` in `tools/lib/gallery.mjs`: a palette absent there is one `export-tier` and `a11y-gallery` never measure, so it would ship ungated. It is gated: 2856 export-tier checks across 42 palette × mode × tint combinations, and axe clean across all 18.

- **`fonts/set-font.sh`: your own webfont on the router, in one line, with nothing bundled.** `wget -qO- …/fonts/set-font.sh | sh -s -- --sans Inter` — the shape `set-pattern.sh` already has. The package still ships no faces and gains no dependency; what it gains is the seam, three uci options in `footstrap.settings` that `partials/head.ut` reads back. `font_sans` / `font_mono` are `font-family` stacks printed into an unlayered `:root` block — that alone costs zero bytes and renders for whoever has the face installed, which is the same mechanism the theme's Manrope/JetBrains-first defaults already rely on, and it is a plain uci string so `uci set footstrap.settings.font_sans='Inter, system-ui'` by hand works too. Add `--sans-file <url|path>` and the `.woff2` lands in `/etc/footstrap/fonts/`, an `@font-face` sheet is generated beside it and **this router serves the font** to every visitor. No family is named or hosted in the repository, deliberately: a shortcut like the wallpapers' `cats` would be somebody else's licence and somebody else's host written into the package, so the admin brings the URL and the theme still reaches nobody at run time. The weights are where an installed face fails quietly and the default is set from the measurement: body text is 600, so a single static file declared `400 700` covers it, the browser stops synthesising and **every heading renders in the regular face** — one static face is therefore declared `400` alone, a pair splits `400 600` + `700` rather than at 700, and `'100 900'` is spelled out for a variable font. Refusals happen before anything is written: the format is decided by the first four bytes and not by the file name, 512 kB is the cap, and the overlay's free space is checked because a full overlay makes `uci commit` truncate a config and report success. Reading those four bytes is where the router disagreed with the desk — **busybox on OpenWrt has no `od` applet at all** (`od: applet not found`, measured on all four dev routers: 25.12 and 24.10, OpenWrt and ImmortalWrt), so the first version's hex comparison refused every valid woff2 it was handed. It reads them with `head -c 4` and compares text instead, which costs exactly one thing and the messages are written around it: a command substitution drops NUL, so `wOF2` and `wOFF` survive while a TrueType signature (`0x00010000`) arrives as a lone `0x01` and cannot be told from any other binary — so the catch-all names the conversion too rather than pretending to know. The sheet's `<link>` is emitted **only** when its md5 token is set, which is the `<link rel=preload>` lesson from v0.12.1 applied before it could repeat — six 404s a page, invisible to CSS. Exposing the directory under `/www` had a second trap of the same family and it also had to be measured: `ln -sfn` onto a path that is a **real directory** does not fail, it **exits 0 and creates the link inside it**, at `…/fonts/fonts`, where no browser looks — and every footstrap before 0.12.1 shipped exactly such a directory there, full of the woff2 files it used to carry, so on an upgraded router that is the ordinary case. `-n` covers only the symlink half; both uci-defaults and the script now clear the path first unless it already is the link they want. `/etc/footstrap/fonts` joins the two images in `lib/upgrade/keep.d`, and `tools/axes.mjs` learns the three names as server-only beside `login_bg` and `pattern` — no localStorage, no Appearance control, no entry in `snapshotAxes()`. A font is a property of the router, not a per-visitor preference. Verified on the routers rather than argued: on both package managers the three faces fetch 200, `document.fonts.check('16px Manrope')` is true, the string measures 182 px against the fallback's 202.3, the sheet survives login and in-place navigation still marked `data-fs-shell` and not disabled, and after `remove` the page is back on the system stack with zero font requests and zero 404s. uhttpd types woff2 as `application/octet-stream` and browsers load it anyway — the MIME strictness that makes an SVG unpaintable does not apply to `@font-face`.

- **`wallpapers/set-pattern.sh`: one line on the router and the cats are back.** `wget -qO- …/wallpapers/set-pattern.sh | sh -s cats` — the shape `install.sh` already has — fetches one of the two sample drawings and does from a shell exactly what the Appearance page's upload does: write `/etc/footstrap/pattern.svg` at 0644 (uhttpd answers 403 for 0600), link it to `/www/luci-static/footstrap/pattern.svg` with the extension kept, and save the file's md5 as `footstrap.settings.pattern` next to `wallpaper`, `pattern_size`, `pattern_strength` and `pattern_ink`. `dinos`, any URL and any local path work the same way, `remove` undoes it, and `--size / --strength / --ink / --keep-wallpaper` are there for the rest. It exists because dropping the two doodles from the package left the admin who liked them with no path back that did not involve a browser and a file picker, and it is a script beside the drawings rather than anything in the theme for the reason the doodles left in the first place: the fetch is the admin's deliberate act, once, not something a settings page does behind them. The refusals are the upload page's, by text matching rather than by parser — a shell has no `DOMParser` — so the handler pattern is `on` + letters + `=` and not `\son\w+=`, which matches `only_selected="false"` and refused this project's own cats on a real router; both drawings were re-checked against all four patterns here. What it cannot do is override a browser that has already chosen: every axis is per-browser first, so the script says so and names *Reset to saved*. `tools/check-shell.sh` now parses `wallpapers/*.sh` too, and the sample-drawing README moved up to `wallpapers/` beside the script.

- **`tools/sync-luci-fork.sh`, and `docs/package.md` explains the two trees it keeps in step.** The copy proposed to openwrt/luci is not this directory copied across: it gets the BUILT stylesheet and leaves `styles/` and the four shell scripts behind, because the other four themes there commit one `cascade.css` and have no build step, and a theme arriving with its own build system asks a reviewer to audit that before they can read a stylesheet. Nothing else is optimised on the way, and that is measured rather than assumed: no package in that tree ships anything pre-minified — the four themes' stylesheets run 17–20 bytes per line and `luci-base`'s JS 28–29 — so the copy keeps its `--fs-*` names unmangled, its comments intact, and hands the JS to luci.mk's own jsmin. The two packages differ by 14% because of it, 76 321 bytes against 66 825.

### Changed

- **Three comments describing an Appearance page the theme never shipped now describe the tab it did.** `header.ut` and `fs-prefs.js` both sent a reader to `admin/system/appearance` and a `view/footstrap/appearance.js` that does not exist — the package carries no `view/` and no `menu.d/`, because a theme may not own a dispatcher node and `fs-appearance.js` appends its section to the stock System page with a MutationObserver instead. The same paragraph counted "fourteen" axes where `AXIS_KEYS` has twenty-one, and the Makefile's note on `Build/Prepare` listed a `po/` that `luci.mk` does not copy — `LUCI_LANGUAGES` globs it and `po2lmo` reads it straight from `${CURDIR}`, never from the build directory; the reasoning about `PKG_LICENSE_FILES` resolving against that directory was right and stands. Found by the review on openwrt/luci#8903.

### Fixed

- **Picking "Apply unchecked" no longer makes the button vanish into the page.** The footer's Save & Apply control is a split button whose wrapper carries the class of the SELECTED mode — `cbi-button-apply` for "Save & Apply", `cbi-button-negative` the moment the second mode is chosen (luci.js's ComboButton `classes` map). `.cbi-page-actions .cbi-dropdown` painted every dropdown in that bar transparent at (0,2,0), which out-specified `.cbi-button-negative`'s fill at (0,1,0) in the same layer while its ink survived — so the control rendered as `--fs-on-danger` text on the page itself: **1.13:1 in dark and 1.06:1 in light**, an invisible button in both modes, and only the one mode repainted by the rule below it was ever visible. The guard is now the same `:not(.btn):not(.cbi-button)` the widget rules in that file already use, so a split control keeps whatever fill its variant sets and the plain dropdown in a footer still carries no frame: measured 6.57:1 dark and 5.36:1 light. A computed-style diff over the whole gallery moves exactly **1 element of 611** in each mode — the wrapper itself — and the gallery now carries that second mode as its own card, so axe measures the state instead of the theme's author remembering it exists.

- **The feed the installer adds is now visible in LuCI's "Configure APK", where an admin can edit or remove it.** apk reads every `*.list` under `/etc/apk/repositories.d/`, so the theme's own `owfeed-packages.list` installed and upgraded perfectly well — and was invisible to the only UI a LuCI user has. `luci-app-package-manager` reads exactly three apk paths, `repositories`, `repositories.d/distfeeds.list` and `repositories.d/customfeeds.list`, in its rpcd ACL *and* hardcoded in `package-manager.js`; anything else is a feed the admin can neither see nor turn off from the page that exists for exactly that. The line now goes into `customfeeds.list` — the file OpenWrt ships saying "add your custom package feeds here", and the apk counterpart of the `customfeeds.conf` the opkg branch already used, so the two halves of the installer stopped disagreeing. A router set up by an earlier installer has its old file removed after the new line lands, because the same repository configured twice — once where the admin can see it, once where they cannot — is worse than either; measured in a snapshot container prepared the old way, `apk update` reports the feed once and the theme stays installed. Neither customfeeds file needs the `keep.d` entry the script used to write for it: both are conffiles of their own package manager (`apk-mbedtls`, `opkg`), sysupgrade backs up every conffile whose checksum has moved, and `build_list_of_backup_overlay_files` was already dropping the duplicate. `keep.d` now claims the feed key alone, which is the file nothing else claims. Verified on both managers: fresh install, re-run, migration from the old layout, and the 24.10 path unchanged.

- **The installer no longer refuses an OpenWrt snapshot; it installs from the newest release branch instead.** `SNAPSHOT` parses to no branch, and the check that turns a version into one treated that as "not a release build of 24.10 or newer" and exited — on a router where the theme runs perfectly well. The feed genuinely has no snapshot channel, and not by omission: owfeed-packages publishes one branch per OpenWrt minor and its two lines *are* the package-format split (apk from 25.12, ipk on 24.10), not a build of the theme per release. So a router that names no branch is now served the newest branch its own package manager can read. What makes that sound for this package and not in general: it is noarch and `+luci-base` is its whole dependency list, so nothing in it was compiled against the branch it is fetched from. Candidates are probed newest-first against the real index rather than assumed, so a branch listed before it is published — or one that does not carry this router's architecture — falls through to the next instead of writing a repository entry that 404s on every update, and the probe's bytes are discarded: the index is still verified by the package manager against the pinned key, so a host that lies buys a feed entry that fails to verify rather than an install. Measured in an `openwrt/rootfs:x86-64` snapshot container — `SNAPSHOT r34693` picks 25.12, `apk add` needs no `--allow-untrusted`, `luci.themes.Footstrap` is registered — and with `/etc/apk/arch` forced to a name the feed does not carry, where the script refuses and points at the release asset. The 24.10 opkg path was re-run in `openwrt/rootfs:x86-64-24.10.4` to prove the architecture read that moved ahead of the branch changed nothing for a release router.

- **The login form shows what the auth backend actually said, instead of "Invalid username and/or password!" over a password that was right.** `fuser` is not a failure flag — it is the username the form posted, and `dispatcher.uc` sets it in BOTH branches that render a sysauth, including the second step of a pluggable login where the credentials were already accepted. Guarding the backend's message with `&& !fuser`, as the generic template does, therefore hides "Too many failed attempts" and "System time is not calibrated" at exactly the moment they are the answer, and puts a credentials error in their place. The message now wins and the credentials line is the fallback, which is what `luci-theme-bootstrap` does; `auth_plugin` tells the two apart, so a challenge from a backend reads as a warning and a plain notice does not. Rendered through a router's own `ucode` in all four states the dispatcher can produce.

- **Five more comments that had stopped being true are true again, all in the same sweep.** The uci-defaults script called the fall-through case "the sidebar default" — the fourth statement of a default that is the bar, and the only one the earlier pass missed. `fs-prefs.js`'s inventory of axis shapes named a `hueAxis` that does not exist, omitted `surfaceAxis` entirely, counted five instances where there are fifteen, and still listed an `updateCheck` axis that left with the updater and a `wallpaper` that "persists to the router", which it stopped doing when the write-through was removed. And four CSS comments plus the file tree in `docs/css.md` pointed at `styles/01-fonts.css`, deleted with the webfonts in 0.12.1 — the weight rules they explain are unchanged, but their reason is now the reader's own font stack rather than the two faces the package used to ship.

- **The Pattern Ink router default reached no browser, and pressing Save-as-default silently overwrote it.** `enumAxis` derived its `window.__fsSD` field name as the localStorage key minus `fs-`, which is `pattern-ink` — a field the server never emits, because the uci option is `pattern_ink`. `sd()` therefore answered `undefined` forever and the axis reported the built-in `theme` no matter what the router had saved. Measured on a router with `footstrap.settings.pattern_ink=original` and an empty localStorage: `window.__fsSD.pattern_ink` is `original`, `head.ut` pre-paints `data-pattern-ink="original"`, and the Ink control read *Theme* — so the page was painted one way and described another. Pressing Save then wrote `pattern_ink=theme` over the admin's value; verified on 24.10, where the stored `original` came back as `theme` before the fix and stayed `original` after. The hyphen fold is now applied in `colorAxis` too, where every key happens to be one word today and the same failure would be just as silent tomorrow.

- **A login backend's own fields reach the login form again: with `luci-plugin-2fa` installed, footstrap was a theme you could not log in through.** The dispatcher hands `auth_fields`, `auth_message`, `auth_html` and `auth_assets` to whichever sysauth template renders, and the theme-local one — which exists only to pass `blank_page: true` — rendered none of them. The OTP input was therefore never drawn, `luci_otp` was never posted and the login could not succeed on any router with 2FA enabled; the backend's "Too many failed attempts" and "System time is not calibrated" messages had nowhere to appear either. All four blocks are rendered now, so the template is a superset of the generic one it replaces rather than a subset of it, the extra fields get the `for`/`id` pairing the username and password rows already carry, and each conditional attribute carries a leading space — ucode's template lexer eats the whitespace before a `{%` tag and the newline after a `%}`, so the upstream spelling renders `inputmode="numeric"pattern="[0-9]*"maxlength="6"required` through a router's own `ucode`. Verified on all four owlab routers: templates compile, the form renders, a POST still logs in, and the block renders correctly through the routers' own `ucode` with `auth_fields` supplied.

- **A fresh install no longer opens Appearance with Save-as-default already dirty.** The built-in layout default is stated in three places and one of them had not been updated when the default flipped to the top bar: `_resolvedDefault()` still answered `sidebar` while `head.ut` stamps `top` when uci says nothing and `resetToBuiltin()` applies `top`. On a router with no `/etc/config/footstrap` and a browser with nothing in localStorage, `matchesSavedDefault()` was then false before anything had been touched — the button offered to save a default that was already the default — and Reset-to-saved landed on the sidebar instead of the layout the router actually ships. Measured in a browser against all four owlab routers: false before, true after.

- **The package README stopped describing files that are no longer in the package.** Its layout listing still named `fonts/` and said the doodle wallpapers "are downloaded on demand", both of which v0.12.1 removed — a reader following that map would look for a directory that is not shipped and expect a network call the theme no longer makes.

- **The GitHub Pages portal builds again.** Two breakages, both introduced by the v0.12.1 work and both invisible until CI ran: `mkdir -p _site/fonts` was deleted with the webfonts, and it was the only thing creating `_site` at all, so every `cp` after it failed on "No such file or directory"; and `cp wallpapers/*.svg` no longer matched anything once the two sample patterns moved into `wallpapers/svg/`, which under `set -e` is a failed build. The glob has now broken twice on a move, so it is spelled with the subdirectory and the reason is written next to it.

## [0.12.1] — 2026-08-03

### Added

- **Wallpaper → Pattern: upload your own SVG and the theme fits it to itself, live.** Three controls sit under the segment — Scale (the tile's edge, 40–1600 px), Strength (the layer's opacity, 0–100%) and Colours — and the first two write a custom property, so the tiling behind the page resizes and fades under the drag with nothing to reload. Colours is what makes an arbitrary file belong: on **Theme** the drawing is painted through a CSS `mask`, so the SVG supplies only its alpha and the theme supplies `--fs-text`, and one upload then reads correctly in light mode, in dark mode and under every palette; on **As in file** it is an ordinary tiled background for artwork that carries its own palette and would be flattened to one colour by a mask. The mask needs an element it can own — it applies to a subtree, so it can go on neither `.fs-shell` nor `<body>` — hence one empty `.fs-pattern` layer emitted at `<body>`'s top, `position: fixed`, `z-index: -1`, with the canvas moved up to `:root` so the negative layer is not buried by `body`'s own opaque background. It is emitted outside the `blank_page` guard, so a router whose saved default is Pattern shows it on the login page too, exactly as the File photo does. The file lands at `/etc/footstrap/pattern.svg` — under `/etc` so a package upgrade cannot delete it, in `keep.d` so a sysupgrade keeps it — and is exposed at `/luci-static/footstrap/pattern.svg`: the extension is load-bearing, because uhttpd types a response by extension and an SVG served as `application/octet-stream` is one no browser will paint. What is refused is refused before anything is written, and it is decided on the PARSED document rather than on its text: `DOMParser` reads the file (inertly — no script runs, no subresource is fetched), and the upload is refused if the root is not `<svg>`, if any element executes or embeds (`script`, `foreignObject`, `iframe`, `embed`, `object`, `audio`, `video`, `animate`, `set`), if any attribute is a real handler (`^on[a-z]+$`), if any value opens a `javascript:` URL, or if any `href` points off this router — `#fragment` and `data:` stay allowed, because that is how a tile refers to its own `<defs>` and embeds a bitmap. A regex over the source was the first attempt and it was wrong in the way that matters: `\son\w+=`, meant for `onload=`, also matches `only_selected="false"`, an ordinary Inkscape attribute — so one of this project's own sample drawings was refused by its own gate on a real router. Text matching guesses at a grammar the browser already implements, and it guesses in both directions. Scale, Strength and Colours are ordinary per-browser axes — localStorage, then the router default, then the built-in — and reach other devices through Save as default like the rest.

### Changed

- **The translation catalogue moved back to `po/`, and luci.mk owns it again.** `po/` is the directory `LUCI_LANGUAGES` globs, so the per-language `luci-i18n-footstrap-*` packages are emitted the ordinary way and nothing in `Build/Prepare` compiles a catalogue any more. It was `i18n/` since v0.8.5 for one reason: a self-updater in the field resolved the theme by name, took `head -1`, and installed the 6 kB catalogue instead of the theme (issue #6). That updater is retired, and the release is built by owfeed, which packages this theme as exactly one artifact per format whatever luci.mk would have done — so the rename now bought nothing and cost the catalogue its visibility to Weblate, which `CONTRIBUTING.md` names as *the* way to translate LuCI. `tools/check-packages.sh` still asserts one theme package per format.

- **Every control on the Footstrap tab is a LuCI widget, and every stretching one ends at the same x.** The enums are `ui.Select` and the numbers are `ui.RangeSlider` — the widgets the other tabs are built from, checked to exist on luci's `openwrt-24.10` branch and not only on master, so the theme's whole support range gets them. Two primitives of ours went with the change: a segmented radiogroup with a roving tabindex and a range wrapper with its own readout, both written when this page was a floating popover where a native `<select>` read as a hole in the card. What made the tab look ragged was not the widths themselves but that nothing agreed on one: a select stopped at 210px, the colour row ran to ~700px and the slider took the whole card with its readout flung against the right edge, because `.cbi-range-slider` asked for `width: 100%` inside a `flex: 1` field and no rule capped it. There is now one number for "how wide does an elastic control get in a form row" — `--fs-field-max: 440px`, which is the figure three rules had already reached independently (the text inputs, the dynlist, and the sshkeys page pointing at them) — and the slider and the colour row take it too. The slider's cap is a THEME-level fix: any LuCI page using `ui.RangeSlider` was getting a full-bleed slider, not just this one. The rows a wallpaper brings with it — the SVG and its Scale/Strength/Colours, or the photo and its Dim — are SIBLINGS of the Wallpaper row now instead of living inside its field: nesting a `.cbi-value` inside a `.cbi-value-field` nested a second 180px caption column inside the first, and measured on the router it started those controls 216px right of every other control on the page. Flat rows hidden as a group is what the stock pages do with a dependent field. Buttons take the width of their own label, as they do everywhere else in LuCI — they were `flex: 1 1 9em` and stretched to fill the field, so `Choose SVG` and `Remove` each ran half the card. And the destructive ones wear LuCI's own classes: `Remove` and `Reset to default` are `.cbi-button-remove` / `.cbi-button-negative`, which the theme paints from `--fs-danger`; `Reset to saved` stays neutral, because dropping back onto the router's saved default is a step back to a shared state rather than a discard. Measured after: one caption column at x=269 for every row, one field column at x=485, and every stretching control ending at x=925 — the x the stock tab's own text inputs end at.

- **The Footstrap tab is drawn in LuCI's own row shape and no longer in a layout of its own.** Every axis is now a stock `.cbi-value` — caption column, field column, hairline under the row — so the theme's settings sit beside General Settings, Logging, Time Synchronization and Language and Style looking like them rather than like a visitor. Measured on the router against the Language and Style tab: same `display: flex`, same `justify-content: space-between`, same 1px bottom hairline, same 8px/8px padding, same 13px non-uppercased caption in the same colour, and the two columns start at the same x — 269 px and 485 px in both tabs. What went is a private two-column responsive grid of stacked cards with an uppercase eyebrow above each control: it was the right shape for the floating popover this page used to be, and the wrong one for a page. The page now states no row layout at all — `base/30-forms.css` and `theme/60-inputs.css` own it, so a future fix to LuCI's form layout reaches this tab instead of passing it by, and 3 rules plus a grid went out of `pages/80-appearance.css`.

- **`install.sh` is 762 lines shorter and does one thing: it installs from the package feed.** Four steps remain — is this OpenWrt with a package manager, is the release 24.10 or newer, add the owfeed-packages feed, install the theme — and everything else was the release-asset path built around a problem the feed already solves. What verifies the bytes is now the package manager, against the feed key pinned in the script: apk checks the index against `owfeed-packages.pem`, opkg against usign key `9040356b214084da`. Running the script a second time upgrades to the newest version in the feed, which needed saying in code and not only in the comment: `opkg install` on an installed package reports "already installed" and exits 0 even when the feed carries something newer, so the opkg branch asks for `opkg upgrade` explicitly when the package is already there. `apk add` resolves to the newest version by itself. Two `set -e` traps went with the rewrite: the trailing `[ -x /etc/init.d/rpcd ] && …` would have ended the script with status 1 on a router without rpcd, before the "what to do next" message.

- **Four statements in the documentation stopped being true and are corrected.** `benchmark.md`'s prose quoted 15–48 requests per navigation for bootstrap and 0–8 for footstrap, where its own per-page table and the README say 15–47 and 0–7 — the prose was left behind by a re-measurement. `CLAUDE.md`'s `owlab test` example named release 25.12.5, the one release `owlab.yaml` warns against by name in a comment (there is no `openwrt/rootfs:x86_64-25.12.5` tag), so the documented command could not run. `docs/README.md` marked `devkit.html` as generated and never committed while leaving `playground.html`, which is generated the same way and gitignored on the next line, looking like a tracked file. And `css.md` answered "the script that proves a CSS change is not in this repository" with an offer to reimplement it "in about forty lines" rather than with what a contributor should do instead; a note that documents a gap is worth less than one that closes it.

- **The developer documentation carries half as much boldface, so the emphasis means something again.** 202 mid-sentence emphases went back to plain text across the 15 pages — single ordinary words leaned on for vocal stress (`is`, `not`, `every`, `first`, `cached`, `before`), the shape that stops being emphasis once a page has one every four lines. Prose bold per page: `spa-router.md` 122 → 69, `design-system.md` 97 → 64, `css.md` 76 → 59, `ci.md` 65 → 41, `third-party-apps.md` 60 → 46. What kept its bold is what a reader scans for: the lead of a rule or bullet, a term at its definition, and a measured number. Three identity claims (`__init__` *is* its render) became italic, which is the weight they always wanted. The all-`✅` column in the styling guide's checklist is gone in both languages: thirteen rows carrying the same mark encode nothing, and `- [ ]` lets the reader actually tick them.

- **Four facts that were retold on a second page now live on one and are linked from the other.** The jsmin `return /re/` trap was explained in full in `conventions.md`, `ci.md` and `package.md`; `ci.md` keeps only what CI adds (building jsmin from the pin, comparing token streams with acorn). The `!important` layer inversion was stated with different numbers in `conventions.md` and `css.md` — exactly the shape that drifts — so the rule stays in `conventions.md` and the mechanics in `css.md`. `development.md` no longer re-derives why the template gate lives in `verify` rather than `check`. And the export-tier measurement now links to the page that holds the table. Also on `spa-router.md`, the only page here that needed its own table of contents: "Deliberately NOT fixed", "Still open" and "Explicitly do not touch" are three subsections of one "What is left alone, and why", taking the page from sixteen top-level headings to thirteen.

- **The benchmark on the front page is footstrap 0.12.0, measured on real hardware rather than carried over.** Five runs over 38 pages against bootstrap and proton2025, wallpaper off: 4933 ms against 11 306 and 12 142 — 2.29× total, 3.03× median page, 38/38 navigated in place, and 18.4 s of router CPU against 37.3 s. The totals moved against the July figures and the theme is not why: installing 0.11.7 and 0.12.0 in turn on the same router and the same LuCI gives 4932 against 4930. What moved is the uhttpd keep-alive stall the page already documents — `http_keepalive=0` on that router takes the same tour to **3886 ms**, so a fifth of it is a TCP stall belonging to the web server, and the growth tracks the request count exactly (pages that make no request got faster; pages that make one grew by a median 23.7 ms). Client CPU is left out of this run on purpose: a sample is dropped when the renderer restarts mid-navigation, footstrap kept 38 pages of 38 against bootstrap's 18, and a ratio over that intersection inverts the answer — `bench/nav-benchmark.py` now prints per-theme coverage and refuses the comparison below 90%.

- **`SECURITY.md` lives in `.github/`, and the two orphaned README assets are gone.** GitHub reads the policy from `.github/` as readily as from the root, and `speed.svg` and `overview-sidebar-dark.png` were referenced by nothing after the README was cut down. Everything else in the repository root has to be there: `owlab` takes no path to its config, `owfeed` reads from the working directory, and the linters' configs are found by name.

### Removed

- **The bundled webfonts, and the package is 48% smaller without them.** 128 290 bytes built, against 66 690 now — a far larger share than the raw 88 kB of `.woff2` suggests, because woff2 is already compressed and gains nothing from the package's own compression while everything else does. Nothing replaces them and nothing needs to: `--fs-font-sans` and `--fs-font-mono` already named Manrope and JetBrains Mono FIRST and the system stack after, and a bare family name in `font-family` is matched against the fonts installed on the visitor's machine before the browser moves down the list. So an admin who has either face installed still sees the theme drawn in it, and one who does not falls through to `system-ui` / `ui-monospace` silently — no request, no 404, no flash. Measured in the browser with neither installed: `"Manrope", system-ui` renders at exactly the `system-ui` width while `Impact, system-ui` and `"Courier New", system-ui` render at their own, so the mechanism works and the theme simply has nothing left to add to it. It took THREE deletions and the third is the one that hides — the `@font-face` block, the nine subsets, AND the two `<link rel=preload>` in `head.ut`. A preload is not in the stylesheet, so dropping the rules alone left it behind and every page still asked the router for the files: six 404s per page, measured, before it was noticed. `PKG_LICENSE` loses its OFL-1.1 half, because OFL §2 requires the notice and licence to travel with every copy of the Font Software and there is no Font Software left to travel with. `tools/subset-fonts.py` went too.

- **The eight colour presets.** A wrapping row of pills, each painted in the accent it would set, sitting outside any row and therefore starting at the card's left edge while every label and field started 250px in — a good part of what made the tab read as ragged, and the one control on the page that looked like nothing else in LuCI. What they were for stays: a preset only ever wrote the Accent axis, and that axis is a row three lines below which takes any `#rrggbb`, which is what issue #20 actually asked for. Gone with them: `PRESETS`, `presetLabel()`, `applyPreset()`, the `.fs-preset` chip styling with its per-chip ink derivation, and eight msgids.

- **The two downloaded doodle wallpapers, and with them the theme's last run-time call to a third-party host.** Picking Cats or Dinosaurs used to fetch 77 kB or 128 kB from `raw.githubusercontent.com` over the admin's own browser, check it against a sha256 pinned in the JS, and upload it to the router. The check was sound and the arrangement was not: a theme in a package feed has no business reaching anybody's CDN while a settings page is open, and "two drawings somebody else chose" was never the interesting half of the feature — an admin's own SVG is. Gone with them: the pinned digest table, the `crypto.subtle` hashing path, the server-side glob that told the page which doodles were already on disk (`window.__fsWp`), the download-confirmation dialog, and the `wallpapers` gate that held the pins against the files. The drawings themselves stay in this repository under `wallpapers/svg/`, so anyone who wants them can upload them like any other pattern. A router upgrading with Cats or Dinosaurs selected reads a value the axis no longer offers and falls back to Off; `uci-defaults` deletes the two orphaned files from `/www`, which no package manager would ever have removed because no package ever owned them.

- **Every remaining mention of the retired self-updater.** The Updates UI went in 0.12.0; what was left was a paragraph in `fs-appearance.js` explaining an absence, three comments in `fs-router.js` justifying `onNavigate` by a caller that no longer exists, one in `fs-version.js`, and release-tooling notes in `stage.sh` and `check-packages.sh` that argued their rules from a script in the field. The rules that still hold are restated on their own merits — one asset per format per release stays load-bearing because anything resolving the theme by name takes `head -1`, which is what issue #6 broke — and `ver.REPO_URL` stays, because a link to the project is not an update check.

- **The installer's release-asset fallback, and with it the pinned-tag install.** Gone from `install.sh`: the signed manifest reader, the GitHub API fallback, the Pages mirror, the host allow-list, the per-package sha256 and `usign -V`, the embedded release key, `GITHUB_PROXY` and `FOOTSTRAP_ALLOW_UNVERIFIED`. All of it existed to hand a downloaded file to `--allow-untrusted` safely, which is a job the feed does not have. What it costs is stated rather than hidden: `sh -s v0.9.3` no longer pins a version, a SNAPSHOT build is refused instead of quietly taking the asset path, and a router that cannot reach `repo.owfeed.org` downloads the asset from the release page by hand. The release still signs everything it publishes — `manifest.txt`, its `.sig` and a `.sig` per asset — so a by-hand install can still be checked with `usign -V … -p release.pub`; nothing does it automatically any more. `tools/check-release-key.sh` and its CI step went too: it compared the installer's copy of the key against `release.pub`, and there is no copy left to compare.

## [0.12.0] — 2026-08-01

### Added

- **БОЛЬШЕ НЕТ АПДЕЙТЕРА. НАСТРОЙКИ ТЕМЫ ПЕРЕЕХАЛИ В СИСТЕМА → СИСТЕМА → ВКЛАДКА FOOTSTRAP.** / **THE UPDATER IS GONE. THE THEME'S SETTINGS MOVED INTO SYSTEM → SYSTEM → THE FOOTSTRAP TAB.** The button in the menu no longer exists. Upgrades now come from the package feed — `apk upgrade` / `opkg upgrade` — which is what the installer sets up; a router that still has `luci-app-footstrap-updater` installed gets its final release, which hands the theme to the feed and then removes itself.

- **Appearance moved into System → System, and every colour in the theme can be set there by hex.** Requested as "the blue theme is cool but sometimes you want grey or black" (#20). Nine colour axes now, where there were two hue knobs: Accent and the three status colours Good/Warning/Danger, plus four SURFACES — the cards, the inset controls, the sidebar/bar and the hairlines — and the canvas Tint. Each takes a `#rrggbb` exactly as entered, through a native swatch and a hex field, with one button back to the palette's own colour. There is no hue slider and that is the point: rotating a hue keeps the palette's chroma, so no angle of it reaches a grey, which is the one thing the request asked for. (The stored hue and the rotation in the stylesheet stay, so a value saved before this goes on painting.) What the theme owes a colour it did not choose is the ink on top of it: `--fs-on-accent` and the three status inks are derived from the entered colour's lightness in CSS — `clamp(0, (l - .62) * -100, 1)`, black above the sRGB crossover and white below it — so a solid button stays pressable at any colour, and the derivation is written `[data-accent="hex"][data-accent]` because at equal specificity the palette's dark block wins on source order: measured on the router, the single-attribute form left a grey accent carrying near-black ink at 1.9:1 in dark mode only. Every field says, in words, whether what you just picked can be read — “Easy to read on a card”, “Hard to read … large text only”, “Too faint to read” — measured live against the surface the colour is actually read on rather than silently corrected. The thresholds are still WCAG AA (4.5:1 for text, 3:1 for a hairline, which is graded as a shape and reads “barely visible” rather than “not enough”, since a faint border is a legitimate thing to want); the ratio itself moved into the title, because “On a card 5.4:1 · AA” was three pieces of jargon for one plain fact and the admin recolouring a router is not a designer. Eight accent presets, two of them neutral. It lives at the foot of the stock System page rather than on a route of its own — a theme must not register a dispatcher node, because the node outlives the theme that registered it — and the chrome's Appearance button is gone with the popover, which used to build fourteen controls and a dialog into every single page load whether or not anyone opened them.

- **The top bar is the theme's default layout; the sidebar is now the opt-in.** The bar is what the theme is built around — every layout rule starts from it, with the vertical column as the one guarded override — and it is what a phone gets at any setting. Only a router with no saved preference is affected: an explicit `layout` in `/etc/config/footstrap`, and every browser's own choice, are untouched.

- **Colours and Background are folded away by default.** They are the widest rows on the page — nine colour fields and an uploader — and recolouring is a thing most admins never do, so each is a disclosure now and both start closed. A disclosure and not a switch, which is what these were first: a switch answers "is this on", and that is the wrong question — turning it off would either revert nine colours (destructive, from a control that looks like a disclosure) or change nothing at all, which is a switch that lies. Folding answers the question actually being asked. Standard APG pattern: the heading row IS the button, `aria-expanded` drives both the chevron and what a screen reader is told, and the panel carries `hidden`, so a closed group is out of the tab order and out of the accessibility tree. The open/closed state is remembered per browser and is not an axis — it changes nothing about how the page looks. Colours and Surfaces share one fold: one decision, two headings.

- **Two resets, and neither loses your place.** "Reset to default" cleared this browser's keys, which does not mean the theme's defaults — it means "inherit whatever the router was told to look like", so on a router with a saved default the button could not reach the shipped look at all. It is two buttons now: **Reset to saved** clears the keys and lets each axis fall back through the layers to the router default, and **Reset to default** writes the theme's own built-ins explicitly, which is the only way to say "as it ships" over a saved default. Both still take two clicks, arming one disarms the other, and neither touches `/etc/config/footstrap`. Both reloads now land back on the Appearance tab instead of dropping the user on General Settings to find it again — the reset leaves a one-shot flag in `sessionStorage` and the tab, once rebuilt, clicks itself through `ui.tabs`' own handler.

- **Surfaces have a Transparency slider.** One knob for the cards, the inset controls and the hairlines — and, because `--fs-bar-bg` and `--fs-glass` are mixes of `--fs-panel`, the chrome and the popovers thin with them. It is unconditional rather than gated on an attribute: at its default 100% the `color-mix()` returns the input colour unchanged, so an untouched theme paints exactly what it painted before and there is no second code path to keep in step. One knob rather than four, because "how much of the wallpaper do I want to see" is one question, and a card at 60% over a sidebar at 90% is not a look anyone asked for.

- **A saved router default reached no browser for seven of the axes, and now a gate says so.** Save as default wrote `good`, `warn`, `danger`, `card`, `control`, `bar` and `line` to `/etc/config/footstrap` correctly — and `header.ut`, which reads that file back for the pre-paint, was a hand-written object literal that had never heard of them. The symptom is the worst kind: the save reports success, the file on disk is right, and **Reset to saved** drops the browser to the *built-in* default instead of the saved one, because the value the server hands the client was never there. It is the second time this exact gap has appeared (the first was `density`), so the fix is a list read in a loop plus a check: `tools/axes.mjs` now derives the fields from `snapshotAxes()` — the one list that IS the contract — and fails if the server read does not cover every one of them.

- **The update checker is gone; the package feed replaces it.** `luci-app-footstrap-updater` existed for one reason — a theme installed from a downloaded file is one the package manager will never upgrade — and the installer adds the feed now, so that reason is gone. Removed with it: the Updates toggle, the "new version" badge, the one-click Update button, the runtime `require` of the optional module, the server-side glob that told the page whether it was installed, and the confirm dialog's styling. **The Appearance tab makes no network call at all now**, which is the part worth stating: a settings page reaching GitHub on every open to reimplement `apk upgrade` was the wrong shape. The version line stays — it is what is installed, and it costs no request.

- **The installer adds the package feed and installs from it.** It detects the release line and the architecture, adds owfeed-packages with its signing key, writes a `keep.d` entry so a firmware upgrade wipes neither, and then installs through `apk`/`opkg`. That is the part that matters after the script ends: the package manager knows where the theme came from, so **`apk upgrade` carries it forward** — a downloaded file sits at its version until somebody returns with another file. The release-asset path is still there and still verifies a signed manifest; it is the fallback now, taken automatically when the feed is unreachable and always when a tag is pinned, because the feed holds one version per branch and quietly installing a different version than the one asked for would be worse than the extra download.

- **The doodle wallpapers are downloaded on demand instead of shipped.** Cats and dinosaurs were 77 KB and 128 KB of decoration in a package a router flashes into squashfs — a fifth of the theme, for a picture most installs never switch on. They live in `wallpapers/` in the repository now and are fetched when one is first picked, after a dialog that states the size before anything is fetched. **The BROWSER fetches, not the router**: the admin's machine has the connection, so a box with no WAN — or one behind exactly the blocked route this theme is often installed to manage — is never asked to reach GitHub; the bytes then go to the router over the same cgi-io path the login background already uses. Each file is pinned by size and sha256 in `fs-prefs.js` and checked **before** it reaches the router, because a raw.githubusercontent URL is a branch rather than a release asset and "it came over https" only says the bytes are the ones that host served. `npm run wallpapers` holds those pins against the files, and fails if either doodle is ever found in the shipped tree.

- **A second wallpaper: dinosaurs, beside the cats.** Same doodle treatment — one tiling SVG at 20% opacity in the same neutral grey the cats use, which is what keeps one file legible on a light canvas and a dark one alike. Traced at 1.4 MB and shipped at 128 KB (svgo at zero decimal places, 571 paths merged to 43); the tile is 880px against the cats' 440 because the artwork is a 2048-unit square carrying twice as many figures, so at the cats' size every animal came out a third as wide and the pattern read as texture.

- **Right-to-left languages are laid out right to left.** LuCI ships base catalogues for Arabic, Persian and Hebrew and never emits a `dir`: the dispatcher stamps `lang` and stops, and no stock theme adds one, so a router set to any of the three rendered right-to-left text inside a left-to-right document — paragraphs aligned to the wrong edge, a line's trailing punctuation at the wrong end, and every mirrored affordance pointing the wrong way. The theme owns the `<html>` element, so this is the one place that can say it; `head.ut` now matches the base subtag against the standard RTL set (so a future `ar-EG` is covered) and writes `dir` explicitly in both directions. The chrome follows it rather than being flipped by hand: about sixty directional declarations across the stylesheet became logical ones (`margin-inline-*`, `border-inline-*`, `inset-inline-*`, `text-align: start|end`), which is a no-op in a left-to-right document and the whole mirror in a right-to-left one. Three things could not follow from that and are handled where they live: the disclosure chevron and the rail's collapse arrow are glyphs, so they mirror through the individual `scale` property (composed with the `rotate` that already animates them, which is why both moved off `transform`); and `::-webkit-resizer` is a UA-drawn corner that takes no logical properties, so it has a hand-written mirror. Measured on 25.12/apk and 24.10/opkg in Hebrew, at 1500/900/390 px over four pages: every page carried **10 000 px of horizontal scroll** before — `.cbi-tooltip` parks itself at `left: -10000px`, which in an RTL document is 10 000 px past the *inline-end* edge and therefore real scrollable overflow — and none does now, with the rail flyout back inside the viewport (it opened at 1499–1695 px of a 1500 px window), the alert stripe on the reading edge, and the login page, the phone bar and its dropdowns correct. Left-to-right is unchanged: 136 page × width combinations still scroll nowhere, and the actions column still lines up across rows.

- **A stray comma in the rpcd ACL is now caught before it ships.** rpcd skips an unreadable file in `acl.d` and says nothing, so a broken `luci-theme-footstrap.json` issues the grant to nobody: Appearance → "Save as default" and the login-background upload fail on the user's router with no error anywhere, while the theme installs and draws normally. Two documents claimed CI validated it and nothing did. `npm run acl` (`tools/check-acl.sh`, and a step in CI's node-less `check` job) parses every shipped `acl.d/*.json` and also rejects the two shapes that parse but grant nothing — a list where rpcd wants an object, and an entry with neither `read` nor `write`. Python and `sh` only, so it runs beside `audit.py` where there is no node. Proven both ways: one comma turned into a colon fails it, the shipped file passes.

### Changed

- **The documentation is rebuilt around one job per page, and the pages that stopped being true are gone.** 26 files became 16, 8132 lines became 4862, and the whole set is English with one Russian mirror for the outward-facing app-authors' guide. Four documents were retired: a 1023-line audit snapshot that already described itself as historical with stale `file:line` references, a design-phase page whose roadmap was closed, an SPA best-practices essay and a sources list — every live constraint in them moved to the page where it actually applies. The jsmin regex trap had been written out six times, the trust chain four, the token tiers four; each now lives in one place and is linked to. Numbers were re-measured against the code rather than copied forward: the stylesheet is 134 894 bytes, not the 111/121/124 KB three pages claimed, `!important` is 26 rather than 33 or 38, CI has six jobs rather than four, and `Build/Prepare` has seven steps rather than four.

- **The invariants the docs deferred to now exist in the repository.** 36 references pointed at a `CLAUDE.md` that is deliberately not committed, and seven more at tooling under `.claude/` that no clone contains — a third of the cross-references led nowhere. They are now `docs/conventions.md`, and the 29 `docs/NN` references embedded in source comments, tools and the workflow were rewritten to the new filenames so the code and the documentation still point at each other.

- **The documentation was re-checked claim by claim against the code, and everything that had drifted since the rebuild is corrected.** The template compile-check had moved out of the node-less `check` job and into the `verify` containers, where the router's own `ucode` runs it against the installed templates on both release lines — three pages still described the old cmake build from a pinned commit, so `luci-upstream.pin` no longer carries a `UCODE_PIN` that nothing read, and says in place why the pin must not come back. `css-orphans` was documented as gating both directions when it gates one and reports the other, which is the difference between "CI will stop me" and "somebody has to look"; the reverse report is clean again, with the two search-palette id hooks justified by name and a module filename in a path string no longer read as a class. `owlab test` was shown with four assertions where `verify` makes five. The remaining drifts were smaller and are fixed the same way, against the file rather than from memory: the stylesheet is 135 734 bytes, the `i18n/` tree has a Spanish catalogue and `root/` a `keep.d` entry, `mangle-tokens.sh` runs before step 4 rather than step 5, `export-tier` sweeps 28 combinations rather than 4, and the `!important` allowlist is five files each fighting something outside the cascade rather than the single reduced-motion exception. Four tracked files — the pin, the stylelint config, the gallery and `owlab.yaml` — pointed at the uncommitted `CLAUDE.md` or at a `docs/NN` name; they point at `docs/` pages now.

- **The dev stand and CI install on the same OpenWrt point release again.** `owlab.yaml` pinned 25.12.4 while CI's `verify` job had moved to 25.12.5, so "the local form of the same assertions CI makes" was proving them on a different userland. Both are 25.12.5 now; 24.10.8 was already in step.

- **Three mechanisms that were load-bearing and undocumented are written down**: the chrome fence (the marker, the fence and the pin that must agree, and the gate that derives the marker from the markup), the command palette, and why `/etc/config/footstrap` has to be declared a conffile — an undeclared one is replaced on upgrade, so the theme's own Update button wiped the admin's saved defaults and reported success.

- **owlab is a documented requirement, not a convenience.** A change that alters behaviour is not finished until it has run on a real OpenWrt userland on both package managers. Every gate in this repository is static — they read files, and not one of them opens a page — which is exactly why the two bugs above survived a green `npm run check`. `docs/development.md` now covers installing owlab, the fixtures that make the stand useful, and the `owlab test` invocation, one per package format: `--install` is a host-side glob evaluated once per router, so a pattern matching both formats hands the apk box an ipk and fails on both (upstream: owfeed/owlab#2).

### Fixed

- **The Dashboard's device lists card on a phone instead of losing their right-hand columns.** Reported from a router with wifi clients: the "Transmit Up./Down" column was simply not there. `luci-mod-dashboard` builds its tables with a real `<thead>`, and the theme only recognised LuCI's two header CLASSES (`.tr.table-titles`, `.tr.cbi-section-table-titles`) — so nothing tagged them as data tables, nothing measured them, nothing carded them, and because those `th`s are `nowrap` they could not compress either: `.fs-main`'s overflow clip cut them off with nothing to scroll. A `<thead>` is now the third accepted header, and the cells get the column heading copied onto `data-title` so the cards are labelled — the dashboard sets none, and a stack of unlabelled values would have been worse than the clipped table. Verified on the stand at 390px: the DHCP device list tags `.fs-dt`, cards, labels all 30 cells HOSTNAME / IP ADDRESS / MAC, and overflows by 0; at 1400px it stays a table. `thead`, not `thead tr`, because that markup is built by `E()` and the parser's implied row never happens.

- **A foreign `<table>` with no LuCI classes at all scrolls instead of being clipped.** Reported against a wifi-clients dashboard: the "Transmit Up./Down" column was simply not there. The theme cards a data table once it stops fitting, but that only reaches LuCI's `.table` markup with a header row — a foreign app emitting a plain `<table><tr><th>` matched none of it, so nothing measured it, nothing carded it, and `.fs-main`'s `overflow-x: clip` cut it off with nothing to scroll. Measured at 390px: the table wanted 388px inside a 356px card and hung 31px past the edge; now it scrolls inside the card and overflows by 0. The rule is scoped away from every table the theme does understand (`.table`, `.cbi-section-table`, `.fs-dt`) — those card, and a scrollbar instead of that would be a downgrade.
- **An unbreakable value no longer escapes its card in a table the theme did not recognise.** Long values have always been broken — but only in a table carrying an `id` or a `.tr.table-titles` header row, which is how the theme tells a data table from a key/value one. A third-party status page that renders a key/value `<div class="table">` with neither matched no rule at all and kept `overflow-wrap: normal`, so a single unbroken token — an ICCID, a firmware string, an APN, a base64 key, a DUID — held the column open and pushed the table outside its card. Reported against the modem pages; reproduced against `luci-app-3ginfo-lite`'s own markup, which renders exactly that shape three times. Stock never had the bug because it breaks every cell and never asks what kind of table it is. Now neither do we. Deliberately not scoped to the phone tier, which was tried first and left a hole exactly where the column is narrow but the window is not: with a 130-character token the table escaped its card by 147px at 900px, 247px at 800px and 279px at 768px, and is contained at every width unscoped — the same argument the fit engine rests on, that fitting is a property of the content and its column rather than of the viewport. `anywhere` and not `break-word`, because `break-word` permits a break without reducing the cell's min-content, so the column stays open anyway (measured: the table stayed 355px wide in a 346px column). The cost was measured rather than assumed and is nil: over 8 router pages × 4 widths × 849 text cells, nothing changes — same cell overflows, same tables past their column, same multi-line cells, same mid-word breaks, same line count — and 10 of 14 full-page screenshots are pixel-identical, with the other four differing only in uptime, clock and RX/TX counters.

- **Pressing a button in a form row no longer shoves it down the page.** The rule that stacks a `.cbi-value` holding several title/field pairs — written for a modal that crams three of them into one row — keyed on a second `.cbi-value-field`, and `:has()` is a LIVE selector: any app that appends a second field at runtime (a status line, an output pane, a spinner holder) flipped the whole row from "label beside field" to "everything stacked" under the user's finger. Measured on the stand: the button moved 31px down with the rule and 0px with it disabled. The test is the second TITLE now, because that is what actually announces a second pair — a second field with no title is an app adding something to the one field it already had, which asks for no re-layout. Rendered markup matches exactly as before, including the modal the rule exists for; only the runtime append stops triggering it.

- **The modal close cross and a form's secondary action jumped to the wrong edge in right-to-left languages.** The sweep that moved the stylesheet onto logical properties reached about sixty declarations and left three physical ones behind, because `float` is the one property here that takes no logical keyword this theme can rely on — `inline-end` is newer than the `oklch(from …)` and `:has()` the stylesheet already requires, and a browser that does not know the keyword drops the declaration and leaves the element floating nowhere. So they are mirrored by hand, the same way `::-webkit-resizer` and the two chevrons already are. `.close` is the one with reach: it renders in every modal and every `ui.addNotification()` banner, and in RTL it sat in front of the heading rather than after it. `.secondary-action` contradicted its own container — `.actions` sets `text-align: end`, which follows the writing direction, while the float did not, so the plate aligned its content one way and the action the other. Measured in a live document at 1400px, as the distance from the reading edge: the cross 549px in LTR against 41px in RTL, the secondary action 582px against 10px; both now read the same in either direction. The third physical `float` was removed rather than mirrored — `theme/55-buttons.css` makes `.cbi-page-actions` a flex container and float does not apply to a flex item, so it computed to `none` and moved nothing, while reading like the one declaration the sweep had missed.

- **A token pair that painted nothing is gone, along with the comment promising it did.** `--fs-accent-lt` and `--fs-accent-lt-base` were described as the logo gradient's light end, defined in both palettes and rotated through an `oklch(from …)` on every accent hue — but the brand mark has no gradient: `partials/brand.ut` draws the OpenWrt arcs with a baked `#00b5e2` and one mode-flipped ring, and nothing in the stylesheet, the templates or the JS ever read either name. They were also step 2 of "TO ADD A COLOURWAY", so the instructions asked the author of a new palette to choose a colour that could not appear. Removed rather than kept as a reserved name, because the comment claiming the accent hue moves the logo describes behaviour a reader can check is absent. Proven with a computed-style diff over 16 800 elements across five pages × light/dark/hicontrast/accent-rotated: one element differs, and it is the Overview's progress bar, whose width is live data.

- **A comma or a parenthesis inside a quoted attribute value no longer costs a third-party app its rule.** The zone test that decides whether a foreign stylesheet can repaint a page it does not own reads selectors with three small scanners, and none of them knew that a quoted string is data rather than syntax. `.app-row[title="a,b"]` was therefore split down the middle on that comma, and the half left over — `b"]` — names no class or id, so it read as unable to be pinned to the app's own markup: the sheet was judged invasive, and the fence then rejoined the pieces with `', '` and wrote `[title="a, b"]` back into the CSSOM. The app's own selector, silently changed to match a value it never asked for, with the setter reporting success — this file exists to stop a view's CSS being deleted, and changing a rule is worse, because nothing looks wrong afterwards. `[href*="("]` failed the other way: the paren counter went up and never came back down, so the rest of the selector was eaten and a rule genuinely pinned to the app read as unpinned. One length-preserving masker now answers the question for all three scanners, so the vocabulary cannot disagree with itself; the parts handed to the fence stay the app's own bytes. Measured on 25.12/apk, 24.10/opkg and ImmortalWrt with the same injected sheet and only this file differing: the selector came back rewritten before and byte-identical after, while a genuinely page-reaching rule (`[class] { padding: 0 !important }`) is still re-hosted, still fenced, and still leaves the chrome its padding.

- **An image the browser cannot decode no longer leaves the wallpaper upload stuck on "Uploading…" for the life of the page.** The re-encode step runs on an `img.onload` handler, and a throw inside an event handler does not reject the promise it sits in — it escapes as an uncaught error and leaves that promise pending forever. Two ordinary ways out of that handler could throw: `getContext('2d')` answers null when the canvas cannot be backed, which is exactly the low-memory router this decodes a 25 MB source on, and `drawImage`/`toBlob` can throw on their own. The Appearance picker disables "Choose image" and relabels it before the call and restores both in a `.finally()`, so a pending promise meant a disabled button lying about an upload that was never going to finish, and the popover is built once at init — nothing short of a reload got it back. The whole body is guarded now and reports the same "Could not process the image." the encoder's other failure already did. Verified on 25.12/apk and 24.10/opkg: an undecodable file rejects in under 10 ms and the picker comes back enabled with its error shown, while a real image still goes canvas → cgi-upload → uci → live and is served 200.

- **Two promises nobody was holding turned their failures into unhandled rejections instead of errors.** The Appearance popover is wired by a promise that `init()` calls for its side effect and never keeps, so a throw anywhere in the popover's assembly bypassed the `.catch` that guards the rest of chrome init — the one that exists so a failure there is loud rather than silent. The overview's progressive-paint run is the same shape from the other end: on the first load it hands the caller a fresh resolved promise so the view can return at once, which leaves the real run's rejection — `network.flushCache()` failing on an expired session — with no handler at all. Both are now owned where they are created: the popover logs and stops, the overview run absorbs a rejection whose every interesting cause has already been reported by the section that raised it.

- **Two sections of a third-party menu whose names differ only in punctuation no longer share one panel id.** The sub-panel id folded every non-alphanumeric character to `-`, so `foo.bar` and `foo-bar` at the same level produced the same `id` and both disclosure triggers' `aria-controls` resolved to whichever panel stood first in the document — a screen reader is then told the closed section owns the open one's contents. A menu node name is a string a third-party package picks in its own `menu.d`, so this is theirs to collide, not ours to assume: the escape is injective now and still readable for the ordinary all-alphanumeric case. Checked on all three stands — every panel id unique, every `aria-controls` resolving.

- **A dismissal handler could be taken out for the session by a click it was never meant to judge.** The menu's click-outside listener is document-level and called `closest()` on the event target without the optional-call guard every other document-level handler in the theme already uses, so a click whose target is not an element — `document` itself, or a text node from a synthetic dispatch — threw out of that listener and stopped the flyouts closing from then on.

- **Picking a wallpaper or dragging the photo-dim slider no longer rewrites the router-wide default for every other device.** Both axes wrote straight to `/etc/config/footstrap` the moment they changed, on the argument that the File photo is router-side so "which wallpaper shows it" and "how dim" belonged beside the image. The argument did not survive its consequence: choosing Cats in one browser silently re-pointed the default every other browser inherits, and because the write also moved the Save baseline, the "Save as default" button did not even light up to say so. Reproduced on a live 25.12 router — one wallpaper click left `footstrap.settings.wallpaper='cats'` and `photo_dim='30'` in uci with nothing pressed. Photo dim is now an ordinary per-browser axis like the other ten, stored in `localStorage` under `fs-photo-dim` and pre-painted from `head.ut`; uploading a photo still writes its cache-bust token, because a file cannot live in `localStorage`, but no longer forces `wallpaper=file` on the whole router. Every appearance axis now reaches `/etc/config/footstrap` through Save as default and through nothing else.

- **The router-wide Density default reached no browser at all.** `Save as default` wrote `density` into `/etc/config/footstrap`, and `header.ut` then never read it back: `fs_defaults` is an explicit list of options and `density` was missing from it, so the server stamped `__fsSD.density` as `""` whatever the config said. A fresh browser inherited the saved layout, palette, tint and rounding, and silently fell back to Normal density. Nothing could catch it — `tools/axes.mjs` holds the pre-paint against the live applier and both were correct; the gap was the server read that feeds them. Found by running the change on a real router rather than by a gate.

- **Opening a page from banIP, AdBlock or OpenClash no longer turns client-side navigation off for the rest of the session.** Those three inject their CSS as a `<link>`, which the theme re-hosts into its own cascade layer: the fenced `@import` copy is the one that paints and is owned by the page that made it, and the app's original is disabled for good. But a disabled sheet is still an element that answers `cssRules`, so the original went on being judged able to repaint any page, was owned by nobody, and the "has a view poisoned this document?" test therefore answered yes forever — a full page load on every navigation from that point until the tab was closed. The `<style>` half never showed it, because a `<style>` is re-hosted in place and so carries its owner. A sheet that paints nothing cannot poison the next page, and it is no longer counted as if it could; containment now covers both element kinds, which is what page ownership was built to do. Measured against a live banIP install on 25.12/apk and 24.10/opkg, with the same click and only this file differing: leaving banIP → Feeds discarded the document before and keeps it after, and banIP's own page still carries its styling from the fenced copy.

- **Dragging Wallpaper → Dim left "Save as default" greyed out, with nothing to press.** The slider is one of the eleven per-browser axes and moves this browser away from the saved router default, but it was the one axis wired straight to its applier instead of through the wrapper that re-reads the button's state — on the strength of a comment describing the behaviour it had before it became a per-browser axis. The button is the whole status display here (enabled "Save as default" when this browser diverges, disabled "Saved as default" when it matches), so it sat disabled while reporting a match that no longer held, and the only way to save the change was to close the popover and re-open it. All eleven axes now refresh it. Measured on both stands from a baseline saved so the button starts greyed, which is what makes the slider the only thing that can move it: `fs-photo-dim` went to 20 with the button still reading "Saved as default" before, and reading "Save as default" after.

- **Resizing the window left config tables scrolling sideways, and they never recovered.** `luci-base` measures the widest row-actions cell and writes it as an inline pixel width on the header, footer and every actions cell of a config table. It re-runs on resize, but it only clears its own cache and leaves the inline widths standing, so the fresh measurement reads the width it pinned last time: the pin feeds itself and can only grow. On a stock theme that is invisible, because a config table is a table at every width. This theme cards it below 960px of column, where the actions cell deliberately spreads its buttons across the whole card — so the number measured there is the card's width, and carrying it back into table mode is absurd. Measured on Network → Firewall → Zones: loaded at 1000px and grown to 1280px, the actions column pinned 634px and the table rendered 1267px inside a 1056px column, 256px of permanent horizontal scroll, where a fresh load at 1280px renders 966px. The narrow bar has the same fault from the other side — at 768px there is no sidebar and the column is 712px, at 800px the sidebar returns and it is 520px, so the window grows while the room shrinks. The pin is now dropped whenever the room changes, which covers both, and the column still lines up across rows. 21 of 136 page × width combinations scrolled sideways before; none do now, in both Chromium and WebKit, on 24.10 and 25.12.

- **A session-long browse leaked about 12 KB per page, and it never stopped.** The same `luci-base` routine ends by attaching a `resize` listener to `window` for each config table, and the callback closes over that table. Nothing removes it. A full page load takes the listener with the document, which is why no stock theme shows this; client-side navigation keeps one document for the whole session, so every visit to a config page left another listener holding another detached table. Measured over 120 navigations: `window` went from 1 resize listener to 31, and a heap snapshot 280 navigations wide had grown by 26 880 element-data records, 23 600 text nodes, 18 520 listeners and 1 160 `<form>`s — 11.8 KB per navigation on a curve that never flattened. The theme now claims that hook before it is attached: the re-measure it existed for is the same one the fix above already does, from the room rather than from a window event. Over 560 navigations the heap now settles at 0.8 KB each and plateaus.

- **Three inputs the chrome took on trust from outside itself.** A menu node named `constructor` or `__proto__` — a name any package may choose in its `menu.d` — was read straight out of the icon table's prototype and concatenated into the sidebar's markup as `function Object() { [native code] }` and `[object Object]`; the table has no prototype now. A dispatch path passing through a childless node threw while building the section tabs, and that throw escapes the chrome renderer, taking the mode menu, the tabs and everything wired after it with it — the tree walk now tests `children` before dereferencing it, exactly as the router's own walk always has. And the update check, which lives in the optional updater package and reaches GitHub over the network, had its resolved value read without a rejection arm, so a router that could not reach the network logged an unhandled rejection from a control whose entire job is to stay hidden when there is nothing to report; no answer is now treated as no update. Two of the three were reproduced on the stand rather than argued: a `menu.d` node named `constructor` put `function Object() { [native code] }` inside the sidebar link's markup and now renders the default icon, and an updater stub whose `check()` rejects raised a page error before and none after, with the badge hidden either way. The third is hardening — a dispatch path's ancestors have children by construction, so the deref is unreachable on a well-formed tree, and the walk now simply cannot be the thing that breaks if one is not.

- **A read-only page opened by a click no longer arrives with live Save and Apply buttons.** `luci.js` implements `hasViewPermission()` as `!env.nodespec.readonly`, and views plus its own Save/Apply footer key their disabled state off that one flag. The dispatcher decides it twice over: `apply_tree_acls()` marks a node in the menu JSON when that node's own `depends.acl` grants read without write, while a real request folds every ancestor's acls into `ctx.acls` and stamps the leaf from the fold. The router read the leaf's own flag, which for most read-only pages is simply not there. Found by diffing the full-load snapshot against the click-arrival snapshot for all 93 pages the menu offers: a full load of `admin/status/logs/syslog` reports read-only — the flag sits on `logs`, two levels up — against writable on a click, and the same for `dmesg` and all four realtime graphs. For a root session those six are all of them; for a session with a narrower ACL it is every page whose section is read-only. The verdict is now folded down the resolved path the way `check_acl_depends()` folds the accumulated list, and the 93-page diff carries no state difference left.

- **Back and Forward opened the previous page at the top when the menu is a bar.** The router records the scroll offset itself because no browser restores an inner scrollable region on a same-document traversal — but only for `#maincontent`, the sidebar layout's scroller, leaving the horizontal layout's document scroller to the browser's own `scrollRestoration`. That is the same mistake one level up: the browser restores at the traversal, i.e. before the handler swaps `#view`, and the swap collapses the document's height under the offset just restored, so the clamp takes it back to 0 with nothing left to re-apply it. Measured on the stand at 1400×800 — Processes scrolled to 400, System opened, Back: 0 before and 400 after, where the sidebar layout was and stays 400; Forward then Back again gives the same. Both offsets are now recorded per history entry and replayed on whichever scroller has grown tall enough to hold them.

- **The Appearance popover and the command palette rode Back and Forward onto the next page.** Both close on a click outside, on Escape and on their own trigger — every one of them a user act on the document, and a history traversal is none. The forward path only looked correct because the click that navigates is itself an outside click. It is a focus defect more than a paint one: both are `role="dialog"` with `aria-modal="true"` and wrap Tab at both ends, while the router moves focus to the content wrapper behind them — an assistive technology is then told it is inside a modal dialog whose focus has left the dialog. Measured: open Appearance, press Back, and `aria-expanded` stayed `true` over a page that had changed underneath; it is `false` after, and the same for the palette, with both still opening, closing, picking a result and returning focus as before.

- **One page renaming the browser tab renamed every page after it.** The title is `<host> | <page>`, and the host half was re-derived from the live `document.title` on every hop, so a view that sets a title of its own — log viewers and dashboards do — became the host for the rest of the session. Measured: after a view set `document.title` to `ACME Dashboard`, the next two hops read "ACME Dashboard | Routing" and "ACME Dashboard | System". The host is now taken once, at chrome init, from what `head.ut` stamped, and cannot drift.

### Performance

- **Nine narrow declarations that a broader rule already provided are gone.** Making the long-value break a default for every table cell (above) turned six copies of `overflow-wrap: anywhere` into restatements of it — in the data-table rule, the Overview grid's phone tier, the package list's fourth column, the DHCP-lease columns and the Overview progress rows — and a search for the same shape found three more that predate it: `#view .table[id], table.fs-dt { width: 100% }` (base already gives every `.table` that), `#modal_overlay .modal { border-radius }` (base rounds a modal to the card radius, under a note here still claiming base used 3px), `.cbi-value-field select option { color }` and `#packages.fs-stacked .td { min-width; width }`. Each was verified the same way before removal: confirm in a live document that the narrow selector's elements are a strict subset of the broad one's, switch the declaration off, and check that no computed style moves — across seven pages, three widths and both layouts, over 100 to 1941 matching elements apiece. Two candidates that looked identical by that test were kept: `word-break` on the package list's fourth column and `min-width: 0` on the Overview cells both moved elements when switched off. The stylesheet goes 135 734 → 135 425 bytes, and 8 of 14 full-page screenshots are pixel-identical with the rest differing only in uptime and traffic counters.

- **Three small things the SPA router accumulated for the life of a session are bounded or dropped.** This document outlives every page in it, so anything the router keeps per navigation keeps growing: the scroll-offset map held one entry per history entry and never evicted, the hover prefetch held the last link a pointer crossed — and an element holds its parent, so that one anchor pinned the whole detached tree the content swap had just thrown away — and the five-second timeout that caps the wait on an in-flight prefetch stayed armed behind every navigation whose prefetch had already landed. The map is now capped at 50, which is more history entries than a browser lets you traverse back through; the anchor is released on every navigation; the timer's loser is cancelled.

- **A link carrying `?query` or `#hash` is no longer prefetched.** Such a link full-loads — the router only ever pushes bare paths — so warming its view module spends a request on a page the client path can never open. The click handler declined those from the start; the three prefetch triggers (hover, focus, pointer-down) had each grown a copy of the URL test without that half, and they share one filter now.

## [0.11.7] — 2026-07-29

### Changed

- **The install instructions keep the feed's key through `/lib/upgrade/keep.d/` instead of `/etc/sysupgrade.conf`.** sysupgrade reads both — `list_static_conffiles` feeds `find` from the two together — but a file of the feed's own can be rewritten where appending cannot: running the install twice used to leave two copies of both paths in a file that belongs to the user, and undoing it meant editing that file by hand rather than `rm`. Measured on 25.12.5: with the keep.d entry present `sysupgrade --create-backup` contains the key and the repository list; without it, neither. The README also carries the feed's badges now, which are generated from the index the feed just built and so cannot claim a version nobody can install.

- **Every released package carries this repository's own signature.** `owfeed sign` runs in the release job, before the manifest is written, with an EC key whose public half is pinned in [owfeed-packages](https://github.com/owfeed/owfeed-packages) — the feed now refuses a package it cannot attribute. The feed signs its index and not the packages it carries, which is the right split and left a gap: a published `.apk` held no evidence of who built it, so "the author is responsible for this package" rested on nothing checkable. This signature is inside the file and reaches the router, where anyone holding the public half can confirm the origin **without trusting the feed that served it** — which the index cannot do, since it only ever proves that the feed published something. It changes nothing about installing: apk takes its trust from the signed index, and a package with no signature at all installs, upgrades and removes normally. It is evidence, not a gate.

- **The released packages are built by [owfeed](https://github.com/VizzleTF/owfeed), not by the OpenWrt SDK.** Both formats now come out of one staged rootfs: `./tools/stage.sh && owfeed build` produces `luci-theme-footstrap-<v>-r1.apk` and `luci-theme-footstrap_<v>-r1_all.ipk` in seconds, where the two SDK legs spent about five minutes each downloading, verifying and unpacking a cross toolchain to build a package containing not one compiled byte — CSS, ucode templates, browser JS and fonts. Verified against the released 0.11.6 rather than argued: the payload is **byte-identical across all 72 files**, including every minified JS file, every stripped template, and both `.lmo` catalogues — owfeed's own compiler matches `po2lmo` exactly. The one file that differs is `cascade.css`, and it differs in the safe direction: the SDK path mangled the private `--fs-*` names with 10 reserved names because CI minified the JS *before* the SDK read it for the reserved set, so the shipped sheet depended on who built it; staging mangles before minifying, which reserves the full 15 and costs about a kilobyte. The SDK verification did not leave with the SDK — owfeed fetches the host `apk` out of a release SDK tarball and holds it to the same contour this workflow ran inline: ed25519 over `sha256sums`, with OpenWrt's branch key pinned from a different host.

- **`luci-theme-footstrap/Makefile` stays, and is no longer a second source of truth for what happens at install time.** `tools/stage.sh` extracts the `postinst` and `postrm` bodies out of the Makefile's own defines and hands them to owfeed, which wraps them in `default_postinst` / `default_prerm` exactly as `package-pack.mk` does. Two copies of a `postrm` — a script that only ever runs on somebody else's router, months later — is the worst duplication in this repo to let rot. `tools/conffiles.mjs` now checks `owfeed.yml` alongside the Makefile for the same reason: the released package is built from the former, so a `conffiles` correct in one file and missing from the other protects nobody while still reading as protected.

- **The packages are reproducible.** `SOURCE_DATE_EPOCH` is the **commit's** timestamp, not the job's. Both containers record mtimes and a package's identity is a hash over its payload, so without a fixed epoch byte-identical content rebuilds into a package that claims to be new — which invalidates every cached copy and makes an integrity check report tampering that did not happen. Re-running the workflow over the same commit now produces the same bytes.

- **The SDK's branch signing keys moved from the workflow's build matrix into `luci-upstream.pin`.** That matrix went away with the SDK legs, and `luci-theme-footstrap/build-apk.sh` — the local SDK build, the one path that still needs them — read them out of it, so leaving them there would have left a convenience script parsing a file section that no longer exists. `build-apk.sh` itself is kept and its purpose restated: it exercises the Makefile, luci.mk, jsmin and the SDK's own packaging, which must keep working for anyone building this theme in an SDK or a feed. Nothing released comes from it.

- **The signed release manifest is written by `owfeed release`, where this repository hand-rolled it.** Same file, same trust chain — owfeed's shape was modelled on this project's manifest — so the migration had one job: not to break a reader that is already on somebody's router and cannot be fixed remotely. The first line now reads `owfeed-manifest 1` rather than `footstrap-manifest 1`, which nothing parses; the architecture each package was built for is a new **trailing** field, because `mf_pkg` reads fields 4, 5 and 6 positionally and anything inserted ahead of them would have made every update fetch a URL that 404s. Checked by running the fielded installer's own awk over a manifest built by the new path, and the workflow now asserts the field order on every release rather than trusting it. The signatures were verified with `usign` built from the commit the router's own binary comes from: all three accepted, and a manifest with one byte appended rejected.

- **owfeed is installed by its own action, which verifies the binary against GitHub's build attestation before it reaches `PATH`.** It replaces `go install …@<commit>`, which compiles the tool in every job and trusts whatever the module proxy returns for that revision. The `SHA256SUMS` file beside a release is not a check either — the same host serves the binary and the checksum, so whoever can replace one replaces the other, which is the argument this project already makes about GitHub's asset digest and about OpenWrt's `sha256sums`. An attestation is signed by GitHub's own identity and recorded in a public transparency log, and the action pins the *workflow* allowed to have produced it rather than merely the repository. Measured on the released binary: genuine verifies, one byte appended does not, and neither does the genuine binary checked against a different repository. The action is pinned by commit (= tag `v0.1.3`) like every other third-party action here, and `version:` names the same release — the ref pins the action, the input pins the binary.

- **`tools/build-usign.sh` is idempotent.** The release job now builds usign in one step and verifies with it in another, and `git clone` into an existing directory fails — the old script assumed one call per job. It reuses a checkout only when it is at the pinned commit and refuses a directory holding anything else, because a tree at some other revision is exactly the drift the script exists to prevent.

- **The installer's own signature is the one thing still signed by hand.** `owfeed release` signs the packages it finds in the per-architecture directories and the manifest that names them; `install.sh` is not a package, and it is signed because it is executable code handed to root. Nothing can check that signature during `curl | sh` — the script IS the first thing that arrives — so it is not a link in the install chain; it exists so a careful admin can verify the installer out of band, and so the Pages mirror can carry `install.sh.sig` beside it.

- **The feed is the first way to install this theme, and the installer is the second.** It is carried by [owfeed-packages](https://github.com/VizzleTF/owfeed-packages) for both release lines, and this README mentioned it nowhere — so a reader learned about `install.sh` and never about the path that upgrades with `apk upgrade` and needs no self-updater running at all. The installer keeps its place as what it is genuinely for: a router that cannot add a repository, or has no route to one. The two must not be mixed on one router, and that is now said where somebody reads it before doing it rather than after — `apk add ./file.apk` writes a content-hash pin into `/etc/apk/world`, the pin survives sysupgrade, and the package then never upgrades from the feed again.

- **The installer is signed by `owfeed release` too, and the last hand-rolled usign call leaves the release job.** `--sign-also install.sh`, added in owfeed 0.1.5 for this case, signs a file published beside the packages without putting it in the manifest — the manifest is an inventory of packages a feed ingests, and a feed has no use for an installer. Same key, same signature, one fewer step holding the secret: the release job no longer builds usign from `luci-upstream.pin` to sign one file by hand. `tools/build-usign.sh` stays where it belongs, verifying what is about to be published with the binary the router's own is built from, and `luci-theme-footstrap/build-apk.sh` still uses it for a local SDK build.

### Fixed

- **A third-party app's stylesheet no longer dies on the first navigation away from the page that injected it.** A sheet that arrives as a `<link>` is re-hosted into the theme's cascade layer — the original silenced for good, an `@import` shim painting in its place — and the shim is scoped to the page that owns it, keyed by `currentKey()`. That key read the URL, and the URL is not the page: LuCI's dispatcher walks a node down to its firstchild without rewriting the address bar, so `/cgi-bin/luci/admin/status` (the Status menu's own link) and a bare `/cgi-bin/luci/` on a router without `luci-mod-dashboard` both render `admin/status/overview` while the URL says `admin/status` and nothing at all. One navigation later the router hands `scopeToCurrentPage()` the RESOLVED leaf, the two keys cannot match, and the sheet is disabled for the life of the document — with the app's own `<link>` already silenced, nothing brings it back. Measured on owrt2512 and owrt2410 with `luci-app-mwan3`, whose Overview include injects `#mwan3-service-status > .alert-message { display: inline-block; width: 15rem; … }`: a full load on `/admin/status` drew the interface card as `inline-block 240px 96px`, and System → General and back left it `block 966px` — every MultiWAN card stacked full-width down the Overview. The key is now `L.env.dispatchpath`, what the server actually dispatched to, with the URL kept only for a document that never received the bootstrap; 240px before and after on both releases. Containment is unchanged and re-checked over eight pages and two rounds: banip, adblock, ssclash's Ace sheets and the mwan3 shim are all still dark on every page but their own.

## [0.11.6] — 2026-07-28

### Fixed

- **A package that ships an editor no longer flattens the whole chrome** — reported against `luci-app-ssclash`, where opening the page dropped the theme's spacing, bar, tabs and buttons, a reload fixed it, and hovering anything broke it again. The cascade layer order is fixed by the FIRST sheet in the document to name a layer, so `@layer tokens, base, theme, page;` in `cascade.css` only holds while nothing gets in front of it. Ace — pulled in by ssclash and by any package with an embedded editor — inserts its stylesheets as the **first child of `<head>`**, and lazily, adding more on first hover. Re-hosting such a sheet into `@layer theme`, which is what keeps a third-party sheet from beating the chrome outright (issue #8), then moved the first mention of `theme` above ours: the order inverted to `theme, tokens, base, page`, `base`'s `* { padding: 0 }` won, and the page rendered edge to edge. Measured on the router: `.fs-content` padding 24px/28px → 0 with the layer probe reading `base` as the winner. `fs-sheets.js` now re-declares the canonical order from a fresh `<style>` inserted first in `<head>` whenever a foreign sheet lands ahead of ours — fresh, because inserting a sheet re-runs the ordering while moving an existing one does not (measured both ways). Verified on 25.12 and 24.10 across all three states from the report: SPA arrival, reload, and after hovering.

- **Arriving at Status → Overview from another page no longer fails with "TypeError: L.itemlist is not a function"**, leaving the page stuck on "Loading view…". `require()` hands the object it was called on to the loaded module's factory, and `view/status/index.js` passes that same `L` on to its own includes, one of which — `30_network.js` — calls `L.itemlist(...)` directly. `ui` hangs those helpers on the runtime instance the dispatcher builds (`window.L = new LuCI()`), never on the prototype that a dependency-loaded module receives, so a stock view required through the wrong `L` dies mid-render three modules further down. The theme's overview module patched the stock view through its own prototype `L`, and because `require()` caches by class name, whichever caller gets there first binds that class for the whole page: on a full load the dispatcher always wins, on an SPA arrival it was a race against the router's own require — which is exactly why this only ever happened "sometimes, coming from another page" and never on a reload. Measured on the 24.10 dev router: 6 of 6 SPA arrivals failed with the page showing zero sections before the fix, 0 of 5 after, and the same on 25.12 and both ImmortalWrt boxes. `docs/14` now states the rule the fix follows: every require of a **stock** class from theme code goes through `window.L`.

- **The heading of a collapsed-rail submenu is no longer cut in half** (issue #22). The flyout's title is drawn with a `::before` on the submenu `<ul>` — and that same pseudo-element is the bar layout's invisible hover bridge, an absolutely-positioned 10px strip sitting above the panel so the pointer can travel into it without dropping the hover. The rail's rule re-pointed `content` at the section name and inherited the geometry: measured, the heading rendered at `top: -10px` with `height: 12px`, i.e. out of the flow and ten pixels above the panel, where the flyout's own `overflow: hidden` clipped the top off every letter. It is stated back into the flow now (`position: static; inset: auto; height: auto`), which is also what gives the title its space in the column — the rail brings its own hover bridge as `li.has-sub::after`, so nothing here needs the bar's.

- **The spinner on a button inside a data table no longer draws on top of its label** (issue #22, and #15 before it). Clicking "Reserve IP" in the overview's DHCP leases adds `spinning` to that button, and the glyph landed over the first letters of the word instead of beside it. The cause was structural rather than local: the glyph was `position: absolute`, so the host had to be told to leave room for it with a `padding-left` that had to out-rank whatever else was padding that element — a ladder of seven selectors, each one class more specific than the rule it was written to beat. `.cbi-section .table[id] .td .cbi-button` is `(0,5,0)` and beat all of them, leaving the button at 10px of left padding where the glyph needs 32. The glyph now sits **in the flow** (`display: inline-block; flex: 0 0 auto`), reserving its own space, so no host padding is involved and there is nothing left for a future rule to out-rank; the ladder is deleted. The same button mid-click is rendered in `docs/gallery.html` from now on — neither this bug nor #15 was visible there, which is why both had to be reported from a router.

- **A status alert is opaque again on the Cats wallpaper.** The six coloured variants painted `background: var(--fs-*-fill)`, and a `-fill` is an 18% `color-mix` with `transparent` — with nothing behind it. On a flat background that reads as the intended tint; with the wallpaper on, the doodles tile behind the content at full strength (the wallpaper leaves them there precisely because every block that carries text paints an opaque `--fs-panel` of its own) and read straight through every notice, warning and error on the page. The plain `.alert-message`, the only one still on `--fs-panel`, was the one that looked right. The tint is now a background *image* layer over the panel colour, so the named 18% step is unchanged and an untinted router sees the same pixels it did.

## [0.11.5] — 2026-07-26

### Added

- **The theme speaks Spanish** — a complete `es` catalogue, all 76 strings, contributed by [@castillofrancodamian](https://github.com/castillofrancodamian) (PR #21). It ships **inside** the theme package like the Russian one, not as a separate `luci-i18n-footstrap-es`: a per-language package is what broke the update button on every router in the field (issue #6), and a bundled catalogue also cannot lag a version behind the theme it translates. Three strings were corrected after the merge, and the first is the interesting one: `Dim` is the wallpaper scrim slider, not a colour mode, so "Oscuro" would have printed the same word as `Dark` two groups above it — a msgid alone does not say what control it labels.

### Fixed

- **A third-party app's CSS can no longer fold the sidebar into a top bar on a full-width desktop** (issue #19). The theme measures whether the content column still has room once the sidebar has taken its cut, and it resolves the four width tokens by assigning each to a throwaway `<div>` and reading the used width back. That div is an ordinary element in the document every `luci-app-*` shares, it carries no chrome mark — so `fs-sheets`'s fence deliberately does not spare it — and its inline styles were not `!important`. An app shipping `div { min-width: 500px !important }` therefore won every read: all four tokens came back 500, so the cut the sidebar was said to take became 500 + 2×500 and the "does the content still fit" floor moved to exactly 500 + 500 + 1000 = **2000 CSS px**. That is why it was reported as a *zoom* bug — Chrome at 90 % hands the page 2063 CSS px and the sidebar stayed, at 100 % it hands 1857 and the sidebar became a bar on a 1920×1080 screen. Reproduced on the dev router with that one rule at 1155/1440/1857/2063 px, before and after. The probe's own declarations are now `!important`, which a style attribute wins outright against any author rule, and `box-sizing` is stated so a foreign `border-box` cannot shave the reading either. A plausibility net backs it up: the rail *is* the sidebar collapsed, so `0 < rail < sidebar` holds by construction, and both known failure modes destroy that relation — a hijacked probe reports one foreign width for all four, a renamed or missing token reports 0 for all four (an absolutely-positioned empty div shrinks to 0, and 0 is finite, so the per-read fallback never fired). Neither is visible in a single number; only the relation between them gives it away.

- **Tapping a link on a phone no longer downloads the page's module twice.** The prefetch is a `fetch()` and the navigation's own load is an XHR, and two requests for the same URL do not coalesce — so a click that landed before the prefetch finished fetched the module a second time, at full latency, and gained nothing at all. Measured on the dev router at 120 ms RTT: the prefetch ran 2664→2788 ms and the require's XHR 2682→2788 ms for the same 8.6 KB. That is the *normal* case on a touch device, where `pointerover` arrives in the same moment as the tap, and it also hits any fast click over a slow link. The navigation now waits for an in-flight prefetch instead of racing it, which costs nothing — the XHR would have waited for exactly those bytes — and is capped so that a wedged prefetch can never wedge a navigation. Speculation *below* a link the user has already clicked now stops as well: after the click, `require()` fetches the same graph and pipelines its parsing against it, and waiting for the whole subtree instead measured 658 ms against 525 ms for the race, in exchange for a duplicate that stopping avoids outright.

- **Keyboard navigation gets the prefetch too — it had none whatsoever.** The only trigger was `pointerover`, so a user who Tabs to a link and presses Enter never fired a single pointer event and the whole optimisation was invisible to them. `focusin` is the keyboard's hover, and the Tab→Enter gap is human-scale, so the module has usually arrived by the time Enter lands; the arrow-key highlight in the command palette warms its row the same way (debounced, or typing would warm the top result for "w", "wi", "wir" in turn). `pointerdown` closes the one pointer case `pointerover` cannot see: a link that scrolls **under** a stationary cursor crosses no boundary and fires nothing.

### Performance

- **A first visit to a page is up to 1.9× faster, because the prefetch now follows the module's own dependencies.** Warming just the view class left its own `require` pragmas one round-trip behind it — `view/network/routes.js` pulls `tools/network.js`, 40.5 KB. The bytes of the root are already in hand, so reading the body and scanning it for pragmas is free. Measured at 120 ms RTT on a first visit: `network/routes` 418 ms with the view warmed against **296 ms** with its dependencies warmed too, exactly one round-trip; over six pages, 1713 ms with no prefetch → 1184 → **1052**. Two traps came with it, both caught by measurement rather than reasoning. The scan must not be line-anchored: the shipped files are minified and every pragma sits on one line, so `/^'require …'$/m` matches **nothing**, silently — the first cut of this feature measured a win of zero for that reason. And six class names have no file at all: `luci.js` seeds its registry with `{ baseclass, dom, poll, request, session, view }`, which `require()` answers from memory, so a walk that trusts the pragmas puts 404s for `view.js`, `poll.js` and `baseclass.js` in the console of every page load — the same noise this theme already refuses when it probes for `fs-update.js` server-side.

- **The five most recently visited pages are warmed at idle, so the first visit of a session is fast without touching anything.** The per-link prefetch needs a hover, a tap or a focus first, so the first visit still paid for its whole module chain; the recents list the command palette already keeps is the best predictor of that page anywhere in the theme, since an admin lives in three or four of them. Measured at 120 ms RTT with a fresh HTTP cache and **no hover at all**: `network/routes` 289 ms against 553 cold, `network/dhcp` 315 against 443, `system/system` 288 against 421. Capped at five, the current page skipped, deferred to `requestIdleCallback`, and dropped entirely under `navigator.connection.saveData` — speculation is the first thing that should go on a metered link, while the per-link prefetch stays because a hover or a tap is a deliberate gesture. Walking the whole menu instead would pull every view module on the box, which is the cost `docs/22` warns about.

- **Four faster-looking routes were measured and rejected, with the numbers recorded so nobody re-derives them** (`docs/17`). `<link rel=preload>` for LuCI's modules double-fetches in the `as="fetch" fetchpriority="low"` form too, not only `as="script"`: 49 → **71** requests and +250 KB wasted for a wall time of 835 → 832 ms. Flattening the module graph at the entry point does collapse four request waves into one and still buys almost nothing — 835 → 804 ms — because HTTP/1.1 allows **six connections per host** and the waves simply re-form as batches of six, while `menu-footstrap`, the chrome's own bootstrap, finishes at 395 ms instead of 200 ms from queueing behind twenty siblings. Prefetching `uci.load()` for the common configs changes nothing (1113 → 1106 ms, identical request counts) even though `uci.js` really does cache. And Service Workers with CacheStorage are not expensive but *absent*: a LAN IP over http is not a secure context, measured on the router as `serviceWorker: false`, `caches: false`, `navigator.storage: false`.

## [0.11.4] — 2026-07-26

### Added

- **The navigation benchmark reports CPU, on both ends, in two separate tables** (asked for on the OpenWrt forum). Wall-clock time answers "how long did I wait"; it does not answer "what did this cost", and the two can disagree — a theme can be fast because it made the *router* do the work, or fast on the router while burning the client's battery. **Router:** `utime+stime+cutime+cstime` of `uhttpd`+`rpcd`+`ubusd`, read from `/proc` at the edges of each theme's passes. The `cutime/cstime` halves are what make it work — uhttpd forks a CGI per request and a reaped child's CPU lands in its parent, so the ucode that renders the shell is counted (verified: 10 shell renders moved uhttpd by 41 jiffies, while rpcd, which the login page never calls, did not move at all). Plus the `/proc/stat` figure for the whole box, printed beside an idle baseline taken before and after, because that box also routes traffic. **Client:** CDP `Performance.getMetrics` deltas per navigation — `TaskDuration` with a script/style/layout/v8-compile breakdown; verified that these counters survive a full page navigation (the renderer process is reused for a same-origin load), and a negative delta is dropped rather than counted as a suspiciously cheap navigation. Result on real hardware: the same tour of 190 navigations costs the router **17.8 s of CPU against bootstrap's 37.0 s**, i.e. 91 ms versus 190 ms per navigation, and the client 26.6 ms versus 45.8 ms of main-thread time. Three traps are called out in the output itself: an open LuCI view polls once a second, so the polling rate is measured separately (parked on one page) and discounted before dividing by the navigation count; the percentage rows are **rates** over a window whose length the theme changes, so a faster theme shows a *higher* percentage on *less* CPU and only CPU-seconds compare; and `/proc/stat` inside a Docker container is the **host's**, so the box figure there would include the benchmark's own browser — which is why the published numbers come from real hardware. Also recorded: `V8CompileDuration` is ~0.1 ms in both themes, so re-compiling `luci.js`/`cbi.js` is *not* where a full reload loses.

### Fixed

- **Leaving a Realtime Graphs page no longer costs a full page reload.** Stock LuCI's five `status/realtime/*` views each append a `<style>` at MODULE EVAL carrying `svg text { fill: #eee; font-size: 9pt }` — real properties on a bare selector, so invasive by the same definition that catches `[class] { padding: 0 !important }`. `documentPoisoned()` therefore declared the document spent and the SPA router fell back to a real navigation on the way **out**. Measured on the router: **37 of 38** pages navigated in-place instead of 38, `status/realtime/load` **15 ms → 157 ms**, and the whole realtime family 2–10× slower. An invasive sheet is now *contained* rather than fatal: it is tagged with the app that injected it and darkened while that app is not on screen, so it cannot reach another page and the document survives. Deleting it on the way out is the obvious fix and the wrong one — the append is at module top level and `L.require` caches the module, so a second visit would render unstyled; disabling is reversible, which is the whole difference. The re-measure gives **2.60× against bootstrap** (from 2.15×), **4.31×** median per page, **38/38** in-place, and the individual pages back where they belong: `realtime/bandwidth` 168 → 31 ms, `realtime/connections` 68 → 19 ms, `realtime/cpu` 68 → 28 ms, `overview` 678 → 392 ms.

- **Ownership is per APP, not per page, and that is measured rather than assumed.** The per-page version was written first and swept against a router with 62 third-party pages: `luci-app-zapret2` has three pages sharing ONE injected `<style>` (`.label-status { … !important }`), so it belonged to whichever loaded first and arrived **dark** on the other two — an app silently losing its own styling, which is a class of app rather than a corner case. The key is `admin/<group>/<app>`, the smallest one that keeps an app's pages together while still blocking the leak onto other apps and onto stock pages. Segments, never the dash-joined `data-page`: a dispatch segment may itself contain a dash (`admin/system/package-manager`).

## [0.11.3] — 2026-07-26

### Changed

- **A `notice` alert is informational, not a success.** Grouped with `.success` — where `styles/base` had left it — it was pixel-identical to it: same fill, same rail, no other channel, so one status word carried two meanings while the theme's own `.label.notice` was accent and `.cbi-tooltip.notice` neutral. What settles the direction is what LuCI means by the word: `ui.js` emits `notice spinning` for the "applying configuration changes" banner — *in progress*, not done — and stock `luci-theme-bootstrap` paints notice from `--background-color-*`, keeping green for `.success` alone. It joins `.info` on the accent.

- **The toggle switch, the checkbox and the radio follow the Density axis.** They were the only controls in the theme that did not. The switch was five bare literals, so it stayed 40×22 at Compact *and* at Large while every button and field beside it moved (38 → 32.3 → 43.7); the checkbox read `--fs-space-4`, i.e. the multiplier for **air**, which drops to .65 at Compact and stays 1 at Large — so its tick box went to **10.4px**, smaller than anything else on the page, and then refused to grow at Large. `02-tokens.css` states the rule they broke: "add a size OUTSIDE these ladders and it silently stops responding to the axis", and `--fs-density-box` is defined for "boxes that must HOLD text or an icon", which is what a tick box is. Measured on the router afterwards: the switch now goes 34 → 40 → 46 in step with the buttons, and the checkbox 13.6 → 16 → 18.4. The knob's travel is derived from the three sizes instead of a hand-written 18px — including the `- 2px` for the pill's borders, since an absolutely-positioned knob is placed against the padding box while the width is border-box, and omitting that term put the knob 2px off-centre. The invisible 44×30 hit overlay stays literal on purpose: it is the WCAG 2.5.8 floor, and a floor that shrinks with a preference is not one (at Compact the target is 38×26.7, still over the 24px minimum).

### Fixed

- **In Windows High Contrast, "this port is up" and Save & Apply read as states again.** `95-a11y-media.css` already states the principle — a state carried by background alone vanishes when the OS replaces every colour, which is a correctness bug — and repaired the active tab, the checked toggle and the selected dropdown row. Two more were left behind: `.ifacebox-head.active` was indistinguishable from a dead port, and Save & Apply did not read as a **button** at all. That one is the worse of the pair: it is a `.cbi-dropdown` wrapper, so with its fill forced to Canvas only the label inside the `<li>` kept a highlight, leaving what looks like selected text beside a bare chevron. Both join the existing repair's selector list rather than getting a rule of their own. Deliberately **not** extended to the seven alert variants and five `.label` variants: the proposal there was to encode severity in `border-style` (dashed/dotted/double), and a border style is not a scale anyone can learn — the honest repair is a word or an icon in the markup, which belongs to `ui.js`.

- **Hovering a row action no longer drops its label below the contrast floor.** The outline buttons inside a table cell set their hover ink to the role colour on a translucent tint of that same colour — `--fs-accent` on `--fs-accent-soft`, and the matching pair for positive and negative. Measured by compositing the tint over the surface beneath it, per palette and mode: **4.07:1 in footstrap/light and 4.41:1 in hicontrast/light**, both under AA's 4.5, against 8.05 and 13.64 now. Neither gate could see it — axe does not hover and the computed-style differ is blind to `:hover` — while this same file already forbids the pattern twice with its own measurements (Save at 4.25:1, the alert chip at 3.4–4.4). The ink is `--fs-text`; the role still reads from the fill and the border, exactly as Save and Reset carry theirs. The positive variant also gains the `-line-hi` border its two neighbours already had, so hovering it no longer looks less responsive than the buttons beside it.

- **The keyboard focus ring is visible on the tab you are actually on.** It was drawn as `outline: 2px solid var(--fs-accent)` inset by −2px — on the active pill, whose background *is* `--fs-accent` (measured on the router: both `rgb(86,157,245)`). Tabbing along a strip, the indicator vanished the moment it reached the current page's tab. Both states now take `--fs-focus-ring-solo` (see below), whose 2px gap in the surface colour is what lets one value serve a pill whose background is the accent the ring is drawn in. `box-shadow`, not `outline`, because the strip clips — the reason the outline was inset in the first place.

- **Keyboard focus is visible in the sidebar menu, on the chrome's buttons, on both range sliders and on a checked toggle — none of which showed an indicator at all.** `--fs-focus-ring` is a 10–15% tint of the accent, so composited on the surface it lands on it measures **1.15 / 1.27 / 1.17 / 1.29 : 1** across palette × mode, against the 3:1 WCAG 1.4.11 wants from the thing that tells you where focus is. That is legitimate only *beside* a second channel: every field also flips `border-color` to `--fs-accent`, a change measuring 4.88–6.52:1, so there the border is the indicator and the tint is its halo. Three groups had no second channel and were relying on the tint alone — every sidebar menu link plus Search/Appearance/Logout and the rail toggle, the section tabs, and `input[type=range]` in both flavours (the widget's track sets `border: 0`). Worse, on a **checked** toggle — half the switches on any page — the border flip is `--fs-accent` on an `--fs-accent` fill (measured on the gallery: fill `rgb(86,157,245)`, border `rgba(86,157,245,.97)`), so a focused checked switch showed literally nothing. There is a second named ring now, `--fs-focus-ring-solo`, for the case where the ring is the whole indicator: 2px of surface then the solid accent, which measures 5.19–8.52:1 on the panel and 4.88–9.14:1 on the page. It also gives a name to the halo two rules had already written out by hand. Verified on the router by swapping the sheet under a live page: the menu link's ring went from `color(srgb … / 0.15)` to solid accent at **7.53:1**.

- **The modal and the tooltip use the theme's one floating-surface elevation.** `base/60-modal.css` drew the dialog's shadow as `0 0 3px var(--fs-panel2)`, and in footstrap light `--fs-panel2` and `--fs-bg` are the same hex — the shadow under the top of the z-stack was painted in the exact colour of the page behind it (1.00:1; dark 1.27, hicontrast 1.06/1.14, and always *lighter* than the canvas, so a glow rather than a shadow). `.cbi-tooltip` was lit by `0 0 2px var(--fs-border)`, a raw 2px halo in the hairline colour — 1.08–1.86:1 against the surfaces a tooltip lands on — while the theme already overrode the single instance somebody had looked at (`.zonebadge .cbi-tooltip`) to `--fs-shadow-pop`. Both take `--fs-shadow-pop` now, like every other floating surface: the open dropdown, `::picker(select)`, the rail flyout, the search box, the appearance popover. `cssdiff` over three pages and 3266 elements reports exactly these 14 box-shadow changes and nothing else. Both base declarations were dead afterwards and are gone, which `audit.py --strict` is what asked for.

- **`docs/gallery.html` renders the tab strip and the zone badge as LuCI really emits them.** Two more cards were showing shapes nothing produces, so a rule could be rewritten under them and measure zero diffs. The section strip is the *theme's* own (`fs-chrome.js`) and marks the current page with `.active` on an `li.tabmenu-item-<name>`, while `ul.cbi-tabmenu` — ui.js's in-form strip — marks it with `.cbi-tab`; the card wrote `.cbi-tab` in both, so the first strip rendered with **no active tab at all** (measured: all three items carried the muted ink). The zone badge was written as a plain `background:#a4d1a4`, where `firewall.js`'s `getZoneColorStyle()` declares `--zone-color-rgb` and paints *from* it — and `base/95-luci.css` re-mixes that var for dark mode with no fallback, deliberately, so the badge lost its colour entirely in dark (measured: `rgba(0,0,0,0)`). Also corrected: the card's claim that the forcing utilities carry the theme's only legitimate `!important`s outside the reduced-motion block (there are 22 of those, each accounted for), and `95-a11y-media.css`'s count of 13 flags in `theme/` and `pages/` (14) and its description of the focus ring as a 12% tint (10/15% — it is the one ladder member whose strength is per mode).

- **An alert's status reads from its stripe and its surface, not from whether the frame happens to be coloured.** `.warning`/`.error` set `border-color`, i.e. all four sides including the 3px stripe, while `.success`/`.notice` set only `border-left-color` — so three of the seven alerts wore a coloured ring and three a grey one, and the difference between "not applied yet" and "this is about to fail" hung on one pixel of frame. The ring is neutral now and the surface carries the status at the ladder's named `-fill` step, the one already used as a surface twice in `55-buttons.css` — not a fresh unnamed `color-mix`, which is how four spellings of one tint got in here before. `.info` was styled by nothing at all and fell through to a plain panel; it tints like the other statuses, while a class-less `.alert-message` stays flat, because a note is not a status. The paragraph ink goes to `--fs-text`: the lists beside it were already full strength, so a two-sentence alert had its first sentence muted and its bullets not. Contrast measured in **both** contexts — an alert on the page and inside a section, since the tint is translucent — across four palette/mode combinations: worst 8.27:1. The tint deliberately does not reach `.cbi-section-error`, whose list text is `--fs-danger`: at 12% that measured 4.4:1, an AA failure.
  Two shapes had to be added to `docs/gallery.html` first, because both changes measured **zero** diffs without them — the alert's inner table (the firmware Current/Available readout) was rendered by nothing here. Adding it immediately surfaced a real failure: that table's header keeps the muted eyebrow ink, which on the new tint measures **3.35:1** in hicontrast/light. It is `--fs-text` there now. The first attempt at that fix did nothing, because `.table .tr.table-titles .th` in `30-tables.css` is four classes and out-ranks a three-class selector however much later it sits in the sheet.

- **`.cbi-select` stops being the theme's only skeuomorphic control.** The legacy `luci-compat` shell — a `div` around a native `select` — painted `linear-gradient(--fs-panel, --fs-border)` on the box *and* again on a `▾` plate, and since `--fs-border` is lighter than the panel in the dark palettes it was also the one control that got brighter towards the bottom. Nothing else in the theme has a gradient. It now takes the themed `select` rule property for property: `--fs-panel2`, the palette-aware `--fs-select-chevron` at the same position and size, the same height and the same box, so a legacy shell and a modern select line up in one form column. This is the non-JS fallback — the people who see it already have something broken, and it should not additionally look like a control from another theme. Two things came out of it: the inner select needed the chevron's inset instead of an em-relative margin against a px-positioned glyph, and the disabled cue had lived **entirely** on the plate (`base/30-forms.css` dims `.cbi-select[disabled]::before` and never the shell), so with the plate gone the state had no visual at all until the shell took it. The DIV shell was absent from the gallery too, which is why a rule rewritten in full first measured zero diffs.

- **The pager buttons are square and on the control ladder.** They were the only buttons in the theme set in bare pixels, and the width opted them out of the Density axis while every other control shrank. Also corrected in the same pass: an off-ladder `height: 34px` that never rendered — the generic `.btn` floor already won — and a `min-width: 38px` that restated `--fs-ctl-h`'s own value. On a phone the app's own unlayered CSS still grows them, which is Zone 2 working as documented.

- **A table inside an alert uses the same column gap as every other table.** 14px was the only cell gap of that value in the sheet, and the comment above it defends flattening the frame, not the rhythm. The rest of the proposed padding sweep was not taken: three of the four values it wanted to unify are documented density decisions (`denser data tables`, `compact but readable`, the key/value gutter), i.e. four kinds of table with three deliberate densities rather than drift.

- **`docs/gallery.html` renders the Save & Apply split control the way `ui.js` actually emits it.** It had `<div class="cbi-dropdown">` with a nested `<button>` — a shape LuCI does not produce. The real wrapper carries `btn cbi-button cbi-button-apply` itself and holds its label in an `<li>`, and the theme paints it as one accent control (verified against a live router: `rgb(86,157,245)`, 143×38). With the wrong markup the wrapper matched the theme's *field* rule instead and rendered as a grey box glued to a blue button, so the card invited a fix for a bug the theme does not have — which is exactly what happened.

- **A submenu opened by hover can be reached with the mouse in every bar state, not only in the top layout** (issue #19). The bar is one piece of chrome — the top layout at every width, and the sidebar layout collapsed onto a bar once the content column drops below `--fs-content-min` — but three of its rules lived in the top layout's delta: `li.has-sub { position: relative }`, the panel's `left: 0`, and the invisible 10px bridge across the gap between the item and its panel. The base kept the opposite (`position: static`, panel pinned at `left: 16px`), so the collapsed sidebar opened its panel at the bar's left edge while the trigger sat mid-bar. Measured on the router at 760 px: the item at x=253, the panel at x=32, and moving the pointer down towards it leaves the `<li>` with nothing to bridge the diagonal, so the CSS `:hover` closes the panel — not one submenu entry was reachable. A phone never showed it, because `hover: none` disables the hover rule outright; the reporter hit it on a desktop with a narrowed window. The three rules move into the unguarded bar, and `clampDropdown` stops asking which *layout* is active and asks what the stylesheet asks — top layout **or** `data-narrow` — so an item near the right edge is nudged back inside there too (previously the CSS anchored the panel per item while the JS declined to place it). The vertical accordion turns the bridge off with the popup: with the panel static its containing block falls back to the `<li>`, leaving a 10px strip over the *previous* menu item that would eat its clicks. Verified on both releases across sidebar/top × 390–1440 px, and `cssdiff` reports 0 property diffs over 3266 elements on the desktop sidebar.

## [0.11.2] — 2026-07-25

### Fixed

- **An open dropdown's menu is detached from its control by the 6px the design asks for, instead of sitting 1px off it.** The gap was declared and dead. `theme/65-dropdown.css` carried three `!important` on the widget's `ul` margins whose stated adversary — an inline `margin` written by `ui.js` on an open list — does not exist: grepped on both 24.10 and 25.12, `ui.js` touches only `top`/`left`/`right`/`maxHeight`/`bottom` on that element, and only under `'ontouchstart' in window`, which is what the flags in `90-responsive.css` are for. They came in with the widget when `base/80-dropdown.css` was absorbed, from `luci-theme-bootstrap`, which has no `@layer` and needed a flag to beat its own `ul { margin: 0 0 10px 25px }` — here the layer split does that for free. What they were really beating was **this theme's own** popover `margin-top`, from a lower specificity, which is the shape CLAUDE.md forbids: a flag must fight an inline or unlayered declaration, never another footstrap rule. The two `.btn` rules then needed flags purely to escape the first one. All three removed; measured on `docs/gallery.html`, exactly one computed value moves (that gap, 1px → 7px) and nothing else. The sheet's `!important` count drops 29 → 26 and the `css-metrics` ratchet with it.

- **A monospaced value is no longer silently redrawn: `!=` stays `!=`, not `≠`.** The shipped JetBrains Mono subset carried 388 glyphs for 223 mapped characters — 165 of them reachable only through `calt`, the programming-ligature feature, which browsers enable by default. So a config value, an nftables rule or a log line rendered `->` as `→`, `<=` as `≤`, `|>` as `▷` and `<>` as `◇`: in a router UI that is not typography, it is a lie about what the device stores. Dropping the feature also takes that file from 19,368 to 8,488 bytes.

- **A first visit to a page now says it is loading instead of leaving the previous page on screen.** The chrome switches the instant you click — title, URL, `body[data-page]`, the menu highlight — but the sweep deliberately leaves `#view` alone and LuCI's own spinner is painted by `View.__init__`, i.e. only once the view module has arrived. Measured on the router at 600 ms latency: at 150 ms and 400 ms `#view` still held the System page while everything else already said Processes; the "Loading view…" spinner appeared at 900 ms and the content at 1800 ms. A full page load shows the browser's own progress for that whole window; the SPA showed nothing. A cold route now gets the placeholder immediately — the same markup and the same luci-base msgid the view itself uses, so there is no visual jump when it is replaced and the string arrives already translated in the languages this theme ships no catalogue for. Warm routes are untouched: there the spinner is already synchronous and there is no gap to fill.

- **The chrome fence can no longer be walked past by an app selector that happens to name nothing the theme styles.** `judgeSheet()` asked two questions where the fence asks one: first "does this name anything of ours?", and it skipped the part when the answer was no. But what pins a rule inside an app's own markup is a name the theme does **not** know, so "names nothing of ours" was read as "pinned" when it usually means the opposite. Measured on the router, verdict CLEAN and **95 of 338 chrome elements flattened**, by two selectors an app could write by accident: `*:not(#zzz) { padding: 0 !important }` — the `#` sits inside a negation — and `[class] { padding: 0 !important }`, which carries no class or id name at all. `fenceRules()` already keyed on the pin alone and would have neutralised both; it never got the chance, because the judge called the sheet clean and nothing was ever re-hosted. The two now ask the identical question, which the comment above `pinnedToApp()` has claimed "by construction" all along.

- **A selector list is split on its top-level commas, so `:not(a, b)` no longer blinds both the judge and the fence.** `String.split(',')` cut `.cbi-button-save:not(.custom-save-button, .x)` in half; the first half kept a visible app name (the argument-stripping regex needs a closing paren to fire) and therefore read as pinned to the app, so the rule was neither judged nor fenced — `documentPoisoned()` reported the document clean and the SPA carried it onward. The same pass also strips nested pseudo-class arguments properly: `:not(:is(.app))` used to leave `.app` looking like a pin.

- **A `<style>` appended to `<body>` is fenced like any other.** The observer watched `<head>` alone, so an app that appends its sheet to the body after chrome init was seen by nothing — measured with `* { padding: 0 !important }`: 95 of 338 chrome elements flattened and the sheet never marked. `documentPoisoned()` still saw it, so navigation fell back to full loads; the page you were **on** stayed broken, which is the half that matters. Watching `<body>` costs nothing per poll tick — `childList` without `subtree` fires only for direct children, and the poll rewrites inside `#view`.

- **Appearance → Save as default no longer reports success for a write that was refused.** `rpc.declare()` raises on the ubus status code only when the declaration asks it to; without `reject: true` the code comes back as the resolved **value**. So a per-config ACL refusal resolved with `6` (permission denied) and every `.then()` ran: the button greyed itself and read "Saved as default" for a file that was never written, and the user could not retry because it was disabled. Measured with the theme's ACL narrowed and the two wildcard-granting packages on the dev box moved aside so the denial could actually be reached — without the flag: resolved, value 6; with it: rejected. The four declarations (`uci set`/`commit`, `file remove`/`exec`) now carry the flag, and the failure reaches the error line the popover already had: *"Could not save the default. Reload the page and try again."* with the raw ubus error in its tooltip. The login-background upload additionally checks the **command's** exit status, which `file exec` reports inside a successful call — unchecked, a failed `chmod` still committed `wallpaper=file` router-wide for an image uhttpd answers 403 for.

- **The sidebar's width tokens are read back for real, so the layout gives way at the width the current Density actually needs.** A custom property is untyped: its computed value stays a token stream, so `parseFloat('calc(224px * 1)')` is `NaN` and `shellGeometry()` silently fell back to the hardcoded `224/68/28` — the literals the function exists to stop restating. It read correctly until the Density axis wrapped three of the four tokens in `calc(… * var(--fs-density-box))`; `--fs-content-min`, still a bare `500px`, kept working, which is why the failure was one-sided and invisible. The tokens are now resolved by assigning them to a real length on an offscreen probe, and the memo is keyed on the density so a change re-measures. Measured on the router: the sidebar now yields to the bar at ~727 px on Compact, 780 px on Normal and ~814 px on Large, where all three used to fire at 780. The threshold also reads `documentElement.clientWidth` instead of `window.innerWidth`, which counted a classic scrollbar as 15–17 px of room the content never had.

- **A dropdown no longer shows a stale value or a stale option list when a CBI dependency rewrites the native `<select>` underneath it.** `ui.Select.setValue()` writes through the IDL (`options[i].selected`), which produces **no** MutationRecord at all, and a rebuilt option list arrives as `<option>` nodes that the observer's gate did not recognise — so `resync()` never ran. Reproduced: `s.value = 'DROP'` left the widget on REJECT while Save read DROP, and after `replaceChildren()` the widget still offered the old options, so picking one wrote a value the new list does not contain (i.e. empty). The gate now recognises an option-list rebuild, and a cheap value-compare runs on every content batch alongside the table fitter.

- **Clicking a field's caption reaches the dropdown again, and dropdowns inside table sections have an accessible name.** `form.js` wires the caption to `#widget.cbid….click()/focus()` — the native `<select>` this theme sets `display: none` on — so the click did nothing (measured: focus stayed on `<body>`), while stock focuses the control. In a table section there is no `.cbi-value-title` at all, so the widget was left nameless with the select it replaces marked `aria-hidden`; it now takes the column heading from the cell's `data-title`.

- **Notification banners no longer pile up across SPA navigations.** `ui.addNotification()` inserts into `#maincontent`, one level above the `.fs-content` the router sweeps, so "Upload request failed" and every third-party banner outlived each navigation and stacked for the rest of the session — only a full reload cleared them. The server's own notices, which legitimately outlive a page, are untouched.

- **The command palette stopped matching every page on any substring of "admin".** The path haystack included the root segment, which is `admin` on all ~200 nodes, so `min`, `ad` or `dmi` scored a hit everywhere and the result list was filled to its cap sorted only by depth. Now every hit is one the title or the trail really contains.

- **The Appearance popover no longer has two rows labelled "Density".** The tint-strength slider shared the string with the UI-density segment, including as the control's `aria-label`, so a screen reader announced "Density, radio group" and "Density, slider" with nothing to tell them apart — and both are on screen together as soon as a Tint hue is set. It is "Tint strength" now.

- **`build-css.sh` no longer refuses a stylesheet whose CSS contains a brace inside a STRING.** The comment stripper and the whitespace squeeze are both string-aware — the balance guard bolted on after them was not, so it counted braces inside quotes as blocks and killed the build with `unbalanced braces`, naming a file that is perfectly well-formed. Measured, three legitimate shapes hit it: `content: ";}"`, `content: "{"`, and a `url("data:…")` carrying `;}` — and an SVG data-URI with an inline `<style>` carries braces by construction. It fails closed, so nothing was ever mis-built; the cost is an afternoon spent hunting an imbalance that is not there. The counter now walks quotes and escapes exactly as the stripper does; a genuine imbalance is still caught, and the real tree builds byte-identical output.

- **Two Appearance strings ("New version available", "Update now") now carry the theme's `footstrap` message context like every other label in that popover.** A msgid is a global name shared with every `luci-app` on the router — `load_catalog()` merges every `*.<lang>.lmo` in one directory and the first archive holding the hash wins, so readdir order decides who owns a string. That is how the layout toggle once rendered "Максимум" for `Top`. These two were the only popover labels left keyed on a bare msgid, i.e. on whatever a stranger's catalogue happens to mean by "Update now". Their Russian translations carry over unchanged.

- **The chrome fence actually holds against an app stylesheet that arrives at runtime — it had been defeated by one line.** `rehostIntoThemeLayer()` takes an invasive `<link>` out of the cascade with `el.disabled = true` and re-imports it into `@layer theme` in fenced form. That assignment forwards to the element's own flag; what decides whether the CSS paints is `el.sheet.disabled` — and a `<link>` that is still LOADING has no `.sheet` at all. Every runtime injection is in exactly that state when `<head>`'s observer hands it over, which is the case this module exists for: `luci-app-banip` and `luci-app-adblock` append their `<link>` at module eval. So the sheet came up **enabled** when the bytes landed and the app's original, unfenced CSS went on painting beside the fenced copy. Measured on the router with `* { padding: 0 !important }` behind a runtime `<link>`: `el.disabled` read back `true`, `el.sheet.disabled` was `false`, and **95 of the 338 chrome elements were flattened** — the sidebar's own padding went `0px 88px` → `0px` — while the fenced shim sat there matching nothing. Now 0 on all three dev containers, with the app's CSS still reaching the content area exactly as before (the documented Zone 2 trade is unchanged: a content `input` still goes `8px 12px` → `0px`). The "openclash: 47 damaged → 0" measurement in the docs was never wrong, but it only ever covered the other half of the problem — that sheet is server-rendered, so it has already loaded by the time the immediate pass sees it.

- **A third-party app that ships a plain CSS file no longer disables the SPA on its page.** `documentPoisoned()` sends every navigation through a full page load once any sheet outside `#view` is judged invasive, and that verdict is deliberately sticky. But `judgeSheet()` calls an unreadable sheet invasive by default — and a `<link>` is unreadable until its bytes land, which is always true at the moment `<head>`'s observer first sees it. Remembering that verdict turned a benign stylesheet into a permanently spent document: `luci-app-mwan3` ships **one rule**, `#mwan3-service-status > .alert-message { … }`, pinned to the app's own id and judged clean by this module's own logic — and its `<link>` on the Overview meant every navigation from the router's landing page was a full load. Proven by serving the same bytes twice: as a `<style>` the document stayed clean, as a `<link>` it went poisoned; nothing about the CSS decided it, only how it arrived. The verdict is now cached only when the sheet could actually be read. Still conservative while unreadable, and a genuinely hostile `<link>` still poisons the document — both re-checked on the router.

- **DHCP lease tables keep the IPv4 and the MAC on one line again on 24.10, where the whole rule set had been dead.** `pages/50-leases.css` keys those tables by class, and on 24.10 `40_dhcp.js` tags the IPv4 one `class="table lases"` — upstream's typo, fixed to `leases` in 25.12. Measured on the 24.10 container with the theme active: all five cells computed `white-space: normal`, so an address or a MAC split across two lines at whatever character reached the edge. That is issue #7's exact symptom, still shipping on one of the two supported releases, with nothing anywhere reporting it. The nowrap now matches both spellings.

- **A router that serves DHCP through odhcpd no longer gets its MAC column wrapped.** The same file named its wrappable columns with `:nth-child()`, counting from the left — but on 25.12+ the LEFTMOST column is optional: `40_dhcp.js` opens both lease tables with `L.hasSystemFeature('odhcpd','dhcpv4') ? E('th', …, _('Interface')) : E([])`. Reproduced by inserting that column into the live table: the MAC cell went straight from `nowrap` to `normal`, i.e. issue #7 comes back on exactly the routers that run odhcpd and stays invisible on the ones that do not. The trailing columns are identical either way, so the rules count from the END now, and `:nth-last-child()` cannot shift. The two releases' column maps are both written out above the rule; the v6 table, which carries the same class on both, is split on column count.

- **The "Disk space:" caption on the software page is styled on 24.10 too.** It was keyed on `#disk-space-label`, an id 25.12+ added — 24.10's package-manager emits a bare `<label>`, so the caption kept base's 250px-wide label instead of the meter line this file draws. The same trap is called out in a comment at the top of that very file and again in `theme/90-responsive.css`; the rule the comments are about still had it. It now keys on what the caption sits beside (`label:has(+ .cbi-progressbar)`, the discriminator `90-responsive.css` already used), which needs no id on either release.

- **`deadsel.py` — a new audit tool for the bug class all three of those belong to.** A selector that names foreign markup and quietly stops matching fails nothing: it stays in the sheet, passes stylelint, gets counted by `css-metrics`, and styles no element on somebody else's router. The tool loads fifteen pages on a live box and counts matches for every selector in the theme's sheet. The single-host count is a lead list, not a delete list — around 720 of ~1260 selectors match nothing there, and nearly all of that is the coverage contract working as intended. The signal is `--vs`: run two containers with layout and mode pinned, and a selector alive on one release and dead on the other is markup the theme thinks it knows, with one of the two readings wrong. Both lease bugs and the disk-space one came out of a single such run.

- **`cssdiff.py` can see SVG paint, and now states the one question it must not be asked.** Its property list had no `stroke`, so the flag that keeps the realtime graphs' gridlines off `stroke:black` on a dark panel was invisible to it: stripping that `!important` reported "0 property diffs" on both realtime pages, where the honest reading is 7 lines turning black. Worse, the tool cannot judge a flag that fights **unlayered app CSS** at all, and fails silently at it — the `<link>` swap mutates `<head>`, `fs-sheets.js` observes `<head>`, and the app's own `<style>` gets re-hosted into `@layer theme` before the second snapshot, so the cascade under test is not the one that ships. Measured on the package manager, whose view injects an unlayered `.controls{display:flex}`: dropping the two flags that beat it reported 0 diffs, while dropping the same declaration's importance through the CSSOM on an untouched page moves `.controls` from `block` to `flex`. Both are documented in the file; for that class of question, edit the source and deploy.

### Performance

- **The shipped stylesheet is 14.6 KB smaller: the private token names are mangled at package time.** `--fs-*` identifiers were **16.1% of the whole sheet** — 21,640 bytes over 1,770 occurrences of 123 distinct names — and they mean nothing to a browser. This is the trade terser already makes for the JS, where top-level identifiers are mangled because a LuCI resource file is function-scoped. Only the PRIVATE tier moves: the outbound `--*-color-*` export tier is a different prefix and is untouched, and no consumer of `--fs-*` exists outside the theme (checked on the router: no installed `luci-app`, and zero references in the updater's own `fs-update.js`). The reserved set is **derived** from the theme's JS and templates rather than listed — 15 of 123 names cross that seam — so a new one cannot be forgotten. Verified with `cssdiff` on both releases: **0 property differences over 6,774 elements across seven pages**, and every seam-crossing axis re-exercised against the mangled sheet (rounding paints 2px→16px, tint switches the page to `oklch(… 120)` and back, the Density thresholds still fire at 727/780/814 px). Mangling runs in `Build/Prepare` only, so `dev-sync.sh`, `galdiff`, the a11y gate and `docs/gallery.html` keep readable names.

- **Shell comments no longer ship either: 4.7 KB of 6.4.** `root/etc/uci-defaults/30_luci-theme-footstrap` is 71% comment lines and `root/lib/upgrade/keep.d/…` is 95% (six lines of reasoning above a single path). Whole-line `#` only, never the shebang and never a trailing comment after code; the script refuses outright if a heredoc ever appears under `root/`, because a `#` line inside one is data. The stripped registration script was run for real on a container: exit 0, one theme entry, active theme untouched.

- **The theme's fonts are 12 KB smaller, and a Latin UI now fetches 34 KB instead of 46 KB.** Nine woff2 faces re-subset to the OpenType features this UI actually uses. Verified pixel by pixel, not by width — a ligature substitution in a monospace face is width-preserving, so a width check reports "identical" while the glyphs differ. The UI face renders byte-identically on plain Latin, on `fi`/`fl` ligature words, on fractions and on Cyrillic; the only rendering change anywhere is the mono ligatures above. `tools/subset-fonts.py` reproduces the files and records what must never be dropped — the GPOS features in particular: an earlier attempt dropped `kern` along with the rest and silently re-spaced every menu label and every Cyrillic string.

- **Template comments no longer ship to the router: 16 KB of 39.** The `.ut` files are 58% comments, and this project already strips them from the JS (jsmin/terser) and the CSS (`build-css.sh`) on the same argument — a comment costs the reader, not the user, and git keeps every word. Templates were simply never included in that trade. `strip-templates.sh` runs from `Build/Prepare` over the build tree only, so the source keeps its comments and so does `dev-sync.sh`: a router you are debugging on is not the place to save bytes. Only `{# … #}` goes — the ucode-code `/* … */` stays, because stripping it needs a lexer that knows ucode strings, and 17 of the `/*` in this tree sit outside any code block. Whitespace control is emulated rather than ignored (`-#}` still swallows the newline before `<!DOCTYPE html>`), every stripped template is compile-checked with `ucode -T -c`, and the rendered pages were compared byte for byte.

## [0.11.1] — 2026-07-25

### Added

- **A third dev container running ImmortalWrt 25.12, because a fork's LuCI is not upstream's.** Both port-tile bugs below came from view JS this project cannot read in `openwrt/luci`, and neither OpenWrt container can render them — issue #15 took two releases and two rounds of console dumps from the reporter for exactly that reason. No docker image is published for the fork, so the rootfs tarball is unpacked onto `scratch` by a build stage the two OpenWrt services never reach; everything after the base (app list, third-party packages, fixtures) stays one shared copy. The dev boxes also grew three fake switch ports (veth `eth1`–`eth3`), since x86 has exactly one and a single tile exercises none of what that card is — not its grid tracks, its wrap, nor its linked/unlinked variants.

### Fixed

- **Overview port tiles on ImmortalWrt no longer collapse to a sliver with their text spilling out.** 0.10.2 released the fork's inline `width:100px` so the tile could fill its 200px track — but the same fork also writes `align-items:center;justify-items:center` on the grid that holds the tiles, which makes a `width: auto` item size itself `fit-content` instead of stretching. The card is `container-type: inline-size`, i.e. size-contained, so its max-content contribution is **zero**: the tile drew nothing but its own padding (~17px) while the port name, speed and traffic rows overflowed to the right of it — worse than the half-width tile the release set out to fix. The tile now states `justify-self`/`align-self` itself, which needs no `!important` (the fork's declarations are `*-items` on the parent, and those only apply when the item says `auto`) and is a no-op on stock, where both are already `stretch`.

- **A long IPv6 address in the Overview's upstream box now wraps instead of printing outside the box.** `.ifacebox` is `white-space: nowrap` — right for the port tiles, whose bodies are one-word labels, wrong for the upstream plate, whose lines are addresses. An uncompressed IPv6 (`Address: 2001:db8:1a2b:3c4d:5e6f:7a8b:9c0d:1e2f/64`) is ~380px of text with no space to break at, and the plate is a flex item that shrinks: measured at a 390px viewport, the box ended at x=348 and the address ran to x=393 — 45px of text over the card behind it. `white-space: normal` alone is the half-fix that does nothing here (an address has nothing to wrap AT); `overflow-wrap: anywhere` is what allows the break, and `anywhere` rather than `break-word` because only it lowers the box's min-content size, so flexbox shrinks the item to the line instead of handing it a width its content overflows. The Interfaces page had this fixed for its own copy of the plate years ago; the status one never did. `docs/gallery.html` now renders both upstream boxes with a full-length address, so the case has a home that needs no router.

- **The release mirror carries `install.sh` and its signature too.** Found by cutting `github.com` off a dev router and running the documented mirror one-liner: the mirror had the manifest and both packages, but not the installer — so a user in exactly the situation the mirror exists for had a verified way to install and no way to obtain the thing that installs. The signature rides along, so the script can be checked before it runs as root.

### Security

- **Two high-severity advisories in the dev toolchain are closed (`postcss`, `brace-expansion`).** Nothing shipped was affected — `luci.mk` copies only `htdocs/` and `ucode/`, and the npm tree exists for the CI gates — but a lint toolchain that parses this repo's own CSS should not be the thing carrying a path-traversal advisory. `npm audit fix` moved postcss to 8.5.23 and brace-expansion to 5.0.8; both are transitive, so `package.json` is untouched and only the lockfile changed.

## [0.11.0] — 2026-07-25

### Added

- **The installer now says what to do when github.com is unreachable, instead of failing with a shrug.** The resolve-failure message prints a ready-to-paste `GITHUB_PROXY=…` line and three alternates, and the README carries a verify-then-run recipe with the release key typed out, so a user who fetches the installer through a proxy can check its signature before running it as root. Proxies were tested rather than collected: four of ten known public ones were alive and served byte-correct assets.

- **An optional `GITHUB_PROXY` for networks where GitHub is unreachable at all.** Empty by default — `GITHUB_PROXY=https://your-proxy/ sh install.sh` puts the prefix in front of github URLs only, tries it first and falls back to the direct route, so a dead proxy cannot take the install with it. Safe to offer because every byte it can deliver is checked against the signed manifest; deliberately **not** a default, because a proxy can rewrite whatever no signature covers — and the one thing not covered is `install.sh` itself, which a one-liner pipes into `sh` as root. The self-updater reads it from UCI (`footstrap.settings.github_proxy`) and never from the environment: rpcd hands that process the caller's environment, so an env-sourced proxy would let anyone holding the update ACL redirect a root download.

- **A signed release manifest, so installing and updating no longer touch `api.github.com`.** Every release now publishes `manifest.txt` plus `manifest.txt.sig`, carrying the tag, and each package's name, size and sha256 — fetched from `releases/latest/download/`, which is the release CDN and not the REST API. The API allows **60 unauthenticated requests per hour per source IP**; behind CGNAT, a shared exit or a DNS-based unblocker that budget belongs to strangers, and the installer died with `Could not reach the GitHub release API` — a message that sent people installing `ca-bundle` three times over (issue #17). Measured while writing this: `api.github.com` answered `x-ratelimit-limit: 60` with 39 left on an ordinary home connection, while `releases/latest/download/…` answered a 302 with no `x-ratelimit-*` header at all. Verified end to end on both dev containers: `uclient-fetch` follows the two redirects and the bytes match the digest the API publishes.

- **A release mirror on GitHub Pages, carrying the manifest AND the packages.** A second host for routers that cannot reach `github.com` at all. Mirroring only the metadata would have been theatre — a release asset URL redirects *through* `github.com`, so a router that cannot reach it cannot fetch the package either. It needs no trust: the manifest is signed and carries every package's sha256, so mirrored bytes are held to exactly the same hash as bytes from GitHub. The installer falls back to it automatically and says so.

- **A router already stuck behind the rate limit has to be rescued once, by hand.** The self-updater installed on it is the old one, it asks `api.github.com`, and the request that would fetch its replacement is the one that fails — so the fix cannot arrive through the mechanism it fixes. Re-run the installer over SSH once (`wget -qO- https://github.com/VizzleTF/luci-theme-footstrap/releases/latest/download/install.sh | sh`); from then on nothing on that router touches the API again.

- **`install.sh` ships as a release asset, and the README points at it.** The documented one-liner fetched the installer from `raw.githubusercontent.com` — which GitHub's 2025-05-08 changelog names as one of the three things it rate-limits for unauthenticated callers, alongside HTTPS clone and the REST API. So the very user whose IP had run out of budget could fail to download the installer meant to rescue them. Release assets have no such budget. The raw URL still works and stays documented as the fallback.

### Changed

- **The overview grid is a theme module now, not a `luci-mod-status` include, so routers on OTHER themes stop loading it.** `05_footstrap_overview_layout.js` lived in LuCI's global include directory, where every `*.js` is loaded on the overview whatever theme is active — measured with a headless browser against the dev container running stock `bootstrap`: our file was requested right beside `10_system.js`, downloaded and evaluated, and only then silenced by its own `L.env.media` gate. A theme package reaching into another module's namespace is exactly what this theme refuses to do to third-party apps. It is `fs-overview.js`, wired by the chrome; re-measured after the move, a foreign theme does not request it at all. Found via a fork ([yanjinbin](https://github.com/yanjinbin/luci-theme-footstrap)), which spotted it independently.

- **The sha256 that gates an install is now one we signed, not one GitHub computed.** It used to come from `@.assets[*].digest`, which GitHub derives from whatever bytes were uploaded: anyone able to replace a release asset — a leaked write-scoped PAT, no CI run involved — had the digest recomputed for them, and the check then verified the attacker's package. That is why the ed25519 signature existed alongside it. The hash now lives inside the signed manifest, so one `usign` verification covers every package it lists, and the per-package `.sig` is no longer fetched on the manifest path. Those `.sig` assets are still published: a self-updater already in the field fetches them, and a router's installed updater cannot be fixed remotely.

- **The free-space preflight and the release notes are covered by the signature too.** The preflight sized a root install against `@.assets[*].size`, an unsigned number; the confirm dialog showed `@.body`, text nothing had ever checked. Both now come from the manifest — the notes as a `notes.md` asset whose sha256 the manifest carries.

- **Releases are published as a draft and flipped once every asset is uploaded.** `latest` moves to a release the moment it is published, and the release action created the release first and uploaded assets after — so a router polling in that window resolved `releases/latest/download/manifest.txt` against a release that had none. The same window existed for the `.apk` assets before the manifest; nothing had ever closed it. CI then proves the manifest resolves through the URL a router actually uses, and matches the one just built.

- **`jsonfilter` is no longer required to install the current release.** The manifest is line-oriented and parses with `awk`, which busybox has. It stays required only on the API fallback path — a pinned pre-manifest tag such as `sh -s v0.9.3`.

### Fixed

- **A downgrade offered by a replayed manifest is now refused.** A signed manifest stays valid for ever, so an old one served by a stale mirror or a cache would have reinstalled an older theme over a newer one, verifying perfectly the whole way — the signature is genuine and the hash matches, so nothing else in the chain says no. Equal versions still install, because that is the Update button's deliberate reinstall.

- **A manifest naming a different repository is refused.** One key signs both repos' manifests, so without that check a manifest lifted from the updater's release would verify perfectly as the theme's. A signature proves who wrote a file, never what the file is about.

## [0.10.2] — 2026-07-24

### Changed

- **The README now opens on the theme itself instead of on an upgrade warning, and every claim in it is shown before it is explained.** The page led with a red *IMPORTANT* callout about a one-time 0.9.3 step, then three paragraphs of prose, and the only proof was a 2.2 MB GIF; the `--allow-untrusted` explanation — six lines of threat model — sat in the middle of the install instructions where a first-time reader has no use for it. The order is now hero → what it looks like → what it does → the benchmark → install, with the signature rationale folded into a `<details>`. Reading order is the change; the words are largely the ones that were already there.

- **The README's screenshots are real, reproducible and no longer show a development container.** `tools/readme-shots.py` drives the dev router and shoots the three proof images (side menu, top bar, phone popup) plus the Appearance popover as an element shot, all in dark with the cats wallpaper. The dev box is a WSL container, so its overview advertised an i5-14600KF, 15.5 GiB of RAM, a 1 TB disk, a `C:\` mount and a 10 GbE port — none of which any router has. The script stops LuCI's poll (which would otherwise overwrite the values a second later, and which flips the indicator to "Paused" — restored, so the frame does not lie about the state) and substitutes what a real OpenWrt router reports: model, arch, kernel, 484 MiB of RAM, an 84 MiB overlay, four ports. The Appearance shot is the live popover rather than a drawing of one, so it cannot describe an axis set the theme no longer has — the hand-drawn version was already missing Density, uploaded wallpapers and the update controls. Light and dark copies are swapped by `<picture media>`, so it follows the reader's GitHub theme.

### Fixed

- **An option's description is no longer cut mid-word in an open dropdown, and the wider the screen the worse it used to be.** 0.10.1 taught the row to wrap, but the thing that overflowed was a child of it: `form.js`'s RichListValue writes its description block with an inline `min-width: 25vw`, which assumes the list grows to fit — true on a theme that leaves `ul.dropdown` unbounded, false here, where it is capped at `min(92vw, 420px)`. Being a viewport fraction, the floor scales with the monitor: measured on a live router at 2559 px, 25vw is 640 px inside a 406 px row, so the row's own `overflow: hidden` cut "…for routing with/withou" and swallowed the whole "Requires hardware NAT support" sentence. At 1280 px the same option fits, which is why it never reproduced on a laptop. Releasing the inline floor lets the text wrap inside the row it was given (Network → Firewall, "Hardware flow offloading"; issue #15).

- **An empty table's "nothing here" row no longer lights up under the pointer.** The row hover was already spared it, but a second rule painted the CELL — `base/95-luci.css` lit every `.cbi-section-table .tr:hover .td`, which no later layer undid. It showed wherever the placeholder carries no `.cbi-section-table-row` class, so the theme's guarded rule never matched: measured on Services → UPnP ("There are no active port maps."), and swept across UPnP, NAT rules, IP sets, static routes, DHCP and the Overview to confirm nothing else still lights. Real rows keep their hover — a cue that promises a row you can act on now appears only on rows you can (issue #15).

- **Port tiles on the Overview fill their track on forks that size them differently.** Stock `29_ports.js` writes `min-width:70px;max-width:100px` on each tile and the theme releases both, but ImmortalWrt 25.12 writes `width:100px` instead — a property nothing was overriding, so the grid handed each tile a 200 px track and the tile drew itself 100 px wide inside it. Reported with a console dump showing `max-width` already at `none` (ours won) next to `width: 100px` (theirs did), on a Redmi AX6000. Naming all three costs nothing on stock, where `width` is `auto` anyway.

## [0.10.1] — 2026-07-24

### Added

- **Appearance gains a Density control — Compact / Normal / Large — beside Theme and Palette.** It is a client preference like every other axis (localStorage, instant, no reload, pre-painted by `head.ut` so a reload never flashes the previous setting, and carried by Save as default to the whole router). What makes it about two dozen lines rather than a rewrite is that every size in the theme now reads a token: the axis multiplies the ladders and the UI follows. **Compact leans on the air, not on the text** — padding, margin and gap go to 65% while type moves only to 90% (a 12 px base, a 10 px eyebrow), because the room is in the padding and spending legibility to save a little more of it is the trade that turns a density control into an accessibility problem. **Large grows the type by 15% and leaves the spacing on the Normal rhythm** — inflating both just pushed content off the screen and made the setting read as "zoom", which is the browser's job. The two are therefore three multipliers, not one: text, pure air, and the boxes that must HOLD text or an icon (the sidebar column, the bar, the square icon buttons — cut those by the air figure and a sidebar with unchanged labels no longer fits them). Changing it re-runs the measured fitters, because Compact makes more fit and Large less, and the bar's stacking and the tables' carding are decisions taken by measurement, not by a breakpoint.

- **`npm run bang-ok` holds the `!important` allowlist to one contract across the two gates that state it.** The set of files allowed to carry a flag lives in `tools/audit.py` (`BANG_OK`) and again in `.stylelintrc.json`; the two run in different runtimes and cannot share an import, so nothing kept them together while CLAUDE.md promised "the same allowlist audit.py uses". Drift fails silently in both directions — audit.py flags a legitimate declaration as stray, or stylelint waves through one audit.py still rejects — so the gate derives each list from its own file and refuses when they disagree (proven against a tampered copy).

### Changed

- **The uppercase microlabel is one idiom again, named once in tokens instead of drifting across a dozen rules.** Table column headers, stacked-card labels, the Appearance group labels, the rail flyout titles, the login field titles and the search section note all draw the same thing — uppercase, tracked, bold, muted — and it had been spelled four ways: letter-spacing `.04`/`.05`/`.06em`, weight 600 vs 700, ink `--fs-dim` vs `--fs-faint`. `--fs-eyebrow-tracking`/`-weight`/`-color` state it once; the alert table's 600 was the odd one out and read lighter than every other header on the page. Size is deliberately left out (10 px chrome label vs 11 px table header are two real tiers), and two lookalikes stay out on purpose: `h6` is a heading, and `.fs-navlabel`'s wider `.1em` separates sections rather than captioning them.

- **Not one font size or padding in the theme is a bare number any more, and the near-duplicate sizes have been merged into a scale you can actually name.** The type scale and the 4 px space grid existed but most rules walked straight past them — 74 hardcoded `font-size` values against 21 tokenised, and 164 spacing declarations carrying px literals against 62. Two things changed. First, the type scale was cut from eight steps to **five** — 11 · 13 · 16 · 20 · 26, roughly 1.25 apart. It had been 10, 11, 12, 13, 14, 16, 20, 26, where four gaps were a single pixel: below the threshold at which anyone reads a size as *different*, so it built no hierarchy and only made related rules look unrelated. The 1 px neighbours were folded together (10→11, 12→13) and the 14 was split by what it was actually doing — chrome and menu items are body text (13), a section title is a title (16). That last move is the one you can see: a heading and the text under it were one pixel apart and are now three. Spacing grew half steps at 2/6/10/14 px instead, because a chip's inset and a nav row's padding land there and no rounding makes them 4/8/12 without changing the control. Second, the strays were snapped onto the ladder, none by more than 2 px: font 15→14, 18 and 21→20; spacing 3/5→4, 7/9→8, 11/13→12, 15→16, 18 and 22→20, 26→24, 30→28. `gap` went the same way — it is spacing, and 54 declarations of it had been left out of the grid entirely — as did the three weights, which had six spellings between them (`700` and `bold` are one weight; so are `400` and `normal`, and 400 has no face at all — it resolves onto the 600, which is why body text is semibold by design). What remains literal is six 1 px nudges, which are the device hairline (the same 1 px every `border` is written with), not a step on a spacing ladder, plus the values that are genuinely semantic rather than rhythmic: `gap: 0`, `opacity: 0/1`, `border-radius: 0` and `50%`, and the `0`/`auto`/`100%` insets. Two radii keep a number on purpose and say why in place (a 16 px checkbox cannot take the 8 px control radius; a chevron drawn out of borders is a glyph, not a surface), while the scrollbar thumb's magic `8px` became `--fs-radius-pill`, which is what it was always trying to be. Verified in two halves: the naming pass alone produced 0 computed-style differences across 5302 elements on the router and 521 in `docs/gallery.html`, so the merges are the only thing that moved anything — and those show up as exactly what was asked for, padding and the widths and heights that follow from it, with no colour, family or border surprises.

- **Memory and Storage on the overview no longer read as mostly empty space — the progressbar rows lost half their padding.** Each row is a label over a 10 px bar, i.e. already two lines tall, so the 8/10 px outer padding was doing a gap's job a second time and a row stood 51 px for 29 px of content; it is 4/6 px and 43 px now, which is about 80 px back on a Storage card with ten mounts. The bottom stays the larger of the two because the bar sits on that edge and equal padding reads as the bar hanging low in its row. Keyed off `:has(.cbi-progressbar)` as before, so a third-party section that draws the same row gets the same treatment.

- **The chrome's icon wrapper, its warning notice and its remembered lists are each written once instead of per call site.** The same 24×24 stroked `<svg>` wrapper was spelled out in four templates and twice in the JS, so `stroke-width` and both linecaps were six free-running copies of a value whose whole job is to make one icon *set* — it is now `partials/icon.ut` server-side and `widgets.svgIcon()` client-side, with each caller supplying only the shape. The three top-of-content notices were three copies of the same markup, including the `dispatcher.lookup` guard that keeps the action button from linking to a page the user's ACLs do not grant; that lives in `partials/notice.ut` now, and `notices.ut` decides only which notices exist. The search palette's recent paths and the menu's open sections both parsed a stored JSON array with the identical five lines, comment included, so `prefs.lsGetArr()` owns the parse and the corruption guard while each keeps the post-step that genuinely differs. Deliberately NOT merged: the Appearance popover and the search palette look like one dialog primitive but share about six lines — the trap (tab-wrap vs a single tabbable), the outside-click strategy (document capture vs the scrim itself) and the repositioning all differ, so one helper would need five knobs for two callers and would hide the focus logic that has already been got wrong once.

- **Rounding and Tint density are one axis shape instead of two copies of it.** Both are a slider that writes an inline custom property and no attribute, validates to a range, stores its choice explicitly and removes the property at the default; they differed only in how the number formats (px vs a 0..2 multiplier). `propAxis()` joins `enumAxis`/`hueAxis` as the third factory, and `tools/axes.mjs` learned to match it — without that the two keys vanish from the gate entirely, since a factory-built axis has no `lsGet('fs-…')` call site to find. Both instances are declared above the module-init call that reads them: a `propAxis` instance is a `const`, and leaving one further down put it in the TDZ at init, which throws and takes the chrome and the menu with it (measured — an empty sidebar is the only symptom, and every static gate stayed green).

- **An uploaded wallpaper is now re-encoded to at most 1920 px on its longest side, down from 2560.** The picked file never reaches the router as-is — the browser redraws it on a canvas and uploads that (quality stays 0.9), so the cap is what decides the bytes written to flash and re-sent on every page load: uhttpd serves `/luci-static` with no compression, and a 2560 px JPEG is roughly 1.8× the pixels of a 1080p one for a backdrop that sits behind a scrim on an admin UI. Nothing else about the flow changes — any `image/*` the browser can decode is still accepted, the 25 MB source guard still refuses a decode bomb before decoding, and the canvas re-encode still strips EXIF and any bytes appended past the image.

### Fixed

- **A button that is working no longer draws its spinner on top of its label (issue #15).** Network → Interfaces → Restart, while "Interface is reconnecting…", printed the spinning glyph over the first letters of the word. The theme reserves room for it by padding the button left, and that rule is `(0,2,0)` — exactly as specific as the row-action rule `.cbi-section-actions .cbi-button`, which is written after it and was therefore winning on source order alone: 12 px of padding where the glyph needs 28. The ladder gained the members that out-specify it, so the outcome no longer depends on which rule comes last in the file.

- **A dropdown option that carries a description now wraps instead of being cut off mid-word (issue #15).** The open list is capped at `min(92vw, 420px)`, and every row inherited the collapsed control's `white-space: nowrap` + `text-overflow: ellipsis` — right for the one-line preview of the current value, wrong for the menu: on Network → Firewall, "Hardware flow offloading — Requires hardware NAT support…" ran off the box with no ellipsis, because the cut fell inside a nested element. Open rows wrap now; the collapsed preview still ellipsizes. Raising the cap instead would let one verbose option set the width of every menu on the page.

- **An empty config table no longer lights up under the pointer as if it had a row to click (issue #15).** LuCI's "This section contains no values yet" row carries the same class as a real one, so the hover cue fired on it — reported on UPnP, but it was every empty GridSection: firewall's NAT rules, IP sets, static routes, and the empty tabs under DNS and DHCP. Data tables had been excluded from their own hover rule for this reason already; config tables now are too.

- **A bar too narrow for its buttons now moves the whole right-hand cluster onto its own row, still right-aligned, instead of dropping Log out alone under the hostname.** The indicators, Search, Appearance and Log out are four siblings, so flexbox wrapped them one at a time: measured at 380 px, three stayed beside the hostname and Log out sat by itself on a second row at the LEFT edge. The cluster now escalates by measurement like the menu does — first the pills collapse to icon squares (~200 px of prose on a bar showing both), and only if that still overflows does the brand take a full row and the cluster move down together, keeping the right edge. That escalation also moved out of the top-layout delta and into the bar itself: it was guarded on `data-layout="top"`, so a phone in the DEFAULT sidebar layout — the common case — got neither step.

- **The "Unsaved Changes" pill no longer spills out of the collapsed icon rail and over the page (issue #14).** LuCI writes an indicator's whole meaning as prose — "Unsaved Changes: 2" — and the rail is 68 px wide: measured on the router, the pill wanted 86 px, wrapped onto three lines and hung 34 px past the rail's edge across the content. It is now a 30 px square like the rail's poll glyph and shows the count alone, which is the only part that changes and the only part readable at that size; the full label stays in the DOM for a screen reader and in the tooltip for the pointer. An indicator whose label carries no number — a third-party app's "Backup pending" — falls back to a neutral dot, because clipping the prose was tried and rendered "up pen": a centred pill gives an ellipsis no start to anchor to.

- **The changed-option rows and the legend swatches in Configuration / Changes are round again, not squares inside rounded frames (issue #14).** A changed option is `<var><ins>uci set …</ins></var>` — the outer plate is rounded, the coloured fill is its child, and `overflow: hidden` never clipped it because the parent holds the child 3 px in (1 px border + 2 px padding), so it does not reach the corner it would be clipped at. Every `uci set` line therefore had a square green block sitting inside rounded corners, and the legend's "Option changed"/"Option removed" swatches were squares inside circles while the two "Section" swatches — which have no child — were already round. The child now takes the parent's radius minus that inset, so the two curves are concentric, and it follows the Rounding axis instead of pinning a number.

- **The Appearance popover scrolls instead of running off the bottom of a short screen — its Save as default / Reset / version / Update row was unreachable.** The popover carries eight axes plus the wallpaper sub-panel and the footer, and `placePopover()` can only MOVE it: with nowhere left to move, the clamp pins it to the top gap and everything past the viewport height is simply gone. Measured on the dev routers, it needs 918 px in the sidebar layout and 639 px in the top layout — so the foot was already unreachable on a 900 px desktop with Wallpaper=File, not merely on a phone. It is now capped to the viewport minus the same `EDGE_GAP` the placement keeps on both edges and scrolls inside itself (`dvh`, so a phone's collapsing URL bar does not hide the last row; `overscroll-behavior: contain`, so scrolling past its end does not drag the page underneath). The cap applies before `placePopover` reads `offsetHeight`, so the existing clamp then always lands the whole popover on screen.

### Security

- **`build-apk.sh` now verifies the OpenWrt SDK by ed25519 signature instead of by the checksum served beside it.** The SDK is the least verified input in this project and the only one that ends up INSIDE the package a maintainer may hand to someone, and this script checked it against `sha256sums` from the same host, the same directory, unsigned — the exact shape this project rejects for GitHub's asset digest: whoever can replace the tarball replaces the checksum next to it, and the check then verifies the attacker's SDK. Its own comment claimed parity with the release workflow, which had verified the signature since the SDK hardening; the two had silently drifted apart in strictness. It now runs the same contour as CI — `sha256sums.sig` checked with OpenWrt's branch key, fetched from a different host (github.com/openwrt/keyring) at the pinned commit — and the checksum is read only from the file it just authenticated. The branch key is read out of `.github/workflows/build.yml`'s matrix, its documented home, so hardening this path added no second copy of key material to drift.

## [0.10.0] — 2026-07-24

### Added

- **An admin can set a background image for the login page and every page — Appearance → Wallpaper gains a third mode, File, beside Off and Cats — the headline feature the popular themes are known for.** The picture is uploaded once and stored router-side, so a router-wide default (Save as default with Wallpaper=File) is shared by every device and shows before login — what `luci-theme-argon` is famous for, without a companion config app. The wallpaper choice writes straight to `/etc/config/footstrap` as it changes — like the image itself — so a fresh browser and the pre-login page match without a manual Save, and the router-identity Tint gains a Density control beside its hue. It adds NO package dependency: the upload rides `cgi-io`'s `cgi-upload` and the cache-bust token is written through `rpcd-mod-file`, both already hard dependencies of `luci-base` on 24.10 and 25.12. The browser re-encodes the picked file to a bounded JPEG on a canvas before upload (longest side ≤ 2560 px, quality 0.9) — which caps flash/wire bytes for an all-pages backdrop and, as a security property, strips EXIF and any bytes appended past the image so only decoded pixels reach the router. The image is a served FILE referenced by CSS `url()`, never inlined in the page (uhttpd sends no gzip); only its md5 token rides in uci → `window.__fsSD`. A mode-aware scrim (`--fs-photo-scrim`, derived from `--fs-bg` so it follows palette/dark/tint) is painted over the photo so on-canvas text stays legible on an arbitrary image, and it turns fully opaque under `prefers-reduced-transparency`. Stored at a fixed `/etc/footstrap/login-bg` so it survives a package upgrade (it is not a package file) and, via `lib/upgrade/keep.d`, a sysupgrade; the rpcd ACL grants write/remove on that one exact path, and the path is a server-side constant so nothing user-controlled ever reaches a filesystem path.

### Fixed

- **Third-party pages that pack several label/field pairs into one `.cbi-value` no longer overflow the card — the fields stack instead of running off the right edge.** `luci-app-3ginfo-lite`'s "SIM card menu" modal renders three `title`+`field` pairs inside a single `.cbi-value`, a widget designed for one; footstrap's flex row then laid them side by side until the inputs spilled past the modal (stock bootstrap keeps each on its own line — measured: the value box scrolled to 708 px inside a 532 px modal). A `:has(.cbi-value-field ~ .cbi-value-field)` rule gives each title and field its own full-width row in that abnormal case only; a normal single-field `.cbi-value` — every real form on the router — keeps its label-beside-field layout untouched (verified on System → System: title still `flex-basis: 180px`, on the field's row).

- **A router without the optional updater no longer logs a 404 for `fs-update.js` in the browser console.** `fs-appearance.js` loads the updater module at runtime to light up the Updates controls, and on a router that never installed `luci-app-footstrap-updater` that `L.require` was a guaranteed 404 — the module loader XHRs the file only to learn it is absent. The server already knows: `head.ut` now globs the file on disk and emits `window.__fsUpd`, and the popover requires the module only when it is really there. No updater → no request, no error; present → loads and 200s exactly as before. The `() => null` reject arm stays as belt-and-braces.

## [0.9.7] — 2026-07-23

### Removed

- **The self-update package moved out of this repository into its own — [VizzleTF/luci-app-footstrap-updater](https://github.com/VizzleTF/luci-app-footstrap-updater) — with independent tags, version and release stream.** This repo now builds and signs the theme alone (one asset per format, two signatures); the updater's build, rpcd ACL, i18n, jsmin and asset-count steps are gone from CI, and `install.sh` is the two-repo installer — theme from here, updater from its own latest release, both verified against the one release key. The transition builds (up to 0.9.6) re-shipped the updater from here so no fielded router was stranded — a self-updater looks for the updater asset in this repo's release and nowhere else, and a router's installed updater cannot be fixed remotely. The updater repo's first tag is **v1.0.0**, strictly above the transition build's 0.9.6: opkg refuses a downgrade by default (exits 0, installs nothing), so a lower tag would have stranded every 24.10 router while reporting success. From that first published release the updater resolves from its own repo, so it is the day every router crosses over — the theme release stops carrying an updater asset, and a fielded self-updater's now-empty updater leg is skipped non-fatally.

### Fixed

- **The Port status WAN/LAN indicator is back — the Internet port shows a red line and the LAN ports green, as on stock Bootstrap (issue #13).** LuCI's `29_ports.js` emits a thin zone-colour bar per port (child 3 of the `.ifacebox`, coloured inline by `firewall.getZoneColorStyle()` — the very call Bootstrap draws it with), and Footstrap's port-card reskin had hidden it with `display:none !important`, so a Footstrap user could not tell the WAN port from the LAN ports. It now shows, reordered to sit between the port name and the speed as the card's divider; the two grey `.ifacebox-head` borders base draws there are dropped so the colour line is the only separator. No new `!important` (the hiding flag was removed); the bar's hover tooltip still names the port's zone and networks.

- **A stray "Save" button no longer floats above the page title on every legacy Lua page (issue #12, seen on luci-app-openvpn).** luci-compat opens each CBI form with `<input type="submit" value="Save" class="hidden">` — the control that makes Enter submit the form, and one that must never be seen. The theme's `.hidden { display: none }` lost the cascade to its own button rule: an attribute selector counts as a class, so `input[type="submit"]` (0,1,1) out-specified a bare `.hidden` (0,1,0) inside the same layer and put the box back on the page, at full button size, above the view's own `<h2>`. Every luci-compat view carried it, not just OpenVPN. `.hidden` now states the invariant once at 0,2,0 (`.hidden.hidden`), which also retires the enumerated `.cbi-value.hidden`/`.cbi-section.hidden`/`tr.hidden` list that had only ever covered the elements someone had already been bitten by — an `!important` would have worked too and would have inverted the layer order for every future override.

- **The table filter row's placeholders no longer get sliced mid-letter, and its flag column no longer shows a single clipped digit.** LuCI's optional filter row (`luci.main.tablefilters`) writes `Filter ` + the column title into a field that sits in a table HEADER cell — the one place a field is sized by the data under it rather than by what it holds — so on a Russian firewall page "Фильтр Внутризональная пересылка" ran out of box with a letter cut through. The flag column was worse: form.js sizes it `width: 30px` inline for its one-character filter, and the theme's 11px of side padding ate 22 of those 30, leaving six pixels for "0/1". The filter field is now its own denser box (6px padding, 11px type) and ellipsizes: the long placeholders fit, "0/1" is legible, and what still does not fit ENDS instead of being sliced — the column title repeats it directly above. Upstream's inline 30px is left standing; it is the right size for a one-character field.

- **A section title with no collapse control (e.g. "System Properties" on System → System) no longer sits flush against the content below it.** The collapsible-section title (`.cbi-title`) already carried a 12px gap under it, but a bare `<h3>`/`<legend>` section title was reset to `margin: 0`, so the "System Properties" heading touched the tab strip directly beneath. Gave the bare title the same 12px, excluding the `.cbi-title` inner `h3` so the wrapper's own bottom margin is not doubled.

- **The realtime graph legend (Status → Realtime Graphs) no longer overlaps its own labels on a phone.** LuCI renders the UDP/TCP/Other legend as a six-cell-per-row table with an inline `table-layout:fixed`, splitting the row into six equal columns; at 375px each is ~52px and the `Average:`/`Peak:` labels overflowed onto the value beside them (measured). Stock luci-theme-bootstrap folds the six cells into label/value pairs on a narrow screen, so we do the same below 768px (each cell 50%, three stacked rows) — the labels fit on all four graphs (bandwidth, connections, wireless, load), on both 24.10 and 25.12. Keyed on the inline `table-layout` attribute, the one no-id `.table` LuCI marks that way, so System/Memory and DDNS-style status tables are untouched.

### Security

- **Pinned the dev-only transitive `fast-uri` to ≥ 3.1.4 (CVE-2026-16221, high).** Versions ≤ 3.1.3 do not treat a literal backslash as an authority delimiter, so `fast-uri` and Node's WHATWG `URL`/`fetch()` extract different hosts from the same string — a host-confusion desync that bypasses allowlist/SSRF filters. It reaches this repo only as `eslint → table → ajv → fast-uri` in `devDependencies`; nothing under `node_modules` ships to a router, so no fielded install was ever exposed. Resolved with a `package.json` `overrides` entry (`npm audit`: 0 vulnerabilities) rather than a fake direct dependency, since the theme imports no JS at all.

## [0.9.6] — 2026-07-22

### Fixed

- **Updating the theme on 24.10 (opkg) no longer flips the active theme back to stock bootstrap.**
  opkg runs the OLD package's `postrm` with arg `upgrade` during a version upgrade (verified on the
  router: `prerm upgrade` → `postrm upgrade` → the new `postinst configure`), and the theme's postrm
  ignored the arg — so every update ran its full REMOVAL path: it reverted `luci.main.mediaurlbase`
  from `/luci-static/footstrap` to `/luci-static/bootstrap`, deleted the `luci.themes` registration
  and wiped the `/usr/share/luci-theme-footstrap/.installed` marker. That also defeated the
  uci-defaults upgrade guard — with the marker gone the follow-up `postinst` treated the run as a
  *fresh* install, but postrm had already set mediaurlbase to bootstrap and no "fresh" branch
  re-activates a theme that is no longer the active one, so the router stuck on bootstrap and the user
  had to switch back by hand. apk (25.12+) was never affected: on an upgrade it runs the new package's
  `post-upgrade`, never the old `post-deinstall` — which is why only 24.10 saw it. Fixed by returning
  from postrm early on any `*upgrade*` arg, so it changes nothing on an upgrade and still cleans up
  fully on a real removal. Verified with a throwaway opkg package: `postrm upgrade` now skips, `postrm
  remove` still runs the body. Transition note: opkg runs the *old* version's postrm, so the upgrade
  INTO the first release carrying this guard still reverts once — 24.10 users switch back to Footstrap
  one last time, and every update after this one is clean.
- **"Save as default" no longer fails with "Access denied" on sessions without wildcard ubus access
  (24.10 admin logins).** The theme's rpcd ACL granted the `uci` *data* scope
  (`write.uci: [footstrap]`) but never the `ubus` *method* scope, so calling the `uci` object over
  `/ubus` fell back to stock `luci-base` — which grants `ubus.uci: [add, apply, confirm, delete,
  order, rename, set]` but **not `commit`** (LuCI's own UI saves through the set→apply→confirm
  rollback flow, never a raw commit). `saveAsDefault()` does `uci set` then `uci commit`: the set
  passed, the commit returned `-32002 Access denied`, and the popover showed "Could not save the
  default. Reload the page and try again." — permanently, since a reload cannot grant a missing ACL.
  It worked only where the session carried a literal `*` (a fresh root login on the dev boxes), which
  masked it for months. Reproduced on a user's 24.10.3 router: a modelled standard-admin session got
  `uci/commit … Access denied` while `uci/set` passed. Fixed by granting `write.ubus.uci:
  [set, commit]` in the theme's ACL; the `write.uci: [footstrap]` config scope still restricts every
  write to `/etc/config/footstrap`, so no other config becomes writable. Verified on 24.10 and 25.12:
  the modelled session now commits and the file is written.
- **The Search button no longer drifts to mid-bar in the top layout when the menu stacks onto a
  second row.** In `data-layout="top"` with `.fs-bar-stack`, the right-cluster rule gave
  `margin-left: auto` to *both* `.fs-themerow` buttons (Search, then Appearance); whenever
  `#indicators` was empty and collapsed (`display: none`) — e.g. right after an SPA navigation,
  before the poll pill returns — flexbox split the free space between the two autos and parked Search
  in the middle of the bar (measured: `margin-left: 103px`, button at 54% of a 540px bar). The base
  bar (`20-shell.css`) already guards this with `.fs-themerow ~ .fs-themerow { margin-left: 0 }`, but
  the stacked-top auto rule out-specifies it (0,4,0 > 0,2,0), so the guard had to be restated inside
  the `.fs-bar-stack` block. Verified on both 25.12 and 24.10: Search now takes the whole free margin
  and the cluster sits flush right.
- **Firefox no longer paints a second, whole-page scrollbar on the Overview page in the sidebar
  layout (#12).** The desktop sidebar pins `.fs-shell` to `100dvh` with `overflow: hidden` and scrolls
  the content inside `.fs-main` — Chrome keeps the document at viewport height, but Firefox propagated
  ~158px of an out-of-flow descendant's scrollable overflow past both overflow ancestors up to the
  document and drew a duplicate page scrollbar beside `.fs-main`'s own (measured in Firefox 151/152:
  `html.scrollHeight` 1058 vs 900 viewport on Overview, where the `.fs-ovl` grid makes the column
  ~2800px tall; a short page like System stayed 900, which is why only Overview showed it — and stock
  luci-theme-bootstrap, with no fixed-shell/inner-scroll model, never did). `overflow: hidden` on the
  shell or the root only hides the extra scrollbar while the document still scrolls the 158px, dragging
  the fixed sidebar off-screen; `contain: paint` on `.fs-main` makes it the containing block for that
  descendant and captures the overflow, so `html.scrollHeight` drops to 900 and the leak is gone at the
  source. LuCI modals are `position: fixed` on `<body>`, not inside `.fs-main`, so the new containing
  block does not re-base them. Verified in Firefox and Chrome on both 25.12 and 24.10.

### Security

- **Closed four CodeQL findings in the developer-portal build tooling (not the shipped theme).** The
  devkit's DOM→`E()` codegen (`docs/devkit.src.html`) escaped `'` for a JS string literal but not the
  backslash itself, so an attribute or text value ending in `\` could break out of the generated
  literal (`js/incomplete-sanitization`, three sites) — now escapes `\` before `'`. The gallery
  comment-stripper (`tools/devkit-build.mjs`) removed `<!-- … -->` in a single pass, which can re-form
  a `<!--` from an overlapping pair (`js/incomplete-multi-character-sanitization`) — now strips to a
  fixed point. Both files are build-time/preview only and never reach a router, but the fixes are
  correct in their own right and clear the code-scanning alerts.

## [0.9.5] — 2026-07-20

### Fixed

- **The Appearance popover shows the installed version again instead of "Footstrap (dev)", and the
  theme's own update check is no longer dead on every released build.** `isReal()` tested
  `FS_VERSION !== '0.0.0-dev'`, but CI runs terser over the theme's resources BEFORE the SDK build
  stamps the git version into that literal — so at minify time both sides of the comparison were the
  same string, terser constant-folded it, and the shipped file read
  `return/^\d+\.\d+/.test(FS_VERSION)&&!1` (verified on a live 0.9.4 router). The later `sed`
  rewrote the constant to `0.9.4` while `isReal()` stayed permanently `false`. Beyond the wrong
  label, `fs-update.js` gates the theme leg of its check on `ver.isReal()`, so releases only ever
  checked the *updater's* version — updates still arrived because one script installs both. The
  sentinel is now excluded by SHAPE (`!/-dev$/`): a regex test is not constant-folded, proven by the
  same minified output, which kept the existing `.test()` call. `-dev$` rather than a strict
  `^\d+\.\d+\.\d+$` because `dev-sync.sh` stamps `git describe` (`0.9.4-12-gabc1234`), which must
  keep counting as a real version. An SDK/buildbot build has no terser step, which is exactly why
  this worked locally and only ever broke in a release.

## [0.9.4] — 2026-07-20

### Added

- **Find a page by typing its name: a search palette on `Ctrl`/`Cmd`+`K`, on `/`, or from the
  magnifier in the chrome's right cluster, beside Appearance.** A loaded router carries around 200
  reachable pages across 11 sections, and the only way to open one was to know which section owns
  it — "Attended Sysupgrade"
  is under System, "Port Forwards" is a TAB of Network → Firewall and appears in no menu list until
  you are already there. Results are ranked title-prefix first, then title, then the ENGLISH path
  segment (so `firewall` finds Межсетевой экран on a Russian router) and finally the breadcrumb;
  every token must match, so `fire port` narrows to Port Forwards. Before a character is typed the
  palette lists the last 8 pages visited, which is the view a router admin sees most — three or
  four pages is where they live. It costs no request: the index is built, on first open only, from
  the same ACL-filtered `/admin/menu` tree the chrome already loaded, so it can only ever offer
  pages this session may open. Each result is a real `<a href>`, so opening one takes the SPA
  router's own path — or its full-load fallback for a page that has none — with no second copy of
  that decision. Not indexed through `ui.menu.getChildren()`: on an alias node that returns the
  alias TARGET's children, which is right for drawing a menu and wrong for indexing — every tab of
  every aliased page came back missing (measured: 78 nodes indexed, no Port Forwards on a router
  that plainly has one).
- **`prefers-contrast: more` is honoured: hairlines, secondary text and the focus ring all
  strengthen.** Same token mechanism as the reduced-transparency block: `--fs-border` pulls
  toward the text colour, the role hairlines (a 40/55% tint of their role) go to the full role
  colour, `--fs-dim`/`--fs-faint` (the 10–11px eyebrow labels — where AA erodes first) step up,
  and the focus ring trades its 12% tint for the accent at 60%. One `:root` block; every rule
  reads the tokens, so the whole page follows.
- **Printing works: light surfaces, no chrome, and — the real bug — more than one page.** The
  sidebar layout's shell is `height: 100dvh; overflow: hidden`, so printing a config page cut
  everything past the first viewport. `@media print` now unwinds the scroll frame, hides the
  navigation/actions/popover, restates the surface tokens to ink-friendly values (one block in
  the theme layer outranks every tokens-layer palette), and keeps cards unbroken across page
  breaks where possible.
- **Text selection, the input caret and native form controls follow the palette.**
  `::selection` paints accent-on-accent-ink instead of the UA's opaque blue; `caret-color` and
  `accent-color` are set once on `:root` — the theme's own checkboxes are `appearance: none`
  drawings and never see `accent-color`, but a third-party `luci-app-*`'s native
  checkbox/radio/progress now takes the palette, outbound theming in the spirit of the
  `--*-color-*` export tier.
- **Back/Forward now restores the scroll position in the sidebar layout.** The sidebar layout
  scrolls `#maincontent`, not the document, and a browser restores inner scrollable regions only
  across full loads — so an SPA Back always opened the page at the top (docs/22 §2; the top layout
  was already restored by the browser). The router now records the offset per history entry and
  replays it once the incoming view has grown that much height. Not via `history.state` writes on
  scroll: Safari rate-limits history writes (100 per 30 s), so the entry carries only a
  session-unique id and the offsets live in memory — which dies on a full load, exactly when the
  browser's own restoration takes over.
- **A keyboard-activated navigation now moves focus to the skip link.** The SPA router used to
  focus the invisible `#maincontent` wrapper for every navigation — WCAG-compliant, but a sighted
  keyboard user got no visible cue of where focus went (the Sutton five-prototype study's known
  weakness of the wrapper variant). A navigation activated from the keyboard (`ev.detail === 0`)
  now focuses `.fs-skip`, whose focus overlay is visible and whose Enter jumps straight to the
  content; pointer navigations and popstate keep the wrapper focus, so nothing flashes on mouse
  clicks. The live region still announces the page separately, with a different text.
- **`prefers-reduced-transparency` is honoured: every frosted surface goes opaque.** The bar's
  88% fill and the popovers' 96% glass switch to the solid panel colour and the backdrop blur is
  dropped — both an accommodation and a measured escape hatch on devices where the sticky bar's
  backdrop blur (resampled every scrolled frame, docs/18 §1) is too expensive for the GPU.

### Changed

- **The self-update package `luci-app-footstrap-updater` moved to its own repository — and this
  transition release ships it from here ONE last time, already knowing to look for itself in that
  new repo first.** It now lives at
  [VizzleTF/luci-app-footstrap-updater](https://github.com/VizzleTF/luci-app-footstrap-updater) with
  its own tags and release stream; the two are versioned independently (a theme-only release no longer
  republishes the updater, and vice versa). But every self-updater already on a router looks for the
  updater asset in THIS repo's release and nowhere else, and a router's installed updater cannot be
  fixed remotely — so a clean break would have stranded each of them on its current updater forever:
  the missing asset is skipped non-fatally, the theme keeps updating, and nothing ever reports that
  the updater stopped moving. So the copy installed here carries `resolve_updater()` — the updater
  repo FIRST, and it wins whenever it offers an asset, the theme's release only as a fallback while
  that repo has none — which makes the day it publishes the day every router crosses over, with no
  second decision anywhere. Both sources are verified against the same ed25519 key, so the fallback
  changes where the bytes come from and never whether they are checked. The updater repo's first tag
  must be **higher than this release's version**: opkg refuses a downgrade by default ("Not
  downgrading package …"), exits 0 and installs nothing, so a lower tag there would strand every 24.10
  router on the transition build while reporting success. The self-updater is repo-aware and skips the
  updater leg when it is already current; `install.sh` installs both packages, updater repo first,
  theme release as fallback; the `fs-update.js` runtime module still lands in the same
  `/www/luci-static/resources` and requires the theme's modules exactly as before. The updater's own
  new features (release notes + breaking-change warning + free-space preflight in the confirm dialog,
  a non-fatal updater refresh) are in that repo's changelog.
- **The inter-card gap and the top bar's edge shadow are named tokens (`--fs-card-gap`,
  `--fs-shadow-bar`).** The same 16px was hand-written in seven files — `45-misc.css` even
  carried a comment apologising for it — and the bar's shadow was the one bar/card shadow
  written inline (`color-mix` over the border, twice): both were unnamed levels, and an unnamed
  level drifts in silence (the role-tint ladder exists for exactly this reason).
- **The mode strip's empty/single-mode hiding is one rule per layout instead of a byte-identical
  hide pair in two files, and the poll glyph's mask recipe is `@mirror`-pinned.** The
  `.fs-modemenu:empty/.single { display: none }` pair existed identically in the sidebar and the
  top-layout files, unpinned — the exact drift shape `@mirror` exists for. Each layout's SHOW rule
  now opts in via `:not(:empty):not(.single)` and the bar's base rule keeps the strip hidden
  otherwise. The rail's and the compact top-bar's refresh glyph shared their mask declarations the
  same unpinned way; those two copies are now held byte-identical by `npm run mirror`.
- **The `.cbi-dropdown` widget lives in one place, and its six state-machine `!important` flags
  are gone.** `base/80-dropdown.css` was absorbed whole into `theme/65-dropdown.css`. The display
  state machine ([open]/[multiple]/[empty]/[optional]) is rewritten onto plain specificity —
  every shower out-specifies its hider, and the one state the old flags actually carried (a
  closed optional-empty dropdown: ui.js hands the `[display]` attribute to the placeholder row
  itself, which its hider out-specifies) has its own explicit rule. Three flags remain, moved as
  they are: the `ul` margins fight the inline `margin` ui.js writes on an open list, and only an
  author `!important` outranks an inline style. Verified with 0 computed-style diffs across the
  gallery's dropdown states and a live click-through (open/select/multiple/chips/optional-empty)
  on both releases. The theme is down from 31 `!important` to 28, and none in base aims at the
  theme through the importance layer-inversion any more except the documented eight.
- **The base-absorption backlog is closed: 25 declarations to 0, and focus/hover is now ONE
  ring.** Everything base still styled alone (the generic 210px field box and its per-widget
  escapes, checkbox/radio drawing, `.cbi-select`, the heading ramp, control typography) moved
  into the `theme` layer, verified over the 521-element gallery with one computed-only residue
  (`transition-property` on labels). The one deliberate redesign inside the move: base's second,
  unnamed focus style — an `0 0 8px` glow that rang every *clicked* button and every hovered
  widget — is gone, replaced by the theme's `--fs-focus-ring`/`--fs-focus-ring-invalid` tokens
  (inputs on `:focus`, buttons on `:focus-visible` only, the dynlist chip's × answering hover
  with the named `--fs-hover-lift` instead of a glow). An invalid field keeps its red ring
  through focus via an explicit `.cbi-input-invalid:focus`. A verbatim move was not possible:
  inside one layer the old ring met the theme's own rules at equal specificity, i.e. the cascade
  would have rested on file order.

### Fixed

- **A filtered package name is no longer torn in half on a phone.** The Software filter wraps
  each match in `<ins>`, so `luci-app-acl` is really `<ins>luc</ins>i-app-acl` — two elements.
  The card row laid its label and value out with `justify-content: space-between`, and flex
  treats every element as its own item, so the two halves of the name were pushed to opposite
  edges: measured at 390px with the filter on "luc", gaps of 110/85/77/69px straight through the
  middle of the word, plus 14px more from the row's `gap`. The free space now goes to the label
  alone (`margin-right: auto`), so the value packs flush right as one unbroken run however many
  elements it is made of. Mid-word gap: 0px on every row.
- **Package names stop breaking mid-word on the Software page.** `theme/30-tables.css` gives
  every data cell `overflow-wrap: anywhere`, which — unlike `break-word` — also drops the
  column's min-content width to a single character. Version and Size are `nowrap` and cannot
  shrink, so auto table layout took the entire shortfall out of column 1: measured with the
  filter on "app", the name column came out 81–101px, narrower than Size (88px), and 6 of the
  first 8 names rendered as `apparmor-` / `profiles`. It surfaces when a filter is applied
  because that is when long names reach the top of the list; the squeeze was always there. The
  name column is now `nowrap` in table mode, which also makes the overflow honest for
  `fs-select.js`'s measurement — where a row genuinely does not fit, the table cards and the
  name wraps freely again. Verified 560–1440px: no broken names, no overflow, card threshold
  unchanged.
- **Startup's action buttons no longer get cut off on a phone — the card's button row wraps.**
  LuCI groups a row's buttons in ONE inner `<div>`, so the card's own `flex-wrap` on the actions
  cell never fired — the div is a single flex item, and `.fs-main`'s `overflow-x: clip` cut the
  tail button (measured at 390px: the five-button div needs 350px in a 324px cell and "Stop"
  vanished). The config-table card had this exact fix already (the interfaces row, 320px);
  the data-table card now carries it too, `@mirror`-pinned so the two copies cannot drift.
- **Notifications below 768px now span the content column instead of hugging the left, 24px
  short.** `.fs-main > .alert-message` kept its desktop width (100% minus the 28px-a-side
  gutter) while the content's own gutter narrows to 16px in that tier — measured at 700px:
  alert insets 16/40 where the content sits 16/16. The narrow tier now uses `width: auto` with
  the side margins, matching the column exactly at any width.
- **The overview's two-column grid never applied on 24.10 — the section title lookup only knew
  25.12's markup.** 25.12 wraps a section heading in `.cbi-title > h3`; 24.10 emits a bare
  `<h3>` as the section's first child, so `sectionTitle()` returned `''` for every section and
  `.fs-ovl` was silently never built (measured on the 24.10 dev container). The lookup now
  accepts both shapes.
- **The toggle switch is a 44×30 click target — it shipped at 40×22, under the WCAG 2.5.8
  floor.** The real checkbox inside `.cbi-checkbox` is `opacity: 0` at 0×0, so the label IS the
  whole hit box of LuCI's most common control, and 22px sat under the same 24px minimum the
  row-action buttons were already bumped to 32px for. The floor is about the clickable area, not
  the drawing: an invisible `::before` overlay stretches the target while the pill keeps its
  40×22 look (a visually fattened 44×24 was tried and rejected).
- **Two spots still painted accent text on the accent's own translucent tint — the measured AA
  failure (4.21:1) the open dropdown was cured of.** The section-title notice pill and the
  base-select `option:checked` both wore `--fs-accent` on `--fs-accent-soft`; the tint drags the
  surface toward the text and eats its own contrast. Both now sit on opaque `--fs-panel2` — the
  pill's border carries the accent, the option takes the same inset rail as the open
  `.cbi-dropdown`'s selected row (now `@mirror`-pinned so the two shapes cannot drift).
- **Keyboard focus is visible on everything clickable that used to hide it.** Generic links had
  only the 2001-era `outline: thin dotted` (near-invisible on a dark panel) — now a 2px accent
  ring on `:focus-visible`. Tab links replaced their ring with `text-decoration: underline`,
  indistinguishable from the hover state — now an inset accent ring. The `.dropdown-menu` items
  (split Save & Apply) and the section-title show/hide pills showed nothing at all — both now
  light up like their hover.
- **The popover's Rounding/Tint slider thumb matches the form slider's: 16px, not 15.** Same
  accent circle, same 2px panel border, four hand-written copies, one off-by-1 nobody chose; the
  Firefox thumb of the generic slider had also silently drifted flat (no shadow) while the WebKit
  one carried `--fs-shadow`.
- **The cats-wallpaper dropdown frost obeys `prefers-reduced-transparency` now.** It was a literal
  `blur(6px)` — the one frosted surface outside the `--fs-blur` token, so the a11y block that
  nulls the token left it blurring for exactly the users who asked for opaque. It reads the token
  (one radius for every frosted surface, per 02-tokens.css).
- **The System/Kernel Log fills the page again instead of rendering as a 210px column.** The log
  is a `<textarea id="syslog">` in a bare div, not in a `.cbi-value-field` — stock bootstrap
  pairs its generic `input, textarea { width: 210px }` with `#syslog { width: 100% }` and wins
  on specificity, but this theme's generic field box lives in the `theme` LAYER and a layer
  beats specificity, so the same pair in `base` silently lost. The rule is absorbed into the
  `page` layer (above the generic's), with the mono face at the data tables' size, a 500px
  floor and a vertical-only resize grip.
  The data card's cells already carried `overflow-wrap: anywhere; white-space: normal`; the
  config card's copy had neither, and a value with no break point — a real-length IPv6 GUA is
  39 characters and colons are not break opportunities — ran 156px past a 360px viewport on the
  Interfaces page (measured). The two card contracts now state the same thing.
- **Adjacent cells in a carded row keep one height, so the separators meet.** The card rows were
  `align-items: flex-start`, and each cell paints its own hairline — the moment one cell of a
  pair wrapped (a two-line hostname beside a one-line MAC) the neighbour stayed short and its
  separator painted 52px higher, a broken line mid-card (measured). Stretch — the flex default —
  gives both cells the line's height; content still sits at the top.
- **A carded config-table row's buttons wrap instead of overflowing the section on a narrow
  phone.** LuCI groups a row's actions in ONE inner `<div>`, so the carded cell's own
  `flex-wrap` never fired — the div is a single flex item, and its four buttons (~330px) ran
  17px past the section edge at a 320px viewport (Interfaces page, measured). The inner div now
  wraps too.
- **The uci-change legend swatches follow the Rounding axis.** Their `border-radius: 4px` literal
  sat outside the radius scale while the sibling diff blocks were already on `--fs-radius-sm`.
- **The legacy `.cbi-select` shell renders as designed again: one ▾ plate, an invisible inner
  select.** The theme's own select rules (chevron image, 8/34px padding, 38px min-height) sat in
  a later layer than base's "inner select is transparent and fills the shell" rules, so a
  luci-compat `.cbi-select` rendered a fully-dressed select fighting inside its 32px gradient
  shell — a double chevron and an overflowing box. The whole widget now lives in one place in
  the theme layer, where the inner-select rule out-specifies the generic select theming; the
  bare `select.cbi-select` markup shape keeps the themed-select look via a `:not(select)` guard
  on the shell paint.
- **A readonly text field shows its faded border again.** The readonly border fade lost a
  same-specificity tie against the typed input rules — in base it silently resolved by file
  order the wrong way, so a readonly field (System's Local Time) wore the full-strength border
  as if editable. The rule moved to the theme layer with a deliberate specificity step
  (`[readonly][readonly]`), so the tie no longer exists in either direction.
- **Toggle/checkbox rows with no help sentence floated the control ~5px above its label.** A CBI
  value row aligns on the text baseline so a label lines up with a select/input/dropdown's first
  line, but a `.cbi-checkbox` toggle is an `inline-flex` box with no line box — its synthesised
  baseline is the box's bottom edge, so the row hung the toggle from the label's baseline and lifted
  it above (measured 5px, every toggle/checkbox row across the UI). Rows whose field is a bare
  checkbox/radio now centre instead — scoped to exclude any row carrying a `.cbi-value-description`,
  where centring would drop the label to the middle of control+help. Delta is 0 on both 24.10 and
  25.12.

### Performance

- **Released packages ship terser-minified JS: ~41 KB where jsmin shipped ~57 KB (−27%).** jsmin
  strips only comments and whitespace — identifiers are wire bytes, and uhttpd serves `/www`
  uncompressed. CI now pre-minifies with terser (`tools/minify-js.mjs`; mangling top-level names
  is safe because LuCI evaluates a resource file inside a function wrapper, and everything that
  crosses a module seam is an undeclared global terser never renames) and builds with
  `FOOTSTRAP_PREMIN=1`, which turns `LUCI_MINIFY_JS` off — jsmin over terser output would re-open
  the openwrt/luci#8299 regex trap on shapes terser legitimately emits. An SDK build without node
  keeps the jsmin path exactly as before, and `wrap-regex`/`jsmin-verify` keep guarding it. The
  tool verifies its own output (it parses, the `'require'` pragma prologue is intact, the
  `FS_VERSION` sed contract survives) and fails the build otherwise.
- **The SPA router no longer carries the overview's template helpers on every page.** The ~1.1 KB
  of `progressbar`/`renderBox`/`renderBadge` copies — needed only when Status→Overview is reached
  by SPA navigation — moved from `fs-router.js` into the overview include, whose module eval runs
  inside `index.load()`: still before any include renders, so the guarantee is unchanged.
- **The optional updater module loads at idle instead of during chrome init.** On a router
  without `luci-app-footstrap-updater` that `L.require('fs-update')` is a guaranteed 404, and it
  fired in the middle of chrome init, competing with the view's own module fetch and RPCs on
  every full load. The Appearance wiring is deferred to `requestIdleCallback` (capped at 2 s for
  pages that never go idle), so it lands a few ms after load on a quiet page and within ~2 s
  worst-case.

## [0.9.3] — 2026-07-17

### Added

- **The update check and one-click self-update moved into a separate, optional package,
  `luci-app-footstrap-updater`.** The theme no longer carries any update machinery: the updater
  package ships the `fs-update.js` module (the GitHub check + installer), the `footstrap-selfupdate.sh`
  backend, its `file.exec` rpcd ACL and the `release.pub` signing key. `install.sh` now installs both
  packages, and the one-click Update installs both too, so the updater never lags the theme it drives.
  A router without the updater is a fully working theme — the Appearance popover shows its version
  (from the theme's own `fs-version.js`, no network) and simply omits the Updates toggle, the "new
  version" badge and the Update button. The theme must NOT statically require the updater — a missing
  optional module would be a `DependencyError` that takes out the whole chrome — so `fs-appearance.js`
  loads it at runtime and lights the update controls up only when it resolves, and the router→updater
  seam is inverted (`fs-router.js` exports `onNavigate()`; the updater registers its poll-cancel there)
  so no theme module ever names the optional one.
- **`npm run changelog` holds the changelog contract, which had already drifted into the release
  that was about to ship.** `[Unreleased]` had grown a duplicate `### Changed` across several
  commits — each innocent on its own — and `Fixed` had drifted above `Removed`. Nothing failed:
  `release-notes.sh` prints a header the first time it meets each `###`, so the release page would
  simply have carried two "Changed" groups, and it is generated at tag time, when the tag is already
  pushed. The gate checks the section set, order and uniqueness, empty sections, dates, the compare
  links in both directions, and that the Russian mirror carries the same versions, dates, sections
  and bullet counts — a mirror that lags is worse than none, and nothing renders differently when it
  does. It also requires the `**bold lead**` on every bullet in `[Unreleased]` and in a freshly cut
  version, because a bullet without one is dropped from the release page in silence; 106 older
  bullets predate that convention and are exempt, since their notes are long since published. Proven
  by mutation: eleven botched edits fail, the legacy exemption and a fresh `[Unreleased]` pass. The
  prose the doc actually cares about — the effect, the measurement, what the rule protects — is
  deliberately not checked, because no scanner can judge it.
- **The dev routers now carry a wifi client that really associates, so Associated Stations has a
  row** (`docker/hwsim-up.sh`, three radios per box instead of two). That table is the one the
  measured card-stacking exists for, and it has been fixed twice from a screenshot because neither
  dev box could show it: a station comes from a real association through ubus/iwinfo and cannot be
  faked in a lease file the way the DHCP rows are. The client needs a radio of its own — a phy has
  one channel, the client must sit on the main AP's, and that is exactly the channel the neighbour
  must avoid. It is pinned to its own box by BSSID, derived on every run: both boxes beacon the
  same SSID and hwsim's medium is global, so unpinned clients both landed on the *same* box — two
  rows there, none on the other, and which box won changed between runs. The script also gives the
  station a lease and a v4/v6 neighbour entry, because LuCI resolves the Host column through
  hosthints and "?" is precisely the short cell that hides a column crush.
- **The dev routers now carry `luci-app-justclash`, the one fence adversary whose sheet a text
  file cannot reason about.** openclash and nikki ship real `.css`; justclash ships none — it
  builds every rule from its view JS at runtime, which is exactly the `textIsSheet()` shape
  (`fs-sheets.js`) where a `<style>`'s `textContent` is not its sheet, and it is also the app the
  `data-theme="dark"` publication (21 rules) and the `--*-color-*` export tier exist for. Pinned to
  `v0.73.0` in the `Dockerfile` beside the other two, and installed as a dev fixture only — no
  signature, nothing shipped. Its two halves install as **separate** commands on purpose: upstream
  supports 25.12+ only and the core drags in nftables/tproxy/jq-full, while `luci-app-justclash`
  depends on nothing but libc — so on 24.10 the core refuses and the LuCI pages this theme is here
  to render survive it (verified: core installed on 2512, refused on 2410, pages render under
  footstrap on both). Its tproxy core service is disabled in `99_footstrap-dev` alongside
  firewall/mwan3/watchcat — it rewrites nftables and policy routing, and its kmod cannot load on
  WSL's kernel anyway; the config and pages need no running core.

### Changed

- **A GitHub release now carries two packages per format instead of one, and the single-asset CI
  invariant became a two-package, name-anchored one.** Each package (theme, updater) must resolve to
  exactly one asset under its OWN name regex — which is why the updater is named `luci-app-…` and not
  `luci-theme-footstrap-updater`, since the latter would match the theme's own name-anchored pick and
  re-open issue #6. The one thing given up: self-updaters shipped before name-matching existed
  (≤ v0.8.5, before signing) picked the asset by a bare `\.EXT$ | head -1`, which now resolves to two
  and would take the updater first; such a router migrates by re-running `install.sh` once (it installs
  both by name). Every self-updater from the name-matching era onward is safe. The lint, jsmin,
  shell-syntax, ACL-JSON, i18n and mirror gates were all widened to cover the new package.
- **The theme's JS and CSS now read as one style, and two formatting gates hold them there.** The
  sources were sound but idiomatically split, each drift invisible to every existing gate: arrow
  functions were 62 parenthesised vs 21 bare (mixed twice within twenty lines of one file), string
  quotes 309 double vs 47 single in attribute selectors, leading zeros 97 bare vs 5, and one
  expression — `ev.target.closest && ev.target.closest('a[href]')` — was written both ways twenty
  lines apart in `fs-router.js`. The majority won each: `@stylistic/arrow-parens` and
  `@stylistic/string-quotes`/`number-leading-zero` (the stylistic rules ESLint and stylelint dropped
  from core) close them for good, and `eqeqeq` moved from `smart` to `always` — which also caught 5
  loose `typeof x == 'function'` against 9 strict, the one comparison `smart` waves through. The
  overview include's module state took the `_` prefix its 17 siblings all carry. Every CSS change is
  proven inert: `cascade.css` is byte-identical bar the quotes (116548→116551) and cssdiff reports 0
  property differences over ~7000 elements on both 24.10 and 25.12; every JS change is jsmin
  token-identical. What no rule can gate — attribute-quote presence (`input[type=file]`) and `0px`,
  both removed from stylelint 16 and never ported — was fixed by hand and is now on review alone.
- **The dev toolchain is on the current majors, and ESLint 10 found a dead store the bump paid
  for.** eslint 9→10, stylelint 16→17, globals 15→17 and the rest to latest; both majors need Node
  ≥20.19, so `pages.yml` moved off a bare `20` onto `22` to match `build.yml`. ESLint 10 puts
  `no-useless-assignment` in its recommended set, which flagged a genuinely unread `let rules = null`
  in `fs-sheets.js` (every path reassigns before the read) — a real dead store no earlier gate saw.

### Fixed

- **The 25.12 dev router's main AP had never been on air, and nothing said so.** `wifi config`
  writes `country=00` itself, and with no regulatory.db to resolve it 25.12's hostapd rejects the
  whole config (`Invalid country_code`, `Cannot enable IEEE 802.11d without setting the
  country_code`) and `hostapd.add_iface` fails for that phy — while 24.10's hostapd accepts the
  same line, so only one box was affected. Radios, SSIDs and scans still rendered (they come from
  uci and from the other container's beacons), and the only symptom was that nothing could ever
  associate — which reads as "hwsim does not do clients". The country line is now deleted.
  `hwsim-up.sh` also regenerates `/etc/config/wireless` unconditionally instead of guessing when
  the file is still good: every guess so far has been wrong — testing that `radio0` exists survived
  a module reload that handed the box a third radio, and the hwsim index inside each radio path
  changes on every reload, so even a config with the right *number* of radios can point at phys
  that no longer exist, which brings every SSID up as "unknown" and is an error nowhere.
- **A data table whose leftmost column has been shredded into a tower of half-words now cards,
  instead of staying a table nobody can read** (issue #7). Auto table layout hands width out by
  what each column *demands*, and `overflow-wrap: anywhere` gives the row's identity column no
  floor at all — so a wide neighbour (a hostname plus an IPv6, a modulation string) simply takes
  the width and the identity breaks mid-word rather than overflow. No overflow means nothing for
  the measured stacking to read, and the `room < 568` rule cannot see it either: measured on the
  router with one associated station, at a 900px viewport the Network column was 101px and 5
  lines, at 850px 80px and 7, at 800px 76px and 8 — and the table carded at *no* width. (Below
  767px the MAC column drops out and the column springs back to 167px, which is why this only
  ever bit between roughly 780 and 900.) `fs-fit.js` now measures the fact — text line boxes, via
  ranges over the text nodes, because the cell's height is a third icon — and `fs-select.js` cards
  a table whose first column passes 5 lines. Note the cards drop the `.hide-xs` columns (the stock
  phone contract), so the MAC moves out of view when this fires. Counting had to cluster line
  rects by their TOP: consecutive lines *overlap* (tops 15-16px apart, rects 17-18px tall), so an
  overlap test merged an 8-line tower into one line and the check would have silently never fired.
- **The Wireless "Associated Stations" table no longer crushes the Network column to fit the
  modulation string** (issue #7, reported against 0.9.1). 0.9.1 nowrapped Signal/Noise and RX/TX
  Rate to stop `overflow-wrap: anywhere` splitting "-54/-90 dBm" mid-character; nowrap made
  "229 Mbit/s, 20 MHz, HE-MCS 9, HE-NSS 2" a single unbreakable ~300px block, which took its share
  of the row from every other column — the network name was squeezed to a few characters — and
  raised the table's floor enough to card it on desktops that had room for the real table. Both
  columns wrap again: a wide cell that can break is the lesser evil, because the columns keep their
  share. The MAC keeps its nowrap (issue #5) — it is short, and stock LuCI keeps it on one line too.

## [0.9.2] — 2026-07-17

### Added

- **The templates' inline `<script>`s are now linted, closing the last gap where theme JS ran
  unchecked.** `eslint` walked `htdocs/` and jsmin (via `luci.mk`) minified that same tree, while a
  `.ut` is copied to the router verbatim — so both gates looked straight past the pre-paint in
  `partials/head.ut`, the most load-bearing script in the theme: it stamps `:root` before the first
  frame, and its failure mode is one wrong frame that nobody reports and no other test catches. An
  eslint processor (`tools/lib/ut-scripts.mjs`) extracts each non-interpolated `<script>` body,
  padded so a message's line and column point back at the `.ut` itself. A block the server
  interpolates is not JS until rendered and cannot be parsed, so it is exempt — and therefore must
  now be DATA ONLY (one statement, no control flow), which the processor enforces rather than
  trusting. Proven by mutation: a reintroduced `var`, a misspelled local, a misspelled browser
  global, a syntax error and logic smuggled into an interpolated block all fail the gate.

- **Both supported releases now run as dev routers in docker (`docker/compose.yml`), replacing the
  single physical box.** The theme targets 24.10 and 25.12+, and the differences that bite are
  runtime ones one router cannot show: apk vs opkg, and `/lib/apk/db/installed` vs
  `/usr/lib/opkg/status` as the cache-bust stamp LuCI's `pkgs_update_time` reads. Each container
  boots the release's own rootfs tarball — real procd, netifd, ubus, rpcd, uhttpd — so what is
  tested is the userland the package ships against. They carry no volumes: a rebuild is a factory
  reset, which is the point, since it exercises the install path on both package managers instead of
  drifting on a box that has been hand-patched for months. `curl` is deliberately absent from them,
  as on a stock router, so the self-updater's `uclient-fetch` fallback cannot quietly stop being
  tested.

- **The dev routers are furnished like a real one — ~25 apps, invented networks, fake clients and
  working wifi — instead of showing three menus and an empty page.** LuCI renders nothing from the
  theme's side: the sections, tabs, tables and badges this theme exists to style only appear when
  there is config behind them, so a bare `luci` leaves about four fifths of the widget surface
  invisible on the box where it is supposed to be checked. The containers now carry OpenWrt's own
  apps plus **openclash and nikki** — the packages `tools/chrome-fence.mjs` only reasons about from
  a text file are now real sheets in the real document — VLANs, a WireGuard tunnel, five firewall
  zones, port forwards, and fake DHCP leases so the data tables have rows to card. Wifi is real
  (`docker/hwsim-up.sh`): two virtual radios per box, hostapd, scans, Channel Analysis; 2.4 GHz
  only, because cfg80211 in the WSL kernel never loads regulatory.db and refuses to beacon on 5 GHz.

### Changed

- **The refresh glyph is the theme's own drawing — it was derived from Lucide, an obligation this
  theme never declared.** Found while auditing the bootstrap inheritance, and it is not bootstrap's:
  `--fs-icon-refresh` carried Lucide `refresh-cw`'s `M21 3v5h-5` byte-identical, plus its r=9 arc and
  `L21 8` terminus, on its grid and stroke width. Lucide is ISC, which also requires the notice be
  kept. Redrawn as two OPEN arcs with solid triangular heads — a different construction, not a nudge
  of the same one (Lucide caps a continuous stroke with an L-shaped hook). The heads are solid rather
  than chevrons because the glyph renders at 18px and chevrons dissolve there; measured, not assumed.

- **Statistics graphs come back the right colour in dark mode.** The dark-mode inversion rotated hue
  by 150° — a fudge inherited with the fork. 180° is the arithmetic, not a nudge of it: `invert()`
  maps every hue to h+180, so rotating 180 back restores the ORIGINAL hue while keeping the inverted
  lightness. Measured on collectd's own cpu-plugin series by reading the rendered pixel back: at 150°
  System (red, h=0) came back at h=301 and User (blue, h=240) at h=180 — 59° and 60° out, i.e. the
  blue plot was drawn cyan. At 180° all three primaries are exact. It is not exact for every colour
  and cannot be — CSS `hue-rotate` is a linear matrix approximation rather than a true HSL rotation,
  so amber still lands 13° out; the angle must not be tuned off 180 to chase it, which would trade an
  exact red/green/blue for a marginally better amber.

- **The checkbox tick, the radio dot and the help glyph are the theme's own drawings.** They were
  `data:` URIs copied verbatim from `luci-theme-bootstrap` — and a drawn path is authored expression
  in a way `padding: 8px` is not, which made them the sharpest single item in the whole inheritance.
  Redrawn as **strokes**, which is this theme's icon language (`--spinner-icon`, `--fs-icon-refresh`:
  `fill: none`, round caps, a 24 grid), where upstream's were solid filled paths. A mask keys on
  alpha, so a stroked path masks exactly as a filled one did; all four states verified rendered. No
  upstream artwork is left in the tree.

- **The spinner's geometry is derived instead of being three literals in two files.** `left: 6px` +
  `width: 20px` in `base/95-luci.css` and a bare `padding-left: 32px` in `theme/55-buttons.css`
  encoded one relationship — the button pads left to clear the glyph — with nothing to notice when
  the glyph is resized. `--fs-spin-size` is now the one statement and both sides read it; the
  vertical centring is `margin-top: calc(size / -2)` rather than the hand-halved
  `top: calc(50% - 10px)` (margin, not `translate` — `transform` is taken by the spin animation).

- **The theme has its own type and space scales, replacing the rhythm it inherited from the
  `luci-theme-bootstrap` fork.** `styles/base` sized everything off a 13/18 pair with 9px and 8.5px
  halves of it, a 30/24/18/16/14/13 heading ramp and a 25px list indent — Twitter's 2011 scale,
  which arrived with the fork rather than by anyone choosing it for Manrope. `02-tokens.css` now
  carries `--fs-type-*` (11/12/13/16/20/26), `--fs-leading` and a 4px `--fs-space-*` grid, and base
  reads them. Two things are genuinely better rather than merely different: the leading is
  **unitless** (1.5), so a 20px heading gets 30px of leading instead of the flat 18px a length
  pushed down onto it, and the one-line control height is **derived** (`--fs-control-h` = text box +
  inset + borders) instead of the bare 30px that was upstream's arithmetic over upstream's leading —
  so re-scaling the type no longer leaves every control the wrong height for its own text. Measured
  on the router across System and Firewall: 1498 property diffs, every one of them intended
  (line-height 18→19.5, control 30→32, field radius 3→10, field inset 4→8), nothing else moved.
  Values that are functional rather than expressive are deliberately unchanged — the 180px label
  column and the 210px field width are what fits LuCI's markup, not a step of anyone's rhythm.
  Byte-identical declarations against upstream's cascade fell from 998 to 843.

  **Never size a BOX `--fs-type * --fs-leading`.** That calc is 19.5px, and a half-pixel on a border
  is upstream's 8.5px bug wearing a `calc()` — it went in on the dropdown row and showed up as 524
  half-pixel `min-height`s before the measurement caught it. A fractional LINE box is fine and is
  what unitless leading gives on any odd size; a fractional box edge is not. Take the nearer
  `--fs-space` step, which is what a line of text at this scale rounds to anyway, or round
  explicitly the way `--fs-control-h` does.

- **The templates' browser JS is modern JS, like the rest of the theme.** The inline scripts in
  `partials/head.ut` and `sysauth.ut` were ES5 (`var`, `function(){}`) inherited from the
  `luci-theme-bootstrap` fork, while every module under `htdocs/` is `const`/`let` and arrows — the
  theme already requires `:has()`, `color-mix()` and `@layer`, i.e. browsers years past ES6, so the
  old shape bought nothing. `no-var` now holds them there. The login page's HTTPS-hop probe gets its
  two server values (`ports`, `resource`) through a `window.__fsHttps` data blob instead of
  interpolating them mid-statement, which is what lets the script itself be linted. Verified on the
  router: the pre-paint stamps every axis (rounding, tint, accent, palette, wallpaper, rail, layout,
  dark mode), the legacy `rvht`/`roman` palette migration still splits onto both axes, and the login
  autofocus and port probe still work against a live HTTPS listener.

- **Help text no longer strands a single word on its own last line.** LuCI writes its guidance as
  one or two sentences (`.cbi-value-description` sits in the field column, where it wraps most), and
  a lone trailing word reads as a rendering fault rather than prose. `text-wrap: pretty` reflows only
  the tail, unlike `balance`, which re-runs the whole block and is meant for headings; a browser
  without it wraps exactly as before, so there is nothing to guard. Measured over four pages: 12
  elements changed, no other property moved.

- **Every Appearance axis owns its router default, instead of a second copy restating it.**
  `_resolvedDefault()` spelled each validation out again — the 1–360 hue clamp twice, the 0–20
  rounding clamp once, and a bare `sd('palette') || 'footstrap'` where `current()` whitelists — and
  nothing observable fails when the two disagree: `matchesSavedDefault()` simply lies, and the Save
  button IS that answer (it reads "Saved as default" and greys, or never greys at all), with nothing
  else in the UI to contradict it. Each axis exposes its `def()` now and `_resolvedDefault()` calls
  it. In the same pass, palette and wallpaper stopped being one shape written twice — `current()`
  and `apply()` agreed line for line, and `palette`'s two halves had already drifted 100 lines apart
  in the file — and join tint/accent on a factory (`enumAxis`, beside `hueAxis`). Verified on the
  router against a real saved default (`layout=top`, `darkmode=dark`, `wallpaper=cats`): a clean
  browser resolves every axis to it, the Save button greys, and diverging on one axis un-greys it.
- **`npm run axes` gates the palette and wallpaper axes, which it had never seen.** It finds an
  axis's localStorage key by scanning for `lsGet('fs-…')` call sites, and an axis built by a factory
  has none — the key is an argument. It already special-cased `hueAxis()` for exactly this reason;
  `enumAxis()` would have walked into the same blind spot and dropped both keys out of the contract
  silently. It reads both factories now and holds each enum axis to head.ut's pre-paint in both
  directions (the ON value it stamps and the removal that turns it off, since OFF is a bare `:root`).
  Proven by mutation: renaming the factory, drifting palette's ON value and drifting wallpaper's
  attribute each fail the gate.
- **The zone test's "what is a CSS name" pattern is written once.** `fs-sheets.js` carried three
  copies of `/[.#][A-Za-z_][\w-]*/g` — the vocabulary `themeNames()`, `pinnedToApp()` and
  `judgeSheet()` all judge in — under a comment explaining that two copies of the *judgement* would
  drift into disagreeing. A vocabulary that disagrees with itself is the same bug one level down:
  widen it in the harvester alone and names enter the theme's set that the other two can never
  match, so a selector that does reach the chrome reads as pinned and is left unfenced.
- **Each Appearance caption is stated once, not once per reader.** Every axis wrote its label twice
  — the visible caption and the control's `aria-label` — 18 `_()` calls for 9 axes, which is exactly
  how what a sighted user reads and what a screen reader announces come apart. One `group()` helper
  hands the same string to both.
- **Animations follow the motion scale, like transitions already did.** `02-tokens.css` claims one
  scale of four durations; only the *transitions* had been converted, so `fs-fade` — one keyframe,
  one gesture — was ridden at `.14s`, `.16s` and `.3s`, and `.flash`/`.fade-out` at `.35s`/`.4s`.
  `.14` vs `.16` for two pop surfaces is the same drift as the refresh glyph's 19px/18px, and
  invisible to `css-dup` for the same reason: the declaration bodies differ, so it goes quiet. The
  four `ease` keywords went too — `ease` is the initial value of `animation-timing-function`, so
  writing it changes nothing, which `cssdiff` now confirms (0 diffs on that property). `fs-spin` is
  the one deliberate exception and says why in place.
- **Six specificity numbers in comments were wrong.** The rail chevron's justification for a
  66-character selector said `(0,5,3)` against `(0,4,3)`; measured with the same analyzer
  `css-metrics` uses, they are `(0,7,3)` and `(0,6,3)`. The login modal's said `(0,3,2)` where the
  real selector is `(1,3,1)` — the comment had dropped the ID entirely. Every conclusion still held;
  only the arithmetic lied, which is the worst kind of comment to leave standing, and this one had
  already misled a reader.
- **`header.ut` uses the UCI cursor the dispatcher already opened.** It imported `cursor` from
  `uci` and opened a second one on every page render, then re-read `luci.main` — a package
  `dispatcher.uc` pre-loads into `config.main` before calling the template — and left this file
  reaching for UCI a different way than `sysauth.ut` does. Verified on the router across all three
  paths: the saved default, the legacy `footstrap_layout` seed, and both absent.
- **The "is this the top layout?" test is asked in one place.** It was written three times —
  `prefs.isTopLayout()` (one caller), a raw `getAttribute` in `fs-chrome.js`, and `topBarMode()` in
  `menu-footstrap.js` — which is the shape the `data-narrow` lesson warns about; one of those copies
  had already drifted once.
- **The refresh glyph is one size.** De-duplicating the SVG into `--fs-icon-refresh` left its
  geometry free to drift, and it did: 19px in the rail, 18px in the top bar. `css-dup` cannot see
  that — the declaration bodies differ, so it goes quiet. Now `--fs-icon-refresh-sz`.
- **The export tier is parsed in one place.** `devkit-build.mjs` and `export-tier.mjs` each knew the
  tier's shape, and they had already disagreed about `--text-color-highest`; `tools/lib/tokens.mjs`
  is now the single parser both read.

### Removed

- **Ten dead exports, one dead option and two dead CLI flags.** `fit.run`, `fit.watch`,
  `router.navigate`, `prefs.stampDark`, `prefs.snapshotAxes`, two on `fs-sheets` and three on
  `fs-menutree` were on their modules' public API with no caller anywhere. `fit.touches`' `{removed}`
  branch was orphaned by the `wireTabFit` removal above. `css-dup`'s `--min` put the gate's own
  threshold on the command line — `--min 99` passes trivially — in a tool whose header rejects "a
  number nobody defends", and it worked only by accident (`indexOf` → `-1` → `argv[0]` → `NaN` →
  `|| 3`). The functions stay: two gates match `function stampDark(` by text.
- **`stylelint-config-standard`, a dev dependency nothing extends**, fetched by every `npm ci`.
- **`wireTabFit()` — a second MutationObserver and a second resize listener for work `fs-fit`
  already does.** A view renders its `.cbi-tabmenu` into `#view`, which `fs-fit`'s observer watches
  and re-fits **synchronously**, where this copy deferred through `fit.schedule()` — i.e. the
  duplicate was strictly the slower path into the same work. Verified on the router: the bar's
  auto-fitted state equals a forced re-fit at 1440/900/760/700/600/500/1200px.

### Fixed

- **On OpenWrt 24.10 the Name column of every rule table was missing — Firewall → Port forwards and
  NAT rules showed no rule names at all (issue #9).** The two supported releases render that column
  differently and the theme ships one stylesheet for both: 25.12's `form.js` builds the name as a
  real cell, while 24.10 builds none and expects the theme to generate the whole column from the
  row's `data-title` with `::before` — upstream ships a different `cascade.css` per branch, and this
  theme had absorbed 25.12's copy, whose rule is `content: none`. Each row type now asks the markup
  rather than the release (the header carries `data-title` on 24.10 only; a row carries it on both,
  so its discriminator is the real cell 25.12 adds), never the *value* of `data-title` — the
  header's is translated. Reproduced on the 24.10 container and verified unchanged on 25.12.

- **The name of a port-forward or NAT rule was drawn in synthetic bold monospace on 25.12,
  smearing the grid.** The cell carries `.cbi-value-field`, which puts it on the mono face, and
  base makes it bold — but no 700 mono face ships, so the browser synthesised one for the single
  string in the row that is a name rather than a value. A name is a label, so it takes the UI face
  on both releases, which also makes 24.10's generated column and 25.12's real cell read alike.

- **Pages with tabs scrolled hundreds of pixels past the footer into empty space — Network →
  Interfaces and DHCP and DNS were the reported ones (issue #10).** Measured on the router: the
  document scrolled 1841px against 1110px of content on 24.10 and 1925 vs 1439 on 25.12. A hidden
  tab pane is collapsed with `height: 0; overflow: hidden`, but an absolutely positioned descendant
  is only clipped by an ancestor that is in its containing-block chain — and a pane of ordinary
  markup contains no positioned ancestor, so those escaped to the document, kept the position they
  were laid out at deep inside the hidden pane, and inflated a scroll box the theme's own scroller
  cannot even reach. The theme supplied them itself: the toggle switch parks the real checkbox at
  `position: absolute`, so every hidden pane holding a flag leaked one. The collapsed pane is now a
  containing block, so its `overflow` clips what it lays out; nothing paints differently, since the
  pane is `visibility: hidden`.

- **`cssdiff.py`, the tool this project trusts to prove a CSS change is safe, could report changes
  nobody had made — and it did.** It hardcoded `router2512` and ignored `FOOTSTRAP_SSH`, so a pair
  of stylesheets scp'd to the 24.10 container was compared on the 25.12 one, where a stale
  `cascade-a/b.css` from an earlier session was still lying about: 1329 line-height differences
  belonging to no edit. With no stale pair to find it was worse than wrong — `page.evaluate` awaits
  the swap's promise and has no timeout, and a 404 `<link>` fires `error`, never `load`, so the run
  simply hung (measured past 150s). It now takes the host from `FOOTSTRAP_SSH` like every other tool
  here, uploads `--a`/`--b` given as local paths, refuses to start unless both sheets are on the
  router, prints the size and mtime of the two it compared, and rejects on a stylesheet that fails
  to load. A tool whose job is noticing regressions must not be the thing inventing them.

- **Clicking a second menu item while a page was still loading could leave the previous page's
  content under the new page's URL, permanently.** Measured on the router: leave the package manager
  for System after 150 ms and the paints into `#view` land System at 16010 ms, package-manager at
  16490 — the view you walked away from paints *last* and wins. URL, `<title>`, `data-page` and the
  menu highlight all said System while the Software list sat in the page, and only a reload cleared
  it. The router checked its navigation generation before constructing the view, but `LuCI.view`'s
  `__init__` writes to the DOM two `await`s later — and every `await` is a point at which a whole
  other navigation can run, so the check had expired by the time it mattered. The generation is now
  stamped on the view instance and re-checked inside `render()`, i.e. adjacent to the paint: a
  superseded render resolves to a promise that never settles, so the chain simply stops before
  `dom.content()`. This closed the *common* path, not an exotic one — the existing repair only ever
  covered a view's first visit, and after warm-up every navigation is a revisit. Verified by walking
  all 51 clickable menu nodes in both layouts against a real full load of the same URL (46 SPA-OK, 0
  mismatches, 4 intended fallbacks), with the heap flat at 35.1 MB across 20 consecutive races.

- **A deploy to a 24.10 router left the CSS cache-bust token untouched, so the browser kept serving
  the old stylesheet.** `dev-sync.sh` and the deploy skill both touched apk's
  `/lib/apk/db/installed` and nothing else; on opkg that file does not exist, `?v=` never moved, and
  the change looked like a CSS edit that did nothing. Both now touch whichever database the release
  has — the same fallback `luci-base`'s own `pkgs_update_time` makes.

- **The label column and its gap follow the writing direction instead of being pinned to the
  left.** LuCI ships four RTL languages (ar/fa/he/ur), so `.cbi-value-title`'s alignment towards its
  field and `.cbi-value-field`'s gap after the label are logical intents, now written as
  `text-align: end` / `margin-inline-start`. This changes nothing today — nothing in `openwrt/luci`
  sets `dir="rtl"` (zero hits repo-wide) and the theme does not stamp it either — so it is
  groundwork, not a fix a user can see: measured on the router at `direction: ltr`, all 22 labels'
  rendered text moved by 0.00px. Deliberately **not** swept across `.left`/`.right`/`.center` in
  `base/95-luci.css`: those are LuCI's forcing utilities, emitted 59 times by `form.js`, and a class
  named `right` means right in any direction.
- **The chrome-fence gate now fails when a chrome root loses its mark, instead of reporting the
  loss and passing.** It derived the set of `data-fs-chrome` roots from `header.ut`, printed the
  count and then gated only the one in `fs-appearance.js`. Deleting the mark from the skip link
  printed `3 root(s)` and exited 0 — the v0.9.1 damage exactly, which is measured: the popover
  flattened (padding 12px→0, `position: fixed`→`static`) and both sr-only elements un-clipped onto
  every page, while the `<nav>` held. The count is ratcheted now, so adding or removing a root is a
  deliberate edit rather than a silent one.
- **The `--*-color-*` export tier gate measures every level it exports, not the three it was told
  about.** Its family × level matrix was hand-written as `high/medium/low`, while `02-tokens.css`
  also defines `--text-color-highest` — shipped, read by third-party apps, and inspected by nothing:
  painting it `#808080` (~3.95:1 on a light `--fs-bg`, a real AA failure) passed with `OK — 1820
  checks`. The names are parsed from the token file now (1904 checks), and a family the gate cannot
  classify is a hard failure instead of an omission.
- **The gates' own Appearance stamper can no longer sweep an axis the theme does not have.**
  `tools/lib/gallery.mjs` calls itself "THE ONE COPY" of the axis contract and was the forgotten
  one: renaming `--fs-tint-h` there left every gate at exit 0 while `export-tier` reported "28
  palette × mode × tint combinations" and silently measured an untinted page in 21 of them — seven
  distinct results presented as 28. `npm run axes` holds it to the axes it derives from the JS, in
  both directions.
- **A collapsed icon rail no longer paints a bare green glyph where the "Refreshing" pill belongs
  on a phone.** Two rail rules sat outside the `@media (min-width: 521px)` floor that the rail
  block's own comment legislates, carrying only the `[data-rail]` half of the guard. It was
  reachable, not theoretical: `head.ut` stamps `data-rail` from localStorage inline and pre-paint,
  while `data-narrow` is written later by `fitShell()` in an async module — so below 521px every
  other rail rule was excluded while those two matched, until the modules landed, and permanently
  if they failed.
- **Toggling auto-collapse no longer leaves a section's `aria-expanded` claiming it is open.**
  `fs-prefs.js` folded the menu itself with a raw `classList.remove`, satisfying the class and
  leaving the aria stale — the exact disagreement `setOpen()` exists to prevent — then dispatched an
  event asking the menu to repair what it had just broken. The preference module owns storage; the
  menu owns every piece of the open/closed state and applies the change through `restoreAccordion()`,
  which already computes it.
- **`cssdiff.py` can see the changes it is asked to confirm.** Its property list carried no
  `animation-*`, `transition-duration` or `mask-*`, so it reported "0 property diffs" for both the
  refresh glyph's 19px→18px unification and the animation durations snapping onto the scale — unable
  to see either the regression it was asked about or the change it was asked to prove. A clean diff
  is only as honest as the property list behind it, which is the failure this repository already
  records twice; the tool now shows those 13 diffs and nothing else.
- **The SDK checksum step names the file it cannot find, instead of dying with a bare exit code
  mid-release.** `WANT="$(grep … | cut …)"` under `set -euo pipefail` makes the grep's failure the
  command, so a missing line killed the step and the `[ -n "$WANT" ] ||` guard below could never
  print — the same dead-guard shape the step's own comment documents as fixed 45 lines above.
- **A third-party app that builds its CSS with `insertRule()` no longer loses every rule to the
  theme.** The guard against a view's injected CSS re-hosts a `<style>` by re-setting its
  `textContent`, which re-parses the sheet — and a `<style>`'s text is not its sheet: an app that
  appends an empty `<style>` and fills it through the CSSOM leaves the text empty while its rules
  apply. Measured on the router: `.probe-only { color: lime }` came back as `@layer theme {}`, every
  rule gone and nothing reported. That is the exact one-way deletion this code exists to prevent,
  arriving inside the fix for it; the `if (!rules) return` guard could never fire, because a
  `CSSRuleList` is truthy at length 0. The same assumption had holed the duplicate detector from the
  other end — every insertRule-built `<style>` keyed as the same empty string, so the second one was
  **removed** as a "duplicate" of a sheet it shares nothing with. Both now ask what is actually
  applying.
- **The Appearance popover, the skip link and the screen-reader title survive a third-party
  `*{padding:0!important}`.** The chrome's fence named one element, `.fs-sidebar` — but the chrome is
  not one element: the skip link is a sibling of the shell, the popover hangs off `<body>`, and the
  sr-only `<h1>` and live region sit inside the content column. Replaying the previous release's own
  fence text against openclash's real rule: the menu held, and all four of those broke — the popover
  flattened (padding 12px→0) and torn out of `position: fixed`, both sr-only elements un-clipped onto
  every page. A chrome root now declares itself with `data-fs-chrome` where it is written, and the
  fence and the pin read the mark, so a new one cannot be forgotten in a constant somewhere else.
- **A server-rendered duplicate stylesheet is collapsed instead of parsed twice.** The duplicate
  detector was wired only to the `<head>` observer, so the one case the immediate pass exists for —
  CSS that arrives in the *server's* HTML, with no mutation to observe — was never deduped. Measured
  with the real `luci-app-openclash`: it prints the same `<link href=oc.css>` from three templates,
  so its Overwrite Settings page carried two identical links and both `@import` shims made for them,
  parsing 117 KB of CSS twice for the life of the document.
- **The SPA no longer carries an invasive stylesheet into the next page.** The verdict that a
  document is spent is now taken before the fence rewrites the sheet. It used to be re-derived from
  the fenced text and came out right by accident — the old fence left a theme class name in the
  selector, which is what tripped the test. Moving the fence onto an attribute would have made every
  fenced document read clean.
- **`npm run chrome-fence` fails on an inverted fence.** Its four token checks all passed on
  `:where(:not(.fs-sidebar), .fs-sidebar *)` — a plausible botched edit that stops sparing the chrome
  and starts targeting it. The fence and the pin are each one canonical string and are now compared
  whole; ten mutations are checked to fail, including that one. Two vacuous passes went with it: the
  dark-mode guard reported "watches all 0 dialects" when both halves of its comparison came back
  empty, and the pin was matched by position rather than by identity.
- **The build's SDK fallback and the self-updater's signature-host check said what they did not do.**
  Under `set -euo pipefail` a bare `VAR="$(pipeline)"` *is* the command, so a failed release listing
  killed the step before the fallback could run — proven, the branch was unreachable. The
  self-updater's "signature from an unexpected host" can likewise never print, since the signature
  URL is derived from one already checked; it stays as the guard for the day that changes, and now
  says so instead of claiming a bug it fixed.
- **The one expression for "is this page dark" is now the one all three callers use.** Only the guard
  called `intendedDark()`; the applier and the OS listener spelled the condition out again, three
  lines under a comment saying they could not disagree.

### Security

- **CI verifies the OpenWrt SDK by signature, not by a checksum the same host publishes.** The SDK is
  the least verified input in this repository and the only one that ends up *inside* the package
  users install — the two borrowed linters are pinned by commit and sha256 while the toolchain that
  compiles the release arrived on nothing but TLS. `sha256sums` sits in the same directory as the
  tarball, unsigned: whoever can replace one replaces the other, and the check then verifies the
  attacker's SDK — demonstrated, the previous code passes that attack. It is now checked against
  `sha256sums.sig` with OpenWrt's release key, pinned by commit and sha256 and fetched from
  `github.com/openwrt/keyring` so that `downloads.openwrt.org` cannot vouch for itself. Verified end
  to end; a flipped byte gives `verification failed`, a swapped key gives a sha256 mismatch. The
  two branches do not share a key — 24.10 has a release key of its own, 25.12 is signed by the
  unattended-build key — so each matrix leg pins its own beside its channel.
- **The release action is pinned by commit.** `softprops/action-gh-release@v3` was the only
  third-party action, on a mutable tag, in the only job holding `contents: write`. It never sees the
  signing secret and so cannot re-sign, but a tag is a mutable pointer and that is the wrong place to
  trust one.
- **The docs and both installers no longer claim the sha256 survives a missing `usign`.** Nothing
  does: no `usign` is a refusal. The behaviour was always right; the promise was not.

## [0.9.1] — 2026-07-16

### Added

- **A live playground of the theme, published to GitHub Pages.** A real OpenWrt overview page, saved from a live router
  and fully anonymised (every MAC, client IP, IPv6 prefix, SSID and device hostname replaced) —
  the System/Memory/Storage grid, port status, wireless, interfaces and DHCP leases exactly as the
  theme renders them. The
  Appearance button opens the theme's real popover with every control wired up — Layout, Theme,
  Palette, Wallpaper, Tint, Accent, Rounding, Submenus and the icon rail — so you can drag the sliders
  and watch the whole page repaint without installing anything. Nothing navigates (every menu link is
  inert; the menu only opens and closes) and the controls deliberately touch no `localStorage`, so it
  can't change a real router's saved look. The control markup reuses the theme's own classes and
  drives the same `:root` attributes / custom properties the real popover does (the contract in
  `tools/axes.mjs`), so it repaints exactly as the router would. Linked from the README and the devkit.
- **A developer portal for third-party `luci-app-*` authors, published to GitHub Pages.** One
  self-contained page an app author opens to see what to copy, which colour token to read and what
  not to do — the 26-name export-tier grid (live under dark/palette/tint, click-to-copy `var()`), a
  component catalogue with Preview/HTML/`E()` tabs, and the styling rules with the real-app bug
  behind each. It is generated (like `cascade.css`) from the sources that already exist — tokens
  parsed from `02-tokens.css`, components sliced from `docs/gallery.html`, the real stylesheet and
  its fonts inlined — so nothing is hand-copied and nothing drifts.
- **"Fix my styles" — an in-browser checker in the portal.** Paste a chunk of an app (CSS, a
  `<style>`, a DevTools copy) and it points at **each** problem where it is — the line number, the
  source line with the offending fragment highlighted, and, for the mechanical ones, the exact
  before→after edit (click the green to copy just that fix; or "Apply every fix & copy" for the whole
  rewrite at once). It auto-fixes colour literals to export tokens with a literal fallback,
  `--warning-*`→`--warn-*`, private `--fs-*` to the matching export token, stray `!important`, runaway
  `z-index`, `<font color>` — and flags the structural ones it must not auto-touch (`<head>` injection, `:root {}`, un-prefixed classes, `window.onload`,
  `prefers-color-scheme`, a hardcoded editor theme, unscoped stock selectors). Every colour keeps the
  original as a `var(--token, original)` fallback, so a rewrite can never change how the app renders.
  To feed it, paste the CSS directly, drop in a whole **Save Page As** dump (it flags a `<style>` /
  `<link>` living in `<head>`), or run the one-line console grabber on the running app — it harvests
  every `<head>`-injected sheet, every inline `style=` in `#view` and every `<font color>` to the
  clipboard. It drops **nothing** — a prefix filter would have hidden the very un-prefixed classes
  (`.centered`, `.toast`) the codemod exists to catch — and instead tags each `<head>` sheet with its
  first selector, so the theme's own stylesheet, LuCI base's injected bits (`status/cpu.js`,
  `package-manager.js`) and other apps on the page are told apart from yours. Cross-checked on a live
  router against `luci-app-podkop`, `luci-app-justclash` and `luci-app-filemanager` (the last: 38
  colour literals, 14 `!important`, a `<head>` sheet, a `:root {}` and unscoped stock selectors, all
  caught) and a real excerpt of OpenClash's `oc.css`.

### Changed

- **The segmented Appearance controls are one tab stop each and answer the arrow keys.** They carried
  `role="radiogroup"`/`role="radio"` — a promise of W3C-APG behaviour — while every button stayed
  natively tabbable and the arrows did nothing, so a keyboard user tabbed through N stops in a control
  a screen reader had announced as one radio group. They now use a roving tabindex, arrows move *and*
  select with wrap-around, and Home/End jump to the ends. `npm run a11y` was green over this
  throughout: axe checks names and roles, not key handling. The popover also declares `aria-modal`,
  matching the Tab trap it already had.
- **The released `.apk` is built from the newest 25.12.x release SDK, not from `snapshots`.** The ipk
  leg already resolved the newest 24.10.x point release, while the toolchain and `apk mkpkg` behind
  the package users install drifted daily against a release that does not — the same argument, applied
  to both legs.
- **`install.sh` and the self-updater no longer overstate what survives a redirect.** The comment
  claimed the scheme was pinned on the redirect, but `--proto-redir` exists only on the curl branch,
  and `uclient-fetch` — tried first, and the only downloader on a stock router — has none; the host
  pin likewise covers the initial request only. Nothing is less safe than it was (the ed25519
  signature is what vouches for the package and it fails closed), but the docs now say which single
  layer actually reaches across the hop to `objects.githubusercontent.com`, instead of inviting a
  reader to budget three.
- **The Appearance "Reset" button is now labelled "Reset to default".** "Reset" alone did not say
  reset to *what*; the button drops this browser's overrides onto the router-wide default saved with
  "Save as default", so the label now names that destination.

### Fixed

- **Opening an OpenClash page no longer flips the whole theme to dark against your explicit choice.**
  Pick Light in Appearance, run an OS that is set to dark, open Services → OpenClash, and the entire
  UI went dark — reproduced on the router: `data-darkmode` `false` → `true`, page background
  `rgb(246,248,250)` → `rgb(28,33,40)`. `luci-app-openclash` stamps `data-darkmode="true"` straight
  onto `:root` from seven of its templates, gated on its own `isDarkBackground()`
  (`openclash/js/common.js:12`), which consults `matchMedia('(prefers-color-scheme: dark)')` **before**
  it ever looks at the page's real background — so your OS setting silently overrode the choice you
  made here. Its `select_git_cdn.htm:117` also `removeAttribute`s the very attribute this theme writes
  as `'false'`. The theme now watches the three attributes it owns and restates the truth. This is not
  a cascade problem and no layer, specificity or `!important` could have answered it — it is a DOM
  write. The guard corrects a wrong premise rather than fighting the app's intent: when the page
  really is dark, OpenClash's write **agrees** with ours and the guard never fires, so its own
  `[data-darkmode="true"]` rules (197 selectors) keep working exactly as its author meant. Verified
  across all six combinations of {OS dark, OS light} × {Light, Dark, Auto}. Only the published trio
  (`data-darkmode`/`data-theme`/`data-bs-theme`) is guarded — being published to apps is precisely
  what puts it in their vocabulary; the theme's private axes are not, and a survey of ten shipping
  packages found none that writes any of them.
- **A third-party rule on `html` or `body` can no longer reach into the menu by inheritance either.**
  The fence below stops a foreign selector *matching* a menu element, but inheritance is the way in it
  cannot close: a rule on an ancestor needs no match at all, the value simply arrives from above.
  Measured on the router against a hostile `html` rule with every declaration flagged: `font-style`
  reached **166 of the menu's 169 elements**, `word-spacing`/`text-align` 157, `letter-spacing`/
  `text-transform` 156, `cursor` 46 — while `font-family`, `color`, `font-size`, `line-height` and
  `font-weight` reached **none**, because the chrome already stated those itself. It now states the
  rest, and that closes it: **0 of 169**. No `!important` was needed and none was used — inheritance
  is not a cascade competitor, it only supplies a value where no declaration matches, so any
  declaration of ours beats an inherited flag. The pin sits on the chrome ROOT alone and deliberately
  not on its descendants: a direct declaration beats an inherited one *even when the inherited one is
  ours*, so pinning descendants broke the chrome's own inheritance — measured, it cost `.fs-label` the
  `nowrap` it inherits (labels would wrap), `.fs-railtoggle` its centring, and forced `text-align`
  from `start` to `left` on 302 elements, which would have broken every RTL language LuCI ships.
  Pinning the root breaks the chain from `html` once and lets the chrome's own inheritance flow on:
  `cssdiff` reports **0 property differences across 2378 elements**, so nothing about normal rendering
  changed at all.
- **The menu is now unreachable by a third-party app's CSS — including its `!important`.** Re-hosting
  an invasive sheet into the `theme` layer settles a fight on specificity, but it cannot settle one
  against a flag: importance ranks **above** layers, so `* { padding: 0 !important }` still owned the
  sidebar, and so did `#indicators { display: none !important }`. The chrome uses names that are not
  `fs-*` — `nav`, `indicators`, `modemenu`, `topmenu` — and `.nav` is one of the most common class
  names on the web, so this was never hypothetical. Rather than out-rank the rule, the theme now puts
  the menu where it cannot be addressed: a foreign selector's subject gets
  `:where(:not(.fs-sidebar, .fs-sidebar *))` appended, and `!important` has nothing left to win.
  `nav.fs-sidebar` is the one chrome root for **both** layouts (the top bar is the same markup), so
  one fence covers the sidebar and the bar alike. Measured across the real stylesheets of eight
  shipping packages: menu damage **47 → 0** on OpenClash and **1 → 0** on MosDNS (whose bundled
  CodeMirror ends with `span { cursor: unset !important }`), and zero on the other six. The
  alternative — our own flag in an earlier layer, which does beat a foreign flag — would have meant
  ~550 `!important` and, since `color`/`background` are among them, would have overridden this
  theme's own `forced-colors` block: fixing the cascade by breaking high contrast. `:where()` is
  load-bearing rather than cosmetic — it contributes **zero** specificity, so every app rule keeps its
  exact weight everywhere except inside the menu; a plain `:not()` would take its argument's
  specificity and silently re-order an app's stylesheet against itself. Only selectors that are not
  pinned by a name of the app's own are fenced, because a pinned one can never reach the chrome in the
  first place — the same test that decides whether a sheet is invasive at all.
- **A third-party app's global CSS reset no longer wrecks the theme's own chrome on that app's page.**
  On `luci-app-openclash` the sidebar lost its indent (menu text flush at x=0, icons clipped off the
  left edge), the section tabs collapsed to a bare row of text and the cards lost their padding — and
  it happened only on footstrap, which is the tell. OpenClash's `oc.css` carries a reset meant for its
  own log page, `* { margin: 0; padding: 0 }`, and leaks it document-wide through a plain `<link>` its
  Lua template prints into the content area. Reproduced on the router from those two rules and nothing
  else. The cause was ours: every footstrap rule lives in a `@layer`, and an **unlayered** normal
  declaration beats a layered one at **any** specificity — so a `*` at 0,0,0 outranked the chrome's
  0,3,1. Stock `luci-theme-bootstrap` declares no layers, so there the same `*` loses on specificity
  and nobody ever saw it. Such a sheet is now re-hosted into the theme's existing `theme` layer
  (`fs-sheets.js`), which puts it back on specificity footing: `*` loses to the chrome, while the app's
  own `#tab-header ul.cbi-tabmenu li` (1,1,2) still beats our `ul.cbi-tabmenu li` (0,1,2) and its page
  looks as its author intended. Measured all three placements — giving the app a layer *below* the
  theme also fixes the chrome but repaints the app author's own widgets, which is why it sits in
  `theme` and not in a new layer of its own. The sheet is never deleted (that once cost ACE its editor
  and broke SSClash): a `<link>` is disabled and its rules re-imported via `@import … layer(theme)`, so
  every rule still exists and an app that looks its own `<link>` back up by href still finds it.
  Reported in #8 (iStoreOS 24.10.7).
- **The realtime graphs (Status → Realtime *) no longer lose their right-hand edge — which is where
  the newest samples are.** Every one of them — Load, Bandwidth, Wireless, Connections, and the
  third-party `luci-app-*-status` pages that copy them — sizes its drawing from `#view`
  (`width = document.querySelector('#view').offsetWidth - 2`) rather than from the box it actually
  draws into. That holds only in a theme whose `.cbi-section` has no gutter, which is why
  `luci-theme-bootstrap` is fine; ours is a card with 16px of padding and a 1px border, so the canvas
  was 34px narrower than the drawing and those 34px were clipped off the right (measured on the
  router, every realtime page, every width: `#view` 1158 against an svg of 1124). It reads as a phone
  bug because the loss is absolute, not proportional: 34px is 3% of a 1124px desktop plot but 10% of a
  322px phone one. The graph box is now bled back out to the card's border edge, so the canvas is
  exactly `#view - 2` again; the bleed is derived from the card's padding (now the `--fs-card-pad`
  token) rather than restated, so narrowing the gutter can't silently re-clip every graph.

- **Status → Channel Analysis draws the 5GHz graph again, instead of a blob squashed against the left
  edge.** Only the tab that happened to be open at page load got a real graph; every other radio's tab
  was collapsed onto x≈0 — no channel grid, no channel numbers, every network stacked in a smear —
  and it stayed that way for the life of the page, because nothing re-measures it. The theme was
  hiding an inactive tab pane with `display: none`, and a `display: none` element has no width: stock
  `channel_analysis.js` builds its channel axis from `graph.offsetWidth` in a
  `requestAnimationFrame`, ONCE, so for a pane that starts inactive it read 0 and spaced every channel
  0px apart (measured on the router: grid x-span 0px against the 1147px it needs). Inactive panes are
  now hidden with `visibility: hidden` — which keeps the pane laid out at full width while still
  taking it out of the accessibility tree and the tab order — and the `height: 0; overflow: hidden;
  padding/margin/border: 0` that were already there keep it out of the scroll and stop it drawing a
  phantom strip. That is exactly how `luci-theme-bootstrap` hides a pane, which is why the page was
  never broken there. `display: none` bought nothing over zeroing the box: Network → Interfaces
  measured the same 1039px of scroll height either way, Network → DNS the same 1347px.

- **The "Flash image?" dialog no longer paints with its left half off the screen on a phone.** The
  dialog was there and working — it had just been scrolled sideways out of reach. `#modal_overlay` is
  the scroll container and the dialog is centred inside it with `margin: auto`, so a single child too
  wide to wrap drags the modal's own left edge past the viewport. Two stock LuCI children did it, and
  both are prose: `flash.js` writes each checkbox row as a `<label class="btn">` wrapping a whole
  sentence ("Include in backup a list of current installed packages at
  /etc/backup/installed_packages.txt"), and `.btn` is `white-space: pre` — correct for a button's own
  label, fatal for a sentence, since it cannot wrap at any width; the `<li>` carrying the image's
  SHA256 is one unbreakable 64-char token with nothing to break at. Measured at a 360px viewport: the
  overlay's scroll width was **634px against 530px of visible room**, the widest label ending 132px
  past the modal's right edge; both now land inside it. The wrap is scoped to `label.btn` inside a
  modal, so a real button keeps `pre`. `docs/gallery.html` renders the dialog now — the shape was
  unrepresented, which is why no contrast or computed-style sweep had ever looked at it.
- **The menu no longer closes itself once a second on a phone.** Tapping a section open and having it
  snap shut a second later was the poll doing it: `fitShell()` wrote `data-narrow` with
  `setAttribute` on every measure, and a same-value `setAttribute` still **queues a MutationObserver
  record** (measured in Chromium: 5 identical writes → 5 records; `toggleAttribute` on an
  already-present attribute → 0). Since `fs-fit` re-measures on every mutation inside `#view`, and
  LuCI's poll rewrites that once a second, the menu's `data-narrow` observer read each no-op write as
  a mode *change* and ran `closeFlyouts()`. It bit only the narrow sidebar (390 − 224 − 56 = 110 px of
  content, so the attribute is permanently set) — the wide and top layouts take the `removeAttribute`
  branch, which is silent when the attribute is absent, which is exactly why it survived: it is
  invisible on a desktop.
- **Saved Appearance defaults survive a theme upgrade.** `/etc/config/footstrap` is shipped as an
  empty stub and written at runtime by Appearance → "Save as default", but was never declared a
  conffile — so the package manager owned it as an ordinary file and replaced it on upgrade, and the
  theme's own one-click Update silently wiped every saved option while reporting success (the dev
  router held eight). One `conffiles` define covers both managers; `npm run conffiles` now fails if a
  shipped `/etc/config/*` is left undeclared, because nothing about this failure is observable — it
  lands on someone else's router, months later, at the moment they upgrade.
- **A broken stylesheet can no longer be left in place by the build.** `build-css.sh`'s floor check —
  the guard against a truncated write or a squeeze that ate the tail — ran *after* `mv` and after the
  cleanup trap was disarmed, so its own failure path left the mangled sheet at the output path.
  `dev-sync.sh` writes straight into `htdocs/`, so that file stayed in the working tree for the next
  `scp` to ship. The floor is now measured before the move, with the trap still armed.
- **`dev-sync.sh` deploys `root/` as a tree, so a new file reaches the dev router for free.** It
  tarred `usr` literally — a hand-written list of one, the very thing its own comment forbids — and
  `root/etc/` was the counterexample already in the tree: `root/etc/config/footstrap` shipped in the
  package and never reached the router. It now globs the top-level dirs, excluding only the two
  subtrees with real semantics: `uci-defaults` (deliberately run from `/tmp`) and `config`, which is
  installed only when **absent**, mirroring what the package manager does with a conffile — deploying
  over a live one would be the very wipe the fix above prevents.
- **The playground's top-bar menu no longer sticks a clicked dropdown open forever.** It click-toggled
  `.open` and never cleared it, so a tapped panel stayed on screen when the pointer left — the one way
  the demo diverged from a live router. It now mirrors `menu-footstrap.js`: in flyout mode (top bar /
  rail / narrow) a tap sticks the panel only until a real mouse re-enters (CSS `:hover` takes over) or
  a click lands outside/Escape closes it; the expanded-sidebar accordion is untouched, where `.open`
  legitimately persists.
- **The Wireless "Associated Stations" table no longer wraps Signal/Noise and the RX/TX rate onto
  extra lines** (issue #7). `overflow-wrap: anywhere` split the short "-54/-90 dBm" wherever a
  character landed and stacked the modulation string ("229 Mbit/s, 20 MHz, HE-MCS 9, HE-NSS 2") into
  6-9 lines per client — at ~1024px the whole table was a nine-line mess (measured on the router).
  Both columns are now nowrap, like the MAC already was, which also raises the table's floor so
  `fs-select.js` folds it into the clean per-field card a step earlier instead of crushing the
  columns. The Signal reading sits inside an `.ifacebadge` that re-declares `white-space: normal`, so
  its own text takes the nowrap too. Host is left to wrap — a hostname plus IPv6 is legitimately long.
- **The collapsed sidebar (icon rail) no longer leaves 1px specks of the hidden submenu at its edge**
  (issue #7). The sidebar was `position: sticky`, which the browser promotes to a composited GPU
  layer; with `overflow: visible` (needed so the rail's flyouts escape sideways) every hover repaint
  of the column left a 1px seam of the flyout's buttons/headers at the layer's edge, cleared only by a
  full repaint — visible on the live collapse and on hover, never on a fresh load. The desktop sidebar
  is now a STATIC element (not a layer, so nothing can be left stale) and the content column scrolls
  inside `.fs-main` instead of the window. It also drops the z-index the sticky layer needed: a static
  sidebar is no stacking context, so the flyouts sit above the content on their own `--fs-z-flyout` in
  the root context. Confined to the desktop sidebar via the `:not([data-narrow])` guard — the top
  layout and the phone bar keep window scrolling and their sticky bar.
- **Hovering the Diagnostics page no longer highlights the whole controls block, and empty tables
  no longer light up their "no data" row** (issue #5). A single generic `.table .tr:hover` tint hit
  every table, including layout tables the theme never meant to make interactive: the Diagnostics
  input+button row is one `<tr>` spanning the whole card (no header row, so it is never tagged a data
  table), so hover lit the entire block; and a data table's placeholder row ("There are no active
  leases") lit up on hover the same way. Row hover is now scoped to real data tables (per cell,
  placeholder excluded) and config-table data rows only.
- **The device/MAC badge in the Network status box now follows the rounding scale instead of a flat
  4px** (issue #5). It kept the base widget's hardcoded 4px corners, which read as square next to the
  card's `--fs-radius`; it now uses the token, so it rounds with the Appearance Rounding axis. Scoped
  to the status box — the small firewall zone badges stay tight.
- **The "Keep settings" checkbox in the firmware-upgrade confirm dialog no longer hugs its label
  text** (issue #5). The attendedsysupgrade dialog renders `label.btn > input[type=checkbox]` + text,
  and the base rule that zeroes a checkbox's margin left only a literal space between the ✓ and the
  words; a `.btn > input[type=checkbox]` margin restores the gap without touching the toggle switches.
- **A failed "Save as default" now shows a visible message instead of a silent tooltip.** On a
  rejected save rpc — most often an expired login session — the old code parked the error in a
  `title` attribute nobody hovers, so the click looked like it did nothing; the popover now shows
  "Could not save the default. Reload the page and try again." in place of its (absent) status text,
  with the raw rpc error kept in the tooltip for debugging. Note this does not cover a *deleted*
  `/etc/config/footstrap`: rpcd stages the write in the session and the commit then silently no-ops
  without recreating the file, returning success (measured on the router) — that file is owned by the
  package, and the read side already falls back to the built-in defaults.

## [0.9.0] — 2026-07-15

### Added

- **Appearance now has "Save as default", which stores the current look as the router-wide default
  for every browser and device.** Until now the whole popover lived only in the browser's
  localStorage, so a second device — or a cleared cache — started from the built-in defaults. Save
  writes all eight axes (layout, theme, palette, wallpaper, tint, accent, rounding, submenus) into
  `/etc/config/footstrap`; the server stamps them before the first paint, so a fresh browser inherits
  them with no flash. The write goes through a scoped rpcd ACL that grants the session `uci` write to
  the `footstrap` config only — rpcd validates every name, so no value reaches a shell. **The browser
  always wins**: this device's own choice, stored explicitly, overrides the saved default in either
  direction (you can still turn a router-defaulted tint back off), and "Reset" clears this browser's
  overrides so it drops back onto the saved default. A router upgraded from the old top-nav theme
  keeps reading its `luci.main.footstrap_layout` migration seed as the layout fallback.

### Changed

- **The header logo box is now the same size as the other square buttons in the bar (34px).** It sat
  at 30px while Appearance, Log out and the collapsed "Refreshing" pill were all 34 — the one odd
  square in the right cluster's row. The size is now a single token (`--fs-btn-size`) that all four
  read, so the row stays a set of equal squares and can be retuned in one place. The mark inside the
  box grew from 17 to 20px to fill the larger square.
- **The header logo now shows the OpenWrt favicon mark in a bordered box.** The accent-gradient tile
  behind the logo is gone; in its place is a plain 1px border, the same treatment the square buttons
  in the right cluster carry (Appearance, Logout). The glyph is the mark the browser tab already
  shows. Its ring follows the theme mode — dark on the light UI, light on dark — the way the SVG
  favicon follows `prefers-color-scheme`, though the logo reads the theme's own dark-mode flag rather
  than the media query. The cyan arcs are fixed and stay legible in both modes.
- **The top navigation bar now collapses by measurement at every width, and the "Refreshing"
  indicator shrinks to an icon before the menu wraps to a second row.** The bar used to switch to a
  phone layout at a hard 768px breakpoint; now `fitChrome` (the ResizeObserver) shrinks the menu
  pills, then swaps the "Refreshing" pill for a bordered green icon square — grey when the poll is
  paused, matching the Appearance and Log out buttons — freeing ~56px that is often enough to keep
  the menu on the brand's row, and stacks onto a second row only when even that overflows. No 768px
  floor: whether the menu fits depends on how many sections the router has, not on the screen. The
  sidebar layout keeps its own measured phone bar (`data-narrow`), untouched.

### Fixed

- **A section's dropdown jumped to the bar's left edge once the top menu wrapped to two rows.** Below
  the old 768px breakpoint the top bar fell back to a phone layout that pinned every dropdown to the
  bar's left edge, so a wrapped menu could show Network's submenu under Status. With the bar now
  measured at every width, each dropdown stays anchored under its own item, and the existing clamp
  keeps it inside the viewport.

## [0.8.9] — 2026-07-15

### Added

- **A gate against the whole class of bug above: no CSS rule may key off a `data-title` VALUE**
  (`npm run css-i18n`, and a CI step). Reading the attribute is fine — that is how a carded table
  prints its column labels — but matching it means matching a translated, render-dependent UI
  string, and the failure is silent in both directions: dead in every language you do not speak, and
  dead everywhere if your own stylesheet uppercases the heading. Presence tests (`[data-title]`) stay
  allowed.

### Changed

- **The 1676-line `menu-footstrap-common.js` is now one module per concern.** It had grown to hold
  seven unrelated things at once — the Appearance axes, the disclosure primitives, the menu-tree
  resolution, the chrome render and its measurements, the SPA router, the third-party-CSS guard and
  the self-updater — and a file that large stops being read: the same `EDGE_GAP` was written twice,
  and the update UI reached its own refresh through a `window.__fsUpdateApply` global for want of a
  seam. Split into `fs-menutree` (path ⇄ menu node, the port of `dispatcher.uc`), `fs-prefs` (the
  axes and their localStorage), `fs-widgets` (disclosure primitives, seg/slider controls, popup
  placement), `fs-chrome` (mode menu, tabs, rail, `fitShell`/`fitChrome`), `fs-router` (the SPA
  router), `fs-sheets` (the injected-CSS guard), `fs-update` (`FS_VERSION`, the check, the one-click
  install) and `fs-appearance` (the popover DOM); `menu-footstrap-common.js` keeps only the
  bootstrap. Nothing changed behaviourally — verified on the router: the chrome renders, an SPA nav
  still swaps the view in place (no full load), Back works, the popover builds all nine groups and
  the axes still apply, with zero console errors; jsmin's output stays token-identical for all 13
  shipped files.
- **Modules compose by CALLING, and the runtime enforces the graph.** `L.require` instantiates each
  module once as a singleton, so a module cannot subclass another (docs/11), and it raises
  `DependencyError` on a cycle — so shared halves (`fs-menutree`, `fs-prefs`) were pulled DOWN into
  their own modules rather than reached across, making the graph a DAG the runtime itself checks.
  Dependencies resolve through `Promise.all`, so the extra files cost round-trips in parallel.
- **The minified-JS ratchet goes 47104 → 50176 B, and that is what the split costs.** 46 621 →
  49 121 B, +2 500 B (+5.4 %): every module adds its own pragmas and `return baseclass.extend({…})`,
  and each call across a seam grows an alias prefix. uhttpd does not compress, so these are wire
  bytes — the raise is a deliberate trade for no file over ~600 lines, not drift.

### Fixed

- **The zone colour spilled past the rounded corner of an interface box** (issue #7). Network →
  Interfaces draws the zone as an inline background on `.ifacebox-head`, and `base` pairs a 4px box
  with a 3px head so the two round together — but `theme` bumped only the BOX to `--fs-radius`
  (10px by default), leaving a 3px head whose square corners cut straight through the rounding. The
  head now derives its radius from the box's, minus the 1px border it is inset by, so the two round
  together at any setting of the Rounding axis.
- **A MAC address still broke across two lines on every non-English router** (issue #7). The nowrap
  that was supposed to stop it keyed on `[data-title="MAC address"]` — and LuCI fills `data-title`
  from the column HEADING, so on a Russian router the cell says `MAC-адрес` and the rule matched
  nothing. It was fixed, released, and the reporter kept seeing the bug, because the fix only ever
  worked in the language it was written in. Anchored on the column instead; a translation cannot
  reorder columns. The same dead-in-40-languages pattern was in the DHCP leases table (DUID, the
  IPv6 list, the hostname) and is fixed with it.
- **A package-manager rule matched nothing at all, on every router, in every language.** The stacked
  card's Description cell keyed on `[data-title="Description"]`, but LuCI builds that table's cells
  from the heading's `innerText` — and the theme's own `text-transform: uppercase` on `.th` means the
  attribute really reads `DESCRIPTION`. The theme's CSS was rewriting the string the theme's CSS
  matched on, so the cell never got its block layout (measured: 0 elements matched). Anchored on the
  column; the layout now applies.

- **Three gates were aimed at one filename and would have gone quiet.** `tools/axes.mjs` read the
  Appearance contract out of `menu-footstrap-common.js` by name, so an axis living anywhere else
  would have been checked by nothing; it now reads the whole resources tree, which cannot go stale
  that way. The ESLint globals for `'require x as y'` aliases were a hand-written per-file list —
  the exact shape that stopped covering the next module added — and are now derived from each file's
  own pragmas, which also keeps `no-undef` able to catch a file using `prefs.` without requiring it.
  `Makefile` and `dev-sync.sh` stamp `FS_VERSION` by `sed`-ing a path, so both now point at
  `fs-update.js`; had they not, the popover would have silently shown "(dev)" and the update check
  would have stopped.
- **`css-orphans` reported a live selector as dead CSS, because it blinded itself to a NAME.** Module
  names were ignored by name so their `require` pragmas would not read as classes — which broke the
  moment a module was named after markup it owns: `fs-appearance` is both a module and the id of the
  button that opens it, so the ignore also hid the real `#fs-appearance`. It now blanks the
  POSITIONS a module is referenced from (the pragma line, `L.require('…')`) and the positions an
  `fs-` token is not a class (`--fs-*` custom properties, `data-fs-*` attributes), so a name can be
  shared between a module and its markup without lying to the tool.

## [0.8.8] — 2026-07-14

### Fixed
- **Software page on a phone: `filtered / all / none` stood one per line.** The rule that stacks that
  page's control titles was written as `.controls label`, so it also blocked the three radio labels
  nested a level deeper inside the group. It targets the group's own title label now
  (`.controls > div > label`), and the three choices sit on one row — at 320px too.
- **Software page on a phone: the pager broke onto three lines, and the package list still printed a
  column header it no longer needed.** Both are the same shape of bug — a rule aimed at one thing
  hitting another that merely shares its element name.
  The pager (`«` / `Displaying 1-100 of 7677` / `»`) is a `<div class="pager">` inside a `.controls`,
  and the phone rule that stacks that page's *labelled control groups* is written for
  `.controls > div` — so it blocked the pager too and its three children went one per line, 97px tall
  where 43 will do. It excludes `.pager` now.
  The header is the same story one layer up: `pages/30-software.css` shapes a carded row with
  `#packages.fs-stacked .tr`, and an **ID selector in the `page` layer** outranks
  `theme/30-tables.css`'s `.table.fs-stacked .tr.cbi-section-table-titles { display: none }` — so the
  column header came back on a screen where every cell already prints its own label. Both header rows
  are excluded from that rule.
  Desktop is untouched: 0 computed-style diffs over the package list, the overview and DHCP.
- **Port status: on a Russian router, a port that was DOWN but had carried traffic pushed its figures
  out of its own card and under the next one** (issue #7). The tile is a two-column layout — speed on
  the left, TX/RX on the right — and "do those two still fit side by side?" was answered by a
  `@container` threshold of 158px. A threshold is a **proxy for a question about the content, and this
  one was calibrated on English**: `no link` is ~45px against `нет соединения` at ~100px, and the
  figures are `nowrap` by design (`▲ 151.2 MiB` ~85px against ~35px when the counters read zero). That
  combination needs ~193px inside a card whose content box is 178 — so the threshold never fired, and
  a grid does not wrap: it overflowed. With the counters at zero the same card fitted, which is exactly
  what the reporter saw.
  The layout is a wrapping flex row now, which asks the real question for free: the two cells share a
  row while they fit and the figures take one of their own when they do not. Both `@container`
  thresholds are deleted — **removing them is the fix**, not a side effect. No JS: an observer (the
  first thing considered) would have to re-measure on every poll, since `29_ports.js` rebuilds these
  tiles every 5 s, to compute what the layout algorithm already knows.
  Three traps on the way, each caught by measuring rather than reading: `flex-basis: 100%` does not
  resolve on this card (it carries `container-type: inline-size`, so the main size is not a definite
  length — `width: 100%` is what works); `margin-left: auto` is counted when Chrome breaks lines, so
  the figures wrapped even on a card they fitted; and switching the card from `grid` to `flex` woke up
  a `flex-direction: column` that `base` has always set on every `.ifacebox` and that the grid had made
  moot — everything stacked into a column until the axis was stated.

## [0.8.7] — 2026-07-14

### Added
- **The widget gallery renders LuCI's real `ui.FileUpload`** — closed, and with the file browser
  open: the listing rows, the breadcrumb and the `Browse… / Filename / Upload file` strip, with the
  class names `ui.js` actually emits. It was represented by a bare `<input type="file">`, which
  shares none of that markup and so hid the clipped-button bug above from every check the theme has.
- **The gallery also renders the tooltip colour words, `.cbi-select` (valid and rejected) and an
  alert's full body** (`h5`, a list, a `<pre>`) — the widgets whose styling could not be settled
  either way while nothing drew them.
- **`galdiff.py`: a computed-style differ for the gallery**, and the reason the change above could
  be made safely. `cssdiff.py` drives a live router page, so it only ever sees widgets some page
  renders — exactly *not* the ones the absorption backlog is about; on those it reports no diff
  whatever you delete. The gallery has them all, so a base rule that still does work shows up as a
  real diff. It needs no router.

### Changed
- **Three `!important`s are gone from `styles/base` (33 → 30), and they are the three that should
  never have been there.** A flag in `base` is a flag aimed at the theme — `!important` inverts the
  layer order — so the rule this project writes down is that a flag must fight an *inline* or
  *unlayered* declaration, never another footstrap rule. These three fought footstrap: `.cbi-dropdown`'s
  `display` and `padding` were flagged to beat **base's own** generic form-field rule (which sets
  `display: inline-block` / `padding: 4px` on that very selector at a higher specificity), and
  `.spinning`'s `padding-left` was flagged to beat *them*. A later layer answers the first two for
  free and one specificity ladder answers the third, which is exactly what the layer split is for.
  Computed styles are identical — over the gallery and over three router pages, 0 diffs — and the
  ratchet is tightened to 30 so they cannot drift back.
  The remaining 30 all earn their place, and now provably: the six dropdown-state flags, the six
  forcing utilities (`.td.right` and friends — LuCI writes them on a cell *to* override the table's
  own alignment, and they lose to it on specificity alone), and the flags that fight an inline
  `style=`, an unlayered `<style>` blob, or `prefers-reduced-motion`.
- **CI is off the deprecated Node 20 runtime.** Every action was three or four majors behind
  (`checkout@v4` → `v7`, `setup-node@v4` → `v5`, `upload/download-artifact` → `v7`/`v8`,
  `action-gh-release@v2` → `v3`), and GitHub was already force-running them on Node 24 while
  warning on every job — the one piece of debt here with somebody else's clock on it. The inputs
  this workflow passes are unchanged across those majors; `download-artifact@v8` additionally turns
  an artifact hash mismatch into an error rather than a warning, which is the direction this
  repository's release path wants anyway.
- **The validation tooltip is themed now, and half of the base layer's absorption backlog is
  gone with it (50 declarations → 25).** `.cbi-tooltip`'s colour words were the one status surface
  the theme had never claimed — base carried them, and a comment there said so in as many words.
  Nothing could contradict it: the gallery rendered a *plain* tooltip only, and an un-rendered
  widget shows no diff, which reads as "that rule is already dead". The gallery renders all four
  now, and the measurement said the opposite — they were alive and un-themed. They are the theme's,
  in tokens.
  The same instrument then settled the rest of the backlog by measurement rather than by reading:
  every `border-color` base declared for a button variant (`.cbi-button-edit`, `-apply`, `-save`, …)
  turned out to be **dead on arrival** — the theme sets `border` on `.cbi-button`, and a later layer
  beats an earlier one whatever the specificity, so those buttons never wore the colour base
  declared. Deleted. What was genuinely alive got absorbed: the dropdown's width and its menu rows
  (the Save & Apply split button's menu had kept base's tight rows while every other dropdown was
  themed), the `…` overflow chip beside the chevron, the `<var>` in a form row, the invalid state of
  a `ui.Dropdown`, and an alert's `h5`/`ul`/`li`/`pre`.
  What remains in base is base doing its documented job — the focus ring and the transition every
  *unnamed* `input`, `button` and `select` falls back on. Absorbing those would mean the theme
  claiming every bare element selector, and the layer split exists precisely so overrides do not
  depend on source order.

### Fixed
- **The file browser clipped its own buttons: `Delete` was served sliced by the widget's border.**
  LuCI's `ui.FileUpload` sizes a listing row by proportion — name `flex: 10`, actions `flex: 3` —
  which fitted the ~20px buttons stock LuCI draws there. This theme's button is 36px tall with 14px
  of side padding, and a file row carries up to three (Deselect, Download, Delete): at 23% of the row
  they do not fit, and the row is `overflow: hidden`, so a button touched the clip box on **both**
  axes and lost its rounded corners to it — which reads as a broken button, not as a missing 8px.
  With no space between rows, one row's button also ran into the next row's. The action column is
  sized to its content now (a name can ellipsize; a button cannot), the browser has a real gutter,
  and the rows are spaced. Reaching this widget on a router takes two clicks inside a page most
  users never open, which is why it went unseen — `docs/gallery.html` now renders it open, so the
  next regression there is visible without a router.

- **Data tables rendered outside a CBI section drew a straight border across their own rounded
  corner, and every separator twice.** The apk package list and Status → Firewall's nftables tables
  are the live cases (issue #7). The theme declared a table's separators on the `.tr` — but the
  frame those tables carry needs `border-collapse: separate`, and **in the separated model a row's
  border is never painted**, so those rules drew nothing at all. What actually drew the lines was a
  per-cell `border-top` left over in `base`, which nobody had asked for: it also ran along the
  table's top edge, straight across the frame's radius. The separators are declared on the cells
  now, where they paint. Note this is one fix, not two — the first attempt removed the base border
  alone and shipped a package list with no separators whatsoever.
- **A button in a `.control-group` sat on top of the input next to it** — package-manager's
  Filter/Clear and "Download and install"/OK (issue #7). `.control-group` is bootstrap's *joined*
  input-group: base pulled the button back over the input so their 1px borders would coincide, and
  squared its left corners to match. This theme does not join controls, and a cascade layer beats
  base unconditionally, so the squared corners never applied while the pull-back still did — the
  button's rounded corner landed on the input's. They get a real gap now. The password reveal is the
  one group that genuinely is joined, and it builds its own seam.
- **Status → Firewall (nftables): the table header text was glued to the table's rounded frame.**
  Those tables carry `.cbi-section-table` but sit in a bare `<div>`, and that class zeroes the cells'
  left padding — correct only inside a `.cbi-section`, whose own 16px is the gutter. A table that
  draws its own frame now pads its own cells.
- **A MAC address in the associated-stations table broke across two lines** (issue #5); stock LuCI
  keeps it on one. Data cells may break anywhere — that is what reflows a wide table into the
  content column instead of scrolling it — but a MAC is not a breakable string, and at ~103px the
  column split it every time. Same targeted `nowrap` the DHCP leases table already uses.
- **A text field in a CBI form was too narrow to show its own value** — Attended Sysupgrade's server
  URL was clipped mid-domain (issue #5). The field was a fixed 210px, inherited from bootstrap's
  cascade, and that width holds far less here: the field is monospaced and padded 11px a side
  instead of 4. It is elastic now, capped at the same 440px as the `.cbi-dynlist` directly beneath
  it on that page — the mismatch between the two is what made the field look broken.

- **The README screenshots advertised a dashboard the theme does not have.** They were taken the day
  before the custom overview include was retired (it rebuilt a page-tall tree on every poll, which
  flickered and reset scroll on a phone), so they showed a Network card and a port grid this theme
  has not rendered since — and a user reasonably filed that difference as a rendering bug (issue #5).
  Regenerated from the current theme. The GIF was recorded after the change and was already correct.
- **The favicon was a flat cyan tile that fought every browser's tab strip.** The mark stays
  OpenWrt's on purpose — a tab icon says which *device* this is, not which theme paints it — but the
  solid square it was pasted on is gone: the icon is transparent now, so it sits in whatever the
  browser draws (issue #7). The SVG also lightens its dark ring under `prefers-color-scheme: dark`,
  where a near-black ring on a dark tab strip was all but invisible; `logo_48.png` is the fallback
  for browsers without SVG favicons and carries the light variant. It is also **320 bytes now,
  against 2 337** — uhttpd serves `/www` with no compression, so that is wire bytes.

## [0.8.6] — 2026-07-14

### Changed
- **The whole `docs/` tree now describes the theme that exists.** All twenty documents were checked
  claim by claim against the code. Two were deleted: `docs/10` (85 of its 94 lines specified a
  top-nav renderer that was removed — its one unique piece, `clampDropdown`, lives in
  `menu-footstrap.js` with a fuller comment) and `docs/12` (80% a worse copy of `docs/gallery.html`,
  and it "covered" a `.cbi-fileupload*` selector that exists in neither LuCI nor this theme). The rest
  were corrected: every token name they printed was dead (`--accent` → `--fs-accent`; the export tier
  was called a "bridge" when it is one-way and reading it from inside `styles/` fails the build), the
  layout was still described as a server-side theme entry, `dev-sync.sh` was documented with 1 of 5
  points right, and the benchmark numbers carried no version stamp. Exact byte counts were replaced
  with approximations plus the budget — the sheet grew by 37 bytes during this very pass, which is how
  precise numbers rot.
- **The READMEs describe the theme that exists.** The package README promised **two** theme entries
  (`FootstrapSidebar` / `FootstrapOnTop`), a `/luci-static/footstrap-top` symlink, `-dark`/`-light`
  symlinks, a `mobile.css` and a `sysauth.js` — none of which exist — claimed the theme needs OpenWrt
  25.12+ (24.10 is supported too), and told the reader to customise `cascade.css`, a **generated** file
  that is in `.gitignore`. It is now a short, true file: one theme entry, one renderer, where the CSS
  source actually lives, and `npm run check` before pushing. The root README (and its Russian mirror)
  had its benchmark labels swapped and its own result understated — the median page is **3.4×** faster
  than luci-theme-bootstrap and the whole 38-page run **2.3×**, with requests per page falling from
  15–48 to **0–8**; it read "≈2.3× median, ~1.9× overall, 15–39 → 1–4", and that 1.9× appears nowhere
  in the benchmark. It also promised the theme "carries its own translations, so it follows whatever
  language LuCI is set to" — the catalogue is **Russian only**; other locales get English for the
  theme's own strings.
- **CLAUDE.md now asks for comments that are minimally sufficient, not maximally dense — and its own
  stale numbers are fixed.** The guidance said "comment as densely as you like — the comments do not
  ship", which is how forty lying paragraphs grew: bytes are genuinely free (jsmin and `build-css.sh`
  strip them, so a "why" is never worth trading for bytes), but the reader's attention is not. The
  rule is now to state the problem and the reason and stop, and to treat a comment that cannot be made
  true as something to delete. Four of its own facts had rotted: the JS byte figures were measured on
  a tree that no longer existed (it claimed 78 KB of comments in 126 KB of source, when the source was
  really 159 KB before this release's rewrite; it is now 72 KB of 127 KB, minifying to 47 KB), the CSS
  source is ~255 KB and not ~284 KB, and `@mirror` was described as pinning **four** groups when it
  pins **six** — `gh/asset-urls` and `theme/legacy-names` went unlisted, along with the whole-file
  `@same-file LICENSE` pin. That last one is the exact blindness the mechanism exists to prevent.
- **Comments across the whole tree are cut to what states the problem and the reason, ~30–40% shorter.**
  The comments do not ship — jsmin and `build-css.sh` strip them — so this buys no bytes; it buys a
  reader who reaches the point. What went was narrative, rhetorical framing, restatement of the next
  line, and passages that merely re-told CLAUDE.md (now one-line pointers). What stayed is every
  defect, every measurement and every "do NOT" — those are the load-bearing half, and they set a floor
  well above the 50–70% cut that was aimed for. Verified mechanically that only comments changed: the
  built `cascade.css` is byte-identical (112 115 B), every JS token stream is identical under acorn,
  the Python AST minus docstrings is identical, and `npm run check` plus `jsmin-verify` are clean.

### Fixed
- **Dark mode: the selected row of an open dropdown failed WCAG AA at 4.21:1.** It painted accent text
  on `--fs-accent-soft` — a translucent tint of that same accent — and a tint drags the background
  toward the text and eats its own contrast, which is the one chip/badge rule this project writes down.
  Every dark-mode router showed it on every `<select>`, and the axe gate was green throughout: no
  gallery case rendered an OPEN dropdown with a value chosen, so the widget was invisible to the check.
  The row now sits on the opaque `--fs-panel2` with the accent carried by an inset rail, and the
  gallery renders the open state so the gate can see it. Found only because deleting a redundant doc
  (`docs/12`, which "covered" widgets in prose) forced its one real finding — the Combobox is missing
  from the gallery — into the gallery, where it is checkable.
- **The public styling guide told third-party app authors to break their own packages.**
  `docs/20` said `--warn-color-medium` "does not exist" and to rename it to `--warning-color-medium`.
  Exactly backwards: the theme exports `--warn-color-*` (and `--on-warn-color`), while
  `--warning-color-*` exists nowhere in the tree. `luci-app-podkop` reads `var(--warn-color-medium,
  orange)` and gets the themed amber today; following the guide would have dropped all seven of its
  declarations into the `orange` fallback. The lie was faithfully mirrored into the Russian copy.
- **Four docs instructed the reader to set `LUCI_MINIFY_JS:=0`**, which would triple the shipped JS.
  The Makefile deliberately leaves jsmin ON (it takes 127 KB to 47 KB, and uhttpd serves `/www` with no
  compression); what mangles modern CSS is csstidy, hence `LUCI_MINIFY_CSS:=0`. jsmin's real hazard —
  a regex literal after `return`/`=>` makes it swallow the file and exit **0** — is now stated where
  those docs used to give the wrong advice.
- **A closed MITM hole was still documented as open** (`docs/16`, L11: "install.sh silently disables TLS
  verification"). It has long been fixed — the installer pins `--proto-redir '=https'`, never disables
  verification even as a retry, and refuses to install unless the sha256 GitHub publishes for the asset
  matches. An audit doc that keeps a fixed finding open either sends the next reader chasing a ghost or
  convinces them the project is unsafe.
- **`docs/14` argued against the very fix `docs/15` describes.** Its teardown section said "not
  `Poll.stop()`"; the router does `queue.length = 0; Poll.stop(); Poll.start()` — which is what stopped
  the poller idling up to 5 s before its first tick. Two docs about adjacent things had drifted into
  contradiction.
- **Docs told you the login page needs no `sysauth.ut`, and that a theme should copy bootstrap's
  hidden-`<section>` login view.** Both are false and both were tried: without the theme's own
  `sysauth.ut` the generic template includes the header **without `blank_page`**, so the whole chrome is
  drawn around the login form with dead controls; and the bootstrap view pattern gives a blank page with
  no way to log in (the view bootstraps before a session exists, the RPC answers Access denied, `render()`
  never runs).
- **About forty source comments described code that no longer exists, and some of them described the
  opposite of what the code does.** Nothing a user can see, but a comment that lies is worse than no
  comment: the next person trusts it. The worst of them sat on the gates themselves. `jsmin-verify`'s
  header said "a **non-zero** exit code proves nothing" — backwards, and it negated the tool's whole
  reason to exist: jsmin corrupts a file *silently* and exits **0**, which is precisely why the token
  stream has to be compared. `install.sh` and `footstrap-selfupdate.sh` still explained that a release
  carries one `luci-i18n-footstrap-<lang>` package per language — the shape that broke Update on every
  router in the field (issue #6) and that 0.8.5 removed; `install.sh` then contradicted itself fifty
  lines later. `menu-footstrap-common.js` asserted in one paragraph that the shell widths are
  constants (`SIDEBAR_W = 224, RAIL_W = 68`) and in the next that they are read back from the CSS
  tokens — the first paragraph documented deleted code — and pointed at a function, `fitOne()`, that
  is nowhere in the tree. Thirteen more in `styles/theme/` named elements that were removed with the
  second renderer (`.fs-appearance-btn`, `.fs-top-logout`, a `<header>` no template emits) or claimed
  to override rules that `styles/base` has since **absorbed**; two stated the wrong specificity
  (`(0,3,1)` where the selector is `(0,4,0)`), and the dark canvas's chroma was written `.0165` in one
  file and `.0153` in another — converting `#1c2128` to OKLCH says `.0153`. Also fixed:
  `dev-sync.sh` still said the catalogue compiles in `Build/Compile` (it moved to `Build/Prepare`),
  `audit.py`'s docstring advertised a JS bracket check that was deliberately removed, and the
  uci-defaults marker comment said "drop the marker" where the code **writes** it.

### Security
- **Every release package is now signed with ed25519, and both the installer and the Update button
  refuse a package that does not carry our signature.** The sha256 the installer already checked
  cannot stand alone, and the reason is exact: GitHub *computes* the digest it publishes from the
  bytes that were uploaded. Anyone able to replace a release asset — a leaked write-scoped token is
  enough, no CI run involved — gets the digest recomputed for them, and the checksum then verifies
  the attacker's package. The signing key is a CI secret, is in no branch, and cannot be
  read back out of GitHub, so the same swap fails the signature: demonstrated end to end on the
  router with the real script (asset replaced, digest recomputed → sha256 passes, `ERR: BAD
  SIGNATURE`). `usign` is on every OpenWrt image (`base-files` depends on it), so this costs the
  theme no new runtime dependency, it covers apk and ipk with one mechanism, and — unlike trusting
  our key in `/etc/apk/keys` — it authorises nothing on the router beyond this one package. Both
  checks fail **closed**: a missing digest, a missing `.sig` asset or no `usign` on the box all
  refuse. A signature that is present and *wrong* is never overridable.
- **CI refuses to publish a release it cannot sign, and refuses a key the routers would reject.**
  The public half ships in the package and is embedded a second time in `install.sh` (which runs
  from `curl | sh`, before any package exists). A divergence between the two copies cannot be
  caught by any test — the installer would simply reject every release with `BAD SIGNATURE`, i.e.
  the failure would look exactly like the attack — so CI compares them on every run, and the
  release job re-verifies each freshly signed package against the key the router will actually use.

### Performance
- **A page load no longer spawns a CGI process to fetch an empty translation catalogue — 31 ms off
  every full load on an English router.** `<head>` loaded `admin/translations/<lang>` synchronously,
  and at `lang=en` that spent 31 ms (measured, five runs) to deliver **13 bytes** — `window.TR={};` —
  because there is no English catalogue to deliver: the msgids already are English. The process was
  the cost, not the data. The template now emits those 13 bytes inline when the language has no
  catalogue, and keeps the tag when it has one. The probe mirrors the server's own rule (`*.<lang>.lmo`
  in `/usr/lib/lua/luci/i18n`, which is what `load_catalog` globs), so a router that does ship an
  English catalogue still gets the tag; deciding by language name would have silently dropped it. It
  fails **open** — a throwing probe keeps the tag — because a missing catalogue makes every `_()`
  render English and report nothing. `defer` was rejected, not overlooked: `footer.ut` runs
  `L.require('menu-footstrap')` inline while the parser is still going, so a module's `_()` would race
  a deferred `window.TR` and lose silently.
- **The login page dropped its 17 copies of a 49-character `:has()` selector — 663 bytes of CSS.**
  Every rule keyed off `form:has(> .cbi-map input[name="luci_username"])`, on the assumption that the
  markup was stock LuCI's and therefore unnameable. It is ours: `sysauth.ut` renders that form, so it
  now carries `class="fs-login"`. The audit's stated blocker — that `ui.js` might re-render the login
  form for its session-expiry modal — was checked and is false: `ui.js` contains no `luci_username`
  and builds no login form at all, so nothing else ever matched those selectors. Computed styles on
  the live router are identical in light and dark (0 property diffs over every element of the page).

## [0.8.5] — 2026-07-14

### Changed
- **The layout toggle reads «Сбоку» / «Сверху» in Russian.**

### Fixed
- **The Update button installed a 6 KB translation catalogue instead of the theme.** v0.8.4 added a
  second package to the release (`luci-i18n-footstrap-ru`), and `footstrap-selfupdate.sh` — in every
  version already sitting on a router — picks the release asset with `grep -E '\.apk$' | head -1`.
  The GitHub API returns the asset list sorted **by name**, and `luci-i18n-footstrap-…` sorts before
  `luci-theme-footstrap-…`. So clicking Update installed the catalogue, reported success, left the
  theme on its old version and kept the badge asking for the same update — forever, because the
  script that picks the wrong asset is the one that never gets replaced. The script on a router
  cannot be fixed remotely: whatever we publish, it runs the picker it already has. So a release
  carries **one asset per format** again and the catalogue travels **inside the theme package**; CI
  fails the build unless `dist/` holds exactly one package per format. If your Update button gave
  you Russian but no new version, that is this bug — press it once more on 0.8.5 and it lands.
- **A third-party package's translation was overwriting the theme's own strings** — the layout
  toggle read "Максимум" on a Russian router. LuCI serves **one merged catalogue** to the client
  (`load_catalog()` reads every `*.<lang>.lmo` in `/usr/lib/lua/luci/i18n`, and a lookup returns the
  first archive that has the hash), so a msgid is a name shared with every `luci-app` on the box and
  readdir order decides who wins: somebody translates the msgid `Top` as "maximum" — right in a
  bandwidth dialog, nonsense on a layout switch. Every label in the Appearance popover now carries
  the `footstrap` message context, which makes the key ours alone. The chrome and login strings stay
  context-free on purpose (they inherit a correct translation from `luci-base` in the ~40 languages
  the theme ships no catalogue for), and so do System/Memory/Storage in the overview include — that
  one *matches* the stock section titles and must resolve exactly as `luci-mod-status` does.

## [0.8.4] — 2026-07-14

### Changed
- **`install.sh` now requires `jsonfilter` instead of falling back to grepping the API payload.**
  It is part of OpenWrt's base image and it is what reads the asset's sha256 — the only integrity
  check there is behind `--allow-untrusted` — so the fallback could only ever walk into the
  "no sha256 available — refusing to install" refusal anyway. Failing with one clear line beats
  failing three steps later with a security message.

### Fixed
- **The theme's own strings rendered in English on a translated LuCI — the release never carried
  the translation package.** `po/ru/footstrap.po` has been complete for releases, and CI already
  fails if a msgstr is empty, but no `.lmo` ever reached a router: the OpenWrt SDK built
  `luci-i18n-footstrap-ru`, the build job's `find` glob named only `luci-theme-footstrap-*`, and
  the language package was thrown away with the rest of `bin/`. Reported on a fully Russian LuCI
  (issue #6), where the Appearance popover read "Palette" / "Rounding" / "Cats" — and the layout
  toggle read **"Максимум"**, which is `luci-base`'s translation of the msgid "Top": LuCI serves
  ONE merged client catalogue (`load_catalog(lang, '/usr/lib/lua/luci/i18n')` reads every `.lmo`
  in the directory), so an unshipped catalogue does not fail — its msgids quietly resolve against
  somebody else's, or fall through to English. `install.sh` and the Appearance → Update button now
  install the language packages alongside the theme, and CI asserts BOTH packages by name: "the
  dist dir is non-empty" is exactly what let the missing catalogue ship for eight releases.
- **`install.sh` and the self-updater could have installed a 6 KB language pack in place of the
  theme.** Both picked the release asset by extension (`grep '\.apk$' | head -n1`), i.e. by
  whatever order GitHub happened to list the assets in. That was harmless while a release carried
  exactly one package; the moment the translation packages joined it, it became a coin flip. They
  now match on the package NAME (`/luci-theme-footstrap[-_]…`), and the two copies of that matcher
  are `@mirror`-pinned (`gh/asset-urls`) beside the `fetch()` and the host allowlist — the same
  forced duplication, made un-rottable for the same reason.
- **A language package is versioned with the theme it belongs to.** `luci.mk` versions them from
  `PKG_PO_VERSION`, which falls back to a git-or-mtime stamp — and the SDK build has no `.git`, so
  every CI run would have stamped them `0.<yymmdd>.<secs>`: a version unrelated to the release, and
  a different one on every rebuild of the same tag.

## [0.8.3] — 2026-07-14

### Added
- **CI compile-checks the ucode templates.** They had no parser anywhere: `luci.mk` copies them
  to the router verbatim, so a stray brace in `header.ut` built green, released, and then every
  user's LuCI silently fell back to a different theme. CI now builds `ucode` from a pinned
  upstream commit — the same discipline `jsmin.c` already gets, and for the same reason — and
  runs LuCI's own `ucode -T -c` over every `.ut`.
- **CI validates the rpcd ACL as JSON.** rpcd skips a file it cannot parse and says nothing, so a
  trailing comma there would have taken the update badge and the Update button away from every
  user with no other symptom.
- **The OpenWrt SDK is checksummed.** Two *linters* were pinned by commit and sha256 while the
  toolchain that actually builds the released package arrived on trust; its published
  `sha256sums` is now checked, and the download pins https across redirects.

### Changed
- **`build-css.sh` checks the file it actually writes, and refuses one that is too small.** The
  brace/rule-count check ran on the squeeze's *input* — while the squeeze is the pass most able
  to corrupt a stylesheet, being the one that tracks strings, joins lines and drops the last
  `;` — and the only gate on the finished file was an upper size bound, so every way of
  producing a *truncated* `cascade.css` passed silently. The rule count must now survive the
  squeeze unchanged, and the sheet has a floor as well as a ceiling.
- **A tag whose changelog section is missing now fails the release.** `release-notes.sh` warned
  to stderr and exited 0, publishing a release page reading "See the CHANGELOG" for a version
  the changelog had never heard of — precisely the mistake the "never tag first" rule exists to
  prevent, made permanent and public. The Russian mirror is required too.
- The installer's failure modal builds its message as a text node rather than through
  `innerHTML`: `luci.js` assigns a *bare string* child via `innerHTML` and only text-nodes an
  array, and what lands there is raw `apk`/`opkg` stderr — the one string in this theme that
  neither the theme nor LuCI composed.
- `tools/fs-orphans.mjs` no longer reports the `fs-fit` *module* as an unstyled class. A
  permanent false "NEW" line in a report is how a report teaches you to stop reading it.
- **`audit.py` reported the wrong line for every finding it has ever printed.** Stripping a
  comment deleted its newlines too, and the line numbers are derived from that stripped copy —
  so each `file:line` was shifted up by however many comment lines sat above the rule. In a tree
  where the comments outweigh the code that is a large shift: the focus block it called
  `30-forms.css:336` really lives at `:353`. A finding that points at the wrong line is a finding
  you go and "fix" in the wrong rule.

### Fixed
- **The ACE editor apps embed (SSClash, and any other app shipping ace.js) rendered as a black
  rectangle with no text, spilling out of the layout.** The SPA router used to DELETE every
  `<style>` a view had injected into `<head>` when navigating away — the right answer for the
  file manager's blob (see below), the wrong one for CSS the injector cannot put back. ACE
  imports `ace_editor.css` (14 KB: the absolutely-positioned layers, the gutter, the line boxes)
  once per DOCUMENT, at module eval, so a re-render never re-injects it, while its theme and mode
  sheets — loaded per editor — do come back. Measured on the router: open SSClash → Configuration,
  SPA-nav to Log and back, and the theme repaints the editor black while its structure never
  returns; the unpositioned layers blow the page out to 2 007 346 px tall. Deleting CSS was
  silently one-way, so the router no longer deletes any: a sheet that can only match its own app's
  widgets (`.ace_*`, the stock overview's `.cpu-status-view-mode-entry`) is inert on every other
  page and now simply stays, and SPA nav through those apps keeps working.
- **Apps that ship dark styles were rendering their LIGHT ones on a dark page.** An app has to
  guess whether the theme is dark, and a survey of the LuCI ecosystem found three dialects for
  asking: `data-theme="dark"` on `:root` (`luci-app-justclash` keys 21 rules off it),
  Bootstrap's `data-bs-theme` (`luci-app-ssclash` reads it first), and the luminance of the body
  background (OpenClash, passwall, and ssclash's fallback). The theme stamped only its own
  `data-darkmode`, so justclash's dark rules were all dead. It now stamps all three names for the
  same fact — `data-darkmode` stays the one the theme's own CSS reads, the other two are outbound
  compatibility like the `--*-color-*` export tier, and `tools/axes.mjs` fails the build if a
  `styles/` rule ever reads them or if the pre-paint template and the live applier drift apart.
- **The body background is now provably opaque, because that is what every dark-mode sniffer
  reads.** OpenClash, passwall and ssclash all decide light-vs-dark from the luminance of
  `getComputedStyle(document.body).backgroundColor` — and OpenClash's regex does not even match
  `rgba(0, 0, 0, 0)`, so a transparent body makes it conclude "light" and repaint a dark page in
  its light palette (it then writes `data-darkmode` onto our `:root` itself). Moving the page
  colour onto `:root` or fading it with an alpha would do exactly that, silently, so
  `tools/export-tier.mjs` now proves the body background is opaque and on the correct side of the
  luminance midpoint across the whole palette × mode × tint matrix.
- **An app that re-injects its CSS on every render no longer stacks copies of it.**
  `luci-app-podkop` appends a 4 KB `<style>` to `<head>` from its `render()` with no guard, and
  `luci-app-mosdns` re-appends three CodeMirror `<link>`s the same way; with the sweep gone, every
  SPA re-visit left another copy behind. Dropping a byte-identical duplicate is the one deletion
  that cannot break anyone — the rules do not go away, so a library's "already imported?" check
  still finds its sheet — and it is now the only one the router performs.
- **A view's CSS still cannot follow you to the next page — and that now includes a `<link>`.**
  `luci-app-banip` and `luci-app-adblock` append `<link rel=stylesheet href=…/custom.css>` to
  `<head>` at module eval, and that file styles `.cbi-input-text` / `.cbi-input-select` — stock
  widgets, on every page, unlayered. The old sweep only ever looked at `<style>`, so this leaked
  silently. What replaces the sweep is a test, not a list: a sheet is *invasive* if it can paint a
  page that is not its own. That means a bare selector (`h4`, `svg text`, `div > label + select`,
  `:root { color-scheme: … }`), or a selector made ENTIRELY of names the theme itself styles, with
  nothing of the app's own to pin it to the app's markup. Both shapes match stock widgets on every
  page, and being unlayered they outrank every cascade layer. The universe of names is read back
  from `cascade.css` at runtime, so it tracks the theme instead of drifting from it. A document
  carrying such a sheet is spent: the next navigation falls back to a REAL page load, which is what
  stock LuCI does on every link anyway.
  The two exemptions are what keep this from taxing the innocent, and both were measured against
  real apps: a stock class **pinned** by a name of the app's own (`#cbi-podkop-section >
  .cbi-section-remove`, `.bandix-table th.sortable.active`) cannot match without that app's markup —
  though a `:not()` argument is not a pin, which is exactly why `luci-app-filemanager`'s
  `.cbi-button-save:not(.custom-save-button)` still counts; and a bare selector declaring nothing but
  custom properties the theme never reads (`:root { --app-temp-status-temp: … }`) has nothing to
  paint with. Checked against the eight apps installed on the dev router: ACE/ssclash, podkop, the
  overview's CPU include and the hex editor keep SPA navigation, while `luci-app-filemanager`
  (`.cbi-button-save`), stock `luci-app-openvpn` (`h4 { white-space: nowrap }`), `luci-app-bandix`
  (`.error`), `luci-app-wrtbwmon` (`div > label + select`) and `luci-app-temp-status`
  (`svg text { fill }`) take the full load. Save/Apply/Reset are all still present on System after
  visiting the file manager. Measured at 0.3 ms per navigation.
- **Two fast clicks could leave you on one page while looking at another — and leave its poller
  running forever.** On a FIRST visit to a page the SPA router's `require()` *is* the render, so
  it cannot be cancelled: click Firewall (uncached — its module plus its `load()` RPCs, seconds
  on a slow link), click Wireless 100 ms later, and the router flushes the poll queue *before*
  Firewall's poller is ever added. Firewall then paints into the `#view` that now belongs to
  Wireless and registers a poller the flush can no longer catch. Reproduced on the live router
  with 1.2 s of added latency: the URL, the title, the menu and `body[data-page]` all said
  System while the Firewall's zone editor sat on screen. A superseded first render is now
  detected and undone — the current page is re-rendered, which is also what kills the orphaned
  poller.
- **Clicking the page you are already on no longer kills the Back button.** The router pushed a
  history entry unconditionally, so a click on the active menu item added a duplicate; Back then
  fired `popstate`, found the path unchanged, and correctly did nothing — once per stray click.
  A re-navigation to the current URL now replaces its entry, as a full page load does.
- **The Update button could hang until the router was rebooted.** A worker killed mid-`apk add`
  (an OOM on a 128 MB box, and apk is the memory-hungry part) left `status=RUNNING` and its
  staged copy behind forever, and a pre-check in front of the lock answered `RUNNING` to every
  later click — the client polled its full 300 s and reported "timed out waiting for the
  installer", permanently. Worse, the stale-lock reclaim written for exactly that case could
  never run, because the pre-check returned first. The atomic `mkdir` lock is now the only thing
  that decides, which is what it was always for.
- **The keyboard and the screen reader can follow a navigation again.** Every SPA nav rebuilds
  the menu, so the `<a>` the user had just activated with Enter was removed from the document
  and focus fell back to `<body>` — the next Tab restarted at the skip link — while nothing
  announced that the page had changed at all. Focus now moves to `<main>` (which already carried
  `tabindex="-1"` for the skip link) and the new page title is spoken through a polite live
  region.
- **The document `<h1>` was not in the accessibility tree at all.** It was hidden with the
  `hidden` attribute, i.e. `display: none`, which removes an element for assistive tech as
  thoroughly as it does for the eye — so the heading outline the `<h1>` was added to repair
  still began at the views' `<h2>`, and the router's title sync was updating a node nothing
  could read. It is now clipped (`.fs-sr`), the same technique the skip link already uses.
  Verified against Chrome's ARIA snapshot on the live router.
- **The menu never said "you are here".** The active leaf and the active section tab carried a
  CSS class and nothing else; they now carry `aria-current="page"`. The JS-generated icons and
  chevrons carry `aria-hidden="true"`, like every SVG in the templates.
- **A Lua-CBI form showed no red border on an invalid field.** `styles/base` does declare one for
  `.cbi-value-error input`, but the theme's `input { border: 1px solid … }` shorthand in a later
  layer wipes a longhand out regardless of specificity — so the field rendered plain grey. The
  modern `.cbi-input-invalid` path was fine; only `luci-compat`, i.e. every third-party app still
  on the Lua CBI, had lost the cue. Probed, not reasoned: grey `#d0d7de` before, danger red after.
- **Four input types rendered as stock white 3px-radius boxes** next to themed fields in the same
  form: `color`, `datetime-local`, `month` and `week` were missing from the theme's type list, and
  a missing type does not fall back to "unstyled" — it falls back to `base`.

### Security
- **The self-updater installed without checking the sha256 whenever it could not find one.** The
  check was `if [ -n "$digest" ]`, with no `else`: GitHub renaming the field, the `jsonfilter`
  predicate ceasing to resolve, or `jsonfilter` being absent all left the digest empty — and the
  package was then installed with `--allow-untrusted` and no integrity check whatsoever, while
  reporting success. Half of a two-link trust chain cannot be optional; a missing digest is now
  a refusal. `install.sh` refuses too (`FOOTSTRAP_ALLOW_UNVERIFIED=1` overrides, deliberately by
  hand).
- **`__run`, the privileged worker entrypoint, was reachable over RPC.** rpcd's `file.exec` ACL
  matches the command *path* — `params` are free — so any session holding the ACL could invoke
  the self-update script with `__run` directly, which ran the install in the foreground and
  **without taking the lock**: two concurrent `apk add` runs on the same package, the exact race
  the lock exists to stop, with rpcd killing one of them at its 30 s timeout, possibly
  mid-install. It now runs only when invoked as the staged worker copy.
- **The dynamic loader was left to the caller.** rpcd also hands the exec'd process an
  environment the caller controls: `PATH` was pinned, but `LD_PRELOAD`/`LD_LIBRARY_PATH` on
  `/bin/sh` are arbitrary code as root for anyone holding this ACL, and the proxy variables
  would have redirected the fetch. All of them are unset.
- **The release token is no longer handed to every pull request.** `permissions: contents: write`
  was workflow-wide, so it was in reach of the `npm ci` in the lint job — i.e. of the lifecycle
  scripts of every dev dependency — on a `pull_request` run. Only the release job declares it now.

## [0.8.2] — 2026-07-13

### Changed
- **The licensing position is written down, in the READMEs and in the Makefile.** The theme is
  Apache-2.0 and that is **not** a free choice: `styles/base/` began as a fork of
  luci-theme-bootstrap's `cascade.css`, the ucode templates derive from LuCI's own, and several JS
  helpers are copied from LuCI verbatim — all Apache-2.0, whose notices have to travel with it. (GPLv2
  is not even available: Apache-2.0's patent and indemnity clauses are additional restrictions GPLv2
  forbids. GPLv3 would be legal but would cost the theme its place in the LuCI feed and make
  firmware vendors avoid it, for a copyleft that buys little on code a browser is handed as source.)
  The bundled fonts are **not** covered by it — they are SIL OFL 1.1, and now say so.

### Fixed
- **The bundled webfonts were being redistributed without their licence.** Manrope and JetBrains Mono
  are SIL Open Font License 1.1, and OFL §2 requires every copy of the Font Software to carry the
  copyright notice **and** the licence text. The theme shipped nine `.woff2` files and neither — and
  it could not have carried them inside the fonts, because these are unicode-range subsets and the
  subsetter strips the licence out of the font's own name table (verified: the copyright survived, the
  licence field did not). `fonts/OFL.txt` now travels with them to the router.
- **The package's licence metadata pointed at nothing, and now ships what it declares.**
  `PKG_LICENSE_FILES` resolves against `$(PKG_BUILD_DIR)`, which `luci.mk` fills with only
  `src/ luasrc/ htdocs/ root/ ucode/ po/` — and CI rsyncs only the package directory into the SDK, so
  the repo-root `LICENSE` was reachable from neither. `Build/Prepare` copies it in, and `PKG_LICENSE`
  is now the honest `Apache-2.0 OFL-1.1`: the theme really does carry two bodies of work. The two
  copies of the Apache text (repo root, for GitHub; package, for the build) are pinned byte-identical
  by `npm run mirror`.
- **A view's injected CSS no longer follows you to every page you visit afterwards.** A view may inject
  a `<style>` into `<head>` when it renders — `luci-app-filemanager` does — and on a full page load
  that stylesheet dies with the document, so it only ever affects the page that asked for it. SPA
  navigation never reloads, so it stayed in `<head>` forever. That is not cosmetic: the file manager's
  blob carries `.cbi-button-apply, .cbi-button-reset, .cbi-button-save { display: none !important }`
  (it hides the stock buttons because it has its own), and being **unlayered** with `!important` it
  outranks every cascade layer. Measured on the router: open the file manager once, then go to
  System → **Save and Reset are gone**, and stay gone until a hard reload — every config page you touch
  afterwards is unsavable. The router now sweeps them on navigation, exactly as it already sweeps the
  outgoing view's pollers, stray `setInterval`s and open modals: the document is put back into the
  state a fresh page load would leave it in. The shell's own server-emitted `<style>` is marked
  `data-fs-shell` and kept — the two are told apart, not guessed at. Verified: a re-visit to the file
  manager now renders byte-for-byte identically to a full page load of it.

## [0.8.1] — 2026-07-13

### Added
- **A gate for the one duplication that cannot be pinned: the Appearance axes.** Every axis is
  implemented twice — `head.ut` stamps `:root` before the first paint (inline, before the module
  loader exists) and `menu-footstrap-common.js` applies it live — and neither copy can go. They
  cannot be byte-identical either, so `@mirror` cannot hold them. `tools/axes.mjs` (`npm run axes`)
  holds the **contract** instead, and derives it *from the JS* rather than restating it: the
  localStorage keys, the `:root` attributes, the custom properties, the 1–360 ranges, the rounding
  default (which `head.ut` cannot read from the CSS token — it runs before the stylesheet), and the
  load-bearing ordering rule, *set the custom property before the attribute*. That rule is why the
  gate exists: it is a one-line fix that would be made in the popover and forgotten in the template,
  and its only symptom is a single wrong frame on reload — which nobody reports and nothing else
  catches.
- **`@mirror` exists now — it was documented but never built.** `CLAUDE.md` described a mechanism in
  detail ("there is no numeric budget… tag every copy, the tool enforces byte-identity, an unpinned
  duplicate is a hard failure") and listed the groups it had supposedly pinned. None of it was real:
  `tools/css-dup.mjs` held a `BUDGET = 2` and its own failure message told you to *raise the budget*,
  there was not one `@mirror` tag in the tree, and the workflow described the check a third way. The
  project's argument was right and its tool was not, so the tool now matches: `tools/mirror.mjs`
  (`npm run mirror`) holds every pinned copy byte-identical, `css-dup` fails on an *unpinned*
  duplicate, and the budget is gone. It covers **shell as well as CSS** — see below.

### Changed
- **Save and Reset in the page action bar carry a tint, and the hover cue is now visible.** A
  transparent button beside the solid Save & Apply read as disabled rather than as secondary. Both now take the same step of the
  role ladder — `-soft` at rest, `-fill` on hover — Save off the accent role and Reset off danger,
  which it already declared on hover. Their labels are `--fs-text` and **not** the role colour: text of
  colour C on a translucent tint of C is the mistake this project documents having learned the hard
  way, and axe measured it immediately (accent on accent-soft: 4.25:1, an AA failure). The fill and the
  border carry the role; the label only has to be legible.
- **The hover lift flips direction per mode, and that is a WCAG fix.** `filter`
  recolours an element's *text* as well as its fill, and a light-mode solid button is a saturated fill
  carrying WHITE ink — which cannot get any brighter. Brightening it only closes the gap: on
  `--fs-accent` the white ink measures 5.19:1 at rest, the old `brightness(1.08)` already dropped it to
  4.59:1, and the lift that would actually be *visible* (1.15) dropped it to **4.08:1 — a failure
  introduced by hovering**. Measured from the rendered pixels, not computed. So light mode now darkens
  (0.90 → 6.16:1: a bigger cue *and* better contrast) and dark mode, where the fill is light and the
  ink dark, brightens (1.15 → ~8:1). Both say the same thing: the button moves away from the page.
- **`install.sh` and `footstrap-selfupdate.sh` are pinned mirrors of each other where they must be.**
  They cannot share a file — the installer is `curl | sh` and runs *before* the package that would
  hold the library exists — yet both must fetch over a verified channel, pin the asset host and check
  the sha256. That duplication had **already drifted**: the two `fetch()`s had different backend
  orders, one gave its first-choice tool (`uclient-fetch`, on OpenWrt) *no timeout at all*, and one
  was missing the https redirect pin on its `wget` path. Nothing said a word, precisely because a
  diverged copy stops looking like a duplicate. They are byte-identical now and `@mirror`-pinned, so
  they cannot drift again.
- **The upstream commit the borrowed build tools are pinned to lives in one file.** `jsmin.c` (which
  CI compiles and runs as the gate proving our shipped JS is safe) and `i18n-scan.pl` (which decides
  whether the translations are complete) were pinned to the same SHA in two places, each with a
  comment saying "bump them together", and nothing holding them together. Both now source
  `luci-upstream.pin`.
- **The Tint and Accent axes are one function.** They were forty near-identical lines apart — same
  1–360 validation, same "0 is off", same clamp, and the same load-bearing ordering rule (set the
  custom property *before* the attribute, or a fresh load paints one frame with the previous hue).
  That rule is exactly what gets fixed in one copy and not the other. The other seven Appearance axes
  are deliberately left alone: each has a real quirk a table would need an option for.
- **The two gallery gates share one harness.** `a11y-gallery.mjs` and `export-tier.mjs` each carried
  their own copy of "build the CSS, serve the gallery, stamp the Appearance axes onto `:root`" — and
  that last part was a *fourth and fifth* copy of rules that also live in the theme JS and in
  `head.ut`. A gate that keeps testing an old shape keeps passing, which is worse than no gate.
- **`dev-sync.sh` deploys the resource JS by glob, not by name.** It listed four files individually,
  so a fifth would ship in the package (luci.mk copies `htdocs/` wholesale) and silently never reach
  the dev router — and be tested for the first time after a release. The deploy skill had the same
  bug in a worse form: it knew how to map `root/*` to the router but its file discovery never handed
  it one, so editing the self-update backend or its ACL and deploying did **nothing**, quietly.
- **`fs-fit.js` actually owns the frame coalescing now, as the docs always claimed.** It exported
  `schedule()` (which runs *every* fitter) but no way to batch a single callback, so three callers
  had hand-rolled the identical five lines; two more had hand-rolled the same mutation filter. Both
  are shared primitives now (`fit.frame`, `fit.touches`). The dropdown clamp keeps its own per-`<li>`
  rAF handle — it needs to *cancel* a pending measure, which a shared one-flag coalescer cannot
  express.
- **The README described a product that no longer exists.** It offered "two layouts
  (`FootstrapSidebar` / `FootstrapOnTop`) switched in LuCI's settings" and "three palettes" including
  one that is now a separate wallpaper axis. There is one theme entry; layout, palette, wallpaper,
  tint, accent, rounding and submenu behaviour are all browser preferences in the Appearance popover,
  and none of them was documented. The self-update was not mentioned at all.
- **The viewport edge gap both hand-placed popups obey is one constant.** The Appearance popover and
  the menu's dropdown clamp each wrote their own `8`.
- **The documentation described a codebase that had moved on.** A sweep of every checkable claim in
  `CLAUDE.md`, the READMEs, `docs/`, the skills and the code comments found ~40 that were false. The
  load-bearing ones: the sidebar override's specificity was stated as `0,3,0` under a `768px` media
  query (it is `0,4,0` under `521px` + `:not([data-narrow])` — the `0,3,0` predates the `:not()`);
  nine comments pointed at `theme/20-shell-sidebar.css`, a file that does not exist; the CSS build's
  own `FS_CSS_BUDGET` was documented as 124 KB in two places and is 115 KB; CI's font budget was
  documented as 100 KB and is 70 KB (the doc's number would have let 33 KB of font drift in
  unnoticed); the JS comment/minify figures were ~2× stale; and several comments still described the
  table card stack as a container query that measurement replaced. (`docs/16` and `docs/18` are dated
  audit snapshots and are left as history, not rewritten.) A comment that lies is worse than no
  comment.
- **The shell's geometry is three tokens instead of six copies of three numbers.** `--fs-sidebar-w`,
  `--fs-rail-w` and `--fs-content-min` now live in `02-tokens.css`; the stylesheet lays the sidebar out
  from them and `menu-footstrap-common.js` reads them back to decide whether what is left for the
  content is still readable. The JS used to carry its own `SIDEBAR_W = 224, RAIL_W = 68,
  CONTENT_MIN = 500` against bare literals in the CSS, so narrowing the rail in the stylesheet would
  have left the measurement subtracting the old width with nothing in the build to notice — and
  `20-shell.css` even cited a `--fs-content-min` token that did not exist.
- **The package declares its own maintainer and homepage.** Without `LUCI_MAINTAINER`/`LUCI_URL`,
  `luci.mk` defaulted them and the built package claimed to be maintained by the OpenWrt LuCI
  community. The repository also gained the `LICENSE` text it had never carried, though the package
  deliberately does **not** set `PKG_LICENSE_FILES`: that resolves against the build directory, which
  `luci.mk` fills with only `src/ luasrc/ htdocs/ root/ ucode/ po/` — pointing the metadata at a file
  the build tree does not have would be worse than not pointing at one.
- **The linters were only enforcing the rules somebody remembered to list.** `eslint.config.mjs` never
  extended `eslint:recommended`, so `no-dupe-keys`, `no-unreachable`, `no-duplicate-case`,
  `no-prototype-builtins`, `getter-return`, `no-async-promise-executor` and about thirty other free
  correctness rules were simply off; stylelint was missing the value-grammar check
  (`declaration-property-value-no-unknown`), which is the only thing that can catch a declaration that
  is invalid at computed-value time and therefore vanishes in *silence* — the exact failure mode the
  `--*-rgb` component bridges were torn out for. Both sets found **zero** violations in the current
  tree, so they cost nothing today and catch the next mistake for free.

### Fixed
- **Any view using `<a href="#">` for its own controls had its state wiped on every click** (issue #3,
  `luci-app-filemanager`). Chrome fires `popstate` for a same-document *fragment* navigation, so
  clicking such a link inside a view arrived at the SPA router as if the user had pressed Back. The
  router then re-ran the navigation for the path already on screen, which re-instantiates the view —
  undoing whatever the click had just done, one turn of the event loop later. The file manager's tab
  strip is four `<a href="#">` links whose handler does not `preventDefault`, so switching to Editor,
  Settings or Help switched *and instantly reverted*, and the app was unusable. Traced on the router:
  `popstate` → `#view` receives a brand-new container. The two "Failed to display the file list"
  errors in that report are the same bug from the other side — each surprise re-render restarts the
  app's own `render()`, whose file list races the DOM insertion it depends on. A fragment change is
  not a navigation: the router now compares the *path* and stays out of the way when only the
  fragment moved. Back/forward across real paths still SPA-navigate, with zero full page loads.
- **The login page carried the whole chrome — sidebar, menu and footer — around a form whose only
  control is a password field.** The theme shipped no `sysauth.ut`, so LuCI fell back to its generic
  one, which includes the header *without* `blank_page` (luci-theme-bootstrap ships its own and does
  not have this problem). The theme has one now. It is deliberately **not** a copy of bootstrap's:
  that one hides the form in a `<section hidden>` and reveals it from a view module, and this theme
  tried exactly that once and got a blank page with no way to log in — the view runs before a session
  exists, its RPCs answer "Access denied", the promise rejects and `render()` never runs. The form is
  rendered by the server, so it works with JS disabled and cannot be broken by a rejected promise.
- **The login page ignored the Cats wallpaper.** Dark mode, palette and tint all reached it (they land
  on `body`), but the wallpaper is painted on `.fs-shell`, which a chrome-less page does not have — so
  the one screen you see before anything else was the one screen that did not match the theme.
- **A data table with no `id` lost its cell padding, its mono face and its row hover.** `[id]` and
  `.fs-dt` are two names for "this is a data table, not a key/value include", and they had been written
  as two selector lists at *different* weights — `.cbi-section .table[id] .td` is (0,4,0) but
  `table.fs-dt .td` is only (0,2,1), which loses to the key/value default at (0,3,0). A table that had
  an id was fine; one identified only by the JS tag kept the key/value padding (`10px 16px 10px 0` —
  flush left, right for a label column and wrong for a data cell). Live on the router: **Status →
  Routing** sat every cell hard against the table's left edge. Both names are one `:is([id], .fs-dt)`
  now and cannot drift apart again.
- **Typing in an open dropdown now jumps to the matching option, as a native `<select>` does.** Open
  Country Code, type "ru", and a native select highlights "RU - Russian Federation"; it is
  how anyone picks one of 248 entries. This theme replaces native selects with a styled `ui.Dropdown`
  (a native popup cannot be styled), and `ui.Dropdown` has **no letter search at all** — bootstrap only
  appears to have one because it leaves that field as a real `<select>`. Type-ahead is implemented for
  every `.cbi-dropdown`, including the ones LuCI renders itself: the buffer resets after a pause,
  repeating one letter cycles through the items that start with it, and the label is matched before the
  value, so both "ru" and "russ" find it. Enter commits, exactly as before.
- **The footer's credit line sat hard left.** `text-align: center` could not centre it: base made the
  footer a flex row with `justify-content: space-between` — a leftover from a two-column footer — and
  with the single `<span>` this theme emits, space-between parks it at the start.
- **"Refresh Channels" (Status → Channel Analysis) sat flush against the section below it**, reading as
  part of that card rather than as a page-level action. `.cbi-title-buttons` had no bottom margin.
- **The Appearance popover's "Submenus" control ignored the layout toggle.** The accordion switch is
  meaningless in the top layout (its sections are hover dropdowns, already exclusive), and it was
  left out with an `if (currentLayout() !== 'top')` around the group that builds it. But the popover
  is built ONCE, in `init()` — so that branch froze the control to whatever layout the *page loaded
  in*: switch to the top bar and it stayed on screen, load in the top bar and switch to the sidebar
  and it never appeared. It is always built now and hidden by CSS on `:root[data-layout="top"]`,
  which is the theme's own rule — toggling the layout re-renders nothing, CSS morphs the chrome — so
  it is correct on load, on toggle, and with no JS state at all.
- **In a window ~768–779 px wide the menu and the stylesheet disagreed about what the chrome was.**
  The CSS had moved off the 768 px breakpoint long ago: the sidebar yields when the *content* column
  would fall below its minimum, measured from the sidebar's real cut (`data-narrow`). `flyoutMode()`
  in the menu JS was still asking `matchMedia('(max-width: 767px)')`, and its comment pointed at a
  file that no longer exists. Measured on the live router at 770 and 775 px: the chrome painted as a
  full-width bar while the menu still believed it was a vertical accordion, so a section opened
  unfolded *inside* the bar, click-outside and Escape did not close it, and the dropdown edge-clamp
  refused to place it. Worse, nothing watched `data-narrow` at all, so dragging a window across the
  boundary ran no transition handler. Both now read the one attribute that decides.
- **Column weights (`col-1`…`col-10`) never reached a table that carded above the phone tier** — the
  other half of the split card contract. They are unguarded now, and that is not a workaround: `flex`
  is inert on anything that is not a flex item, and a cell becomes one exactly when its table cards,
  by *either* mechanism. So one copy replaces twenty rules under two guards, the config table gets
  its weights for the first time (it cards at a 960 px *container*, i.e. possibly on a 1200 px
  desktop), and the stylesheet got 512 bytes smaller. Verified on the router: the package list's
  cells went from `flex: 0 1 auto` to `1 1 30px` / `2 2 60px` / `10 10 300px`.
- **`cssdiff.py` could have blanked the dev router's theme selection.** It switches
  `luci.main.mediaurlbase` and restores it in a `finally`, but read the original with no fallback —
  so a failed `ssh` made it the empty string and the restore then ran `uci set
  luci.main.mediaurlbase=`. Its two sibling tools both default to bootstrap there; this one did not.
  It now refuses to switch the theme at all if it cannot read the value needed to switch back.
- **`preview.py --layout footstrap-top` screenshotted a broken UI.** It pointed the router's
  `mediaurlbase` at `/luci-static/footstrap-top`, a path the rest of the repo actively deletes. The
  layout is a client preference; it is set in the browser now, and the choices are `sidebar` / `top`.
- **`install.sh` left the LuCI module cache behind**, dropping only the index cache — and a stale
  module cache right after installing a package that replaces the theme's JS is the one case where it
  actually bites.
- **The data-table tagger and its own mutation filter used different selectors.** The tagger asked for
  `table.table` while the filter beside it carries a comment explaining why it must not. Every
  `.table` stock LuCI emits really is a `<table>`, so it cost nothing *here* — but that is luck, and
  the coverage rule is that a third-party `luci-app-*` renders what stock never does. One selector.
- **The self-update worked only on routers that happened to have `curl` installed.** `curl` is not in
  OpenWrt's default package set — the base image ships `uclient-fetch` — so on a stock router the
  Appearance update badge and the one-click Update button both died with the misleading
  `ERR: cannot reach the GitHub release API`. Reproduced on the dev router by moving `/usr/bin/curl`
  aside. The script now falls back to `uclient-fetch`, exactly as `install.sh` already did, so the
  theme still depends on nothing but `luci-base`.
- **Installing or updating the theme no longer logs every LuCI user out.** `postinst` ran
  `/etc/init.d/rpcd restart`, and rpcd keeps its sessions in memory. `reload` (SIGHUP) re-reads
  `/usr/share/rpcd/acl.d/*`, which is the only thing this package needs from rpcd — verified on a
  live router: removing our ACL file and reloading flips `session access` for the self-update script
  from `true` to `false`, and a session created before a `reload` survives it while dying across a
  `restart`. The "you have been logged out, sign in again" screen the updater used to show existed
  only to explain a logout the package inflicted on itself.
- **A data table stacked into cards above the phone breakpoint rendered columns that should have been
  dropped, and ignored its column weights.** The stack is *measured* (`fs-select.js`), so it fires at
  any width, but three halves of the same contract — the table's own `display: block`, the
  `.hide-xs`/`.hide-sm` columns stock LuCI drops, and the `.col-N` weights — lived only inside
  `@media (max-width: 767px)`. In the sidebar layout the content column is `viewport − 224 − 56`, so
  between roughly 768 and 860 px it is already below the "too cramped to be a table" floor while the
  media query has switched off. Measured on the live router at 790/820/850 px: the leases table
  stacked while still `display: table` (keeping the intrinsic min-width that `display: block` exists
  to prevent), and the wireless association list rendered **all five** of its `.hide-xs` cells. Those
  rules now key off the `.fs-stacked` class, where the stack is actually decided.
- **A future colourway would have painted success text with the *danger* ink.** `.cbi-tooltip.success`
  read `--fs-on-danger`. Nothing could see it, because every shipped palette happens to give all four
  inks the same value — `cssdiff` found zero diffs, `audit.py` saw a defined variable and axe measured
  the right contrast. Proven live by forcing `--fs-on-danger` red: the success tooltip turned red, and
  `--fs-on-good` had no effect on it at all.
- **`build-css.sh` could silently corrupt a CSS string.** The final "drop the last `;` of a block" pass
  was a `sed 's/;}/}/g'` bolted onto the string-aware awk, and sed cannot see strings: `content: ";}"`
  came out as `content: "}"`, and a data-URI containing `;}` was mangled the same way. Both reproduced.
  The squeeze now happens inside the scanner that already tracks quoting; the output on the current
  tree is byte-identical, so nothing shipped changes.
- **Installing footstrap could rewrite the active theme of a router running somebody else's theme.**
  The "does the active theme actually exist on disk?" guard in `uci-defaults` ran against whatever
  theme was current, not against ours — so a third-party theme whose ucode template directory is not
  named after its media basename could be quietly replaced with bootstrap. It is scoped to
  `/luci-static/footstrap*` now: repair what we ship, leave the rest of the router alone.
- **The installer told new users to pick theme entries that no longer exist** (`FootstrapSidebar` /
  `FootstrapOnTop`). There is one `Footstrap` entry; layout is a per-browser toggle in Appearance.

### Security
- **`install.sh` no longer disables TLS certificate verification.** The installer is piped from the
  internet into `sh` as root, and it retried every download with `--no-check-certificate` (or
  `curl -k`) after *any* failure of the verified attempt — which includes a man-in-the-middle
  presenting a bogus certificate. Whatever came back was then installed as a root package. The
  "install the CA bundle" hint it prints was therefore unreachable in the one case it was written
  for. `ca-bundle` is in OpenWrt's `DEFAULT_PACKAGES`, so the insecure path bought nothing on a
  stock router and silently disarmed the check on a broken one.
- **The theme package is now verified against the sha256 GitHub publishes for it, in both the
  installer and the self-updater.** Both install with `apk add --allow-untrusted`, i.e. with no
  package signature to fall back on, so the release API's per-asset `digest` is the only integrity
  check there is — and neither script was reading it. A mismatch now refuses the install. It rides
  the same TLS channel as the URL, so it does not defend against a compromised `api.github.com`;
  what it does defend against is a truncated or tampered download from the asset CDN, which is a
  different host.
- **The asset host is pinned, and the redirect scheme is pinned on the backends that can express it.**
  The download URL is read out of an API response and handed to `apk add` as root; it is now required
  to be a GitHub host. `curl` additionally gets `--proto '=https' --proto-redir '=https'`, so it will
  not follow a redirect to plain `http://` on the way to the asset CDN. **`uclient-fetch` — the
  first-choice backend, and the one a stock OpenWrt router actually has — has no equivalent flag**, so
  on that path the guards are the host allowlist and the sha256, not a scheme pin.
- **`install.sh` downloads into `mktemp -d`, not a predictable `/tmp/footstrap-install`.** `/tmp` is
  1777, so any local unprivileged process could pre-create that name as a symlink and have root
  write the package through it to a file of its choosing (CWE-377) — the same race
  `footstrap-selfupdate.sh` already documents six lines of reasoning about avoiding.
- **The self-updater cannot start two concurrent installs any more.** Its "is a run already in
  progress?" test was a read followed by a write, so two RPCs arriving together both read "no" and
  both spawned an `apk add` on the same package — reproduced by firing the script twice at once.
  An atomic `mkdir` lock replaces it, with the lock's own mtime as the staleness signal (five
  simultaneous invocations now yield exactly one `STARTED` and four `RUNNING`).
- **CI's jsmin and the i18n scanner are pinned to a commit SHA and checksummed.** Both were fetched
  from `openwrt/luci@master` and then *executed* — jsmin is compiled from C and is the gate that
  decides whether the shipped JavaScript is safe. Off a moving branch, the gate is whatever upstream
  pushed last.

## [0.8.0] — 2026-07-13

### Added
- **The sidebar/top-bar layout is now an instant toggle in Appearance → Layout, remembered per browser.** It
  used to be a *server* choice: two theme entries in System → Design (`FootstrapSidebar`,
  `FootstrapOnTop`), each with its own `mediaurlbase`, its own template directory and its own menu
  renderer. Switching meant going through the Design page and reloading. It is now a client
  preference like dark mode — `:root[data-layout]`, pre-painted by `head.ut` before the first frame,
  so there is no flash — and switching repaints in place with **no page reload and no menu re-render**:
  the DOM already serves both, and the menu's existing `MutationObserver` folds the accordion into
  dropdowns (and restores it on the way back) because that is the same state change as collapsing the
  icon rail.

- **Three new CSS gates, each closing a hole nothing off-the-shelf covers** (`npm run check` runs the
  lot; all three are CI-only — the OpenWrt buildbot still needs nothing but `cat`).
  - `tools/css-dup.mjs` — **the same declaration body written under two different guards.** No linter
    can flag this and none ever will: to a cascade-aware tool, two rules under mutually-exclusive
    guards (a media query vs an attribute selector, a class vs a container query) are both *required*,
    since only one can ever match. Yet it is exactly the shape that drifts. This release deleted 55
    such declarations in the chrome and took the duplicate-body count from **4 groups (~41 redundant
    declarations) to 2 (~14)**; the detector holds the remainder to a budget, so what CSS genuinely
    forces on you stays visible and cannot grow.
  - `tools/fs-orphans.mjs` — **dead CSS, scoped to the `fs-*` namespace.** PurgeCSS/uncss and
    coverage-based pruning are actively dangerous here: the coverage contract exists *because* a
    third-party `luci-app-*` renders widgets no page we can see renders, and a tool that prunes what
    it did not observe will un-theme somebody's app. But nobody else can emit an `fs-` class — so
    inside that one namespace, "nothing we ship emits it" really does mean dead, with zero risk to the
    contract. This is the check that catches a selector left behind when its markup is deleted.
  - `tools/css-metrics.mjs` — a **ratchet** on `!important` (33: the 16 in theme/pages that fight an
    inline or unlayered declaration, plus base's 17), max specificity and empty rules. `stylelint`
    stops a *new* file adding an `!important`; this stops the allowlisted files quietly growing more.

### Changed
- **Design now lists ONE "Footstrap" theme instead of two.** `mediaurlbase` is always
  `/luci-static/footstrap`; the layout is no longer a server-side theme at all. A router that was on
  the old top-nav theme keeps its top bar: `uci-defaults` records it as the router's default layout
  (`luci.main.footstrap_layout=top`), which `head.ut` stamps onto `<html data-layout>` — so a
  *migrated router opens on the top bar even in a browser that has never seen it*, and the user's own
  choice (localStorage) overrides that default forever after. A shell script cannot write
  localStorage; this is the channel that carries the fact across the upgrade.
- **`data-layout` is always stamped with an explicit value, by the server.** Absent-means-sidebar
  would force every rule to be a *negative* match (`:not([data-layout="top"])`), and a future third
  layout would then silently inherit the sidebar's rules merely by not being "top". Every layout rule
  is a positive match instead, so a new layout has to opt in. It also means the chrome is correct with
  JavaScript disabled — the attribute exists before a single byte of script runs.
- **On a phone, every layout renders the same top bar.** The sidebar's phone bar and the top layout's
  bar are one look now, so a narrow screen shows the same chrome whichever layout is picked. Where the
  two layouts had ever disagreed on the same element, the top bar's value is the one that survived.
- **The top bar's "Log out" is the same control as the sidebar's** — a square icon button in the right
  cluster, not a separate text item in the menu. The menu renderer already dropped the tree's
  `admin/logout` node in favour of the theme's own control; the top layout used to carry both.
- **The bar is now written once, and the vertical sidebar is the exception.** The bar is needed when
  `(viewport ≤ 767px) OR (:root[data-layout="top"])`, and CSS cannot OR a media query with an
  attribute selector in one selector — so writing the bar under both guards meant writing it twice.
  Measured: **55 of ~75 declarations were identical**, i.e. free to drift apart in silence. Inverting
  it — the bar as the unguarded base, the vertical sidebar as a single guarded override that wins on
  specificity (`0,3,0` vs `0,1,0`), never on source order — states each of the three chrome states
  exactly once. This is only expressible because `data-layout` always carries an explicit value.
  `cssdiff` proves the inversion changed nothing it did not mean to: **zero unintended property
  differences across 3 014 elements**, the only differences being the two this release intends (the
  hostname wrap, and the mode menu's active item, now themed in every layout instead of only the top
  one).
- **The bar stacks its menu onto a second row only when the menu does not fit — measured, not guessed.**
  It used to be `@media (max-width: 1199px)`. But whether the menu fits beside the brand depends on how
  many sections the router HAS (a stock install renders 5; a box with a few `luci-app-*` renders eleven),
  so a device-width breakpoint is the wrong instrument. Measured on a stock router the bar's contents come
  to ~683 px, so one row fits down to ~723 px — **that breakpoint was stacking the menu on every laptop and
  throwing away a row of vertical space for nothing**. The menu now shrinks its pills first
  (`.fs-dense1/2`) and stacks only when even the tightest step still wraps: at 1000 px a stock 5-section
  menu never stacks, 11 sections shrink, and 13+ stack.

- **One measuring engine (`fs-fit.js`) for every "does it still fit?" decision.** Two places in the
  theme must decide something no CSS query can ask, because the answer depends on what the CONTENT
  needs rather than on how wide the screen is: whether the menu fits beside the brand, and whether a
  table can still be read as a table. Both were once breakpoints, and every one of those numbers was a
  guess that some real router got wrong. The shape of the answer is always the same — measure the
  element UNCOLLAPSED, then toggle a class — so the measuring, the frame-coalescing and the
  ResizeObserver live in one module and a caller supplies only the decision. It encodes three rules,
  the first of which is a bug that was actually hit: **measure uncollapsed** — a collapsed thing always
  "fits" (a stacked table is a pile of flex rows), so reading it as it stands un-collapses it and the
  next frame collapses it again, which is an oscillation. The second is a guard rather than a cure:
  **re-fit synchronously on a mutation**, because a `MutationObserver` callback is a microtask and runs
  *before* the frame is painted, whereas `requestAnimationFrame` runs *at* paint — so if a poller ever
  REPLACES a table element (the fresh one arrives without our class) the deferred path would paint one
  frame at full width. Measured on this router it does not: LuCI updates the cells in place and the
  class survives the tick, and 60 samples across 6 poll ticks show no flicker on either path. The
  synchronous fit costs one layout per mutation batch and removes the hazard anyway. Third: coalesce
  on resize.

- **The sidebar gives way to the bar when the CONTENT column would get too narrow — and the icon rail
  therefore holds on ~155 px longer than the expanded sidebar.** It used to be one viewport
  breakpoint (767 px) for both, which could not be right: the sidebar's cut is not a constant, it is
  224 px expanded and 68 px as a rail. So collapsing the sidebar handed ~156 px back to the content
  and then folded the whole thing away at exactly the same window width — the room it had just freed
  bought the user nothing. The decision is measured from the sidebar's real cut against a stated
  minimum (500 px of content), so the expanded sidebar now yields at ~780 px and the rail at ~625 px.

- **The poll indicator now looks like one of the controls it sits beside.** In the bar it is followed by
  the Appearance and Log out buttons, and it was a 28 px capsule next to two 34 px rounded squares —
  three sizes and two shapes where there is one row. It takes the buttons' height and the theme's
  control radius now; in the vertical sidebar, where its neighbours are full-width rows rather than
  square buttons, it spans the column instead of floating in the middle of it as a stray chip.

### Removed
- **The second menu renderer, the second template and the second stylesheet are gone**
  (`menu-footstrap-top.js`, `ucode/template/themes/footstrap-top/`, the `/luci-static/footstrap-top`
  symlink, `styles/theme/50-topnav.css`). They were never two designs — the sidebar renderer already
  emitted the markup that its own CSS turns into a horizontal bar on a phone, and it already had a
  "flyout mode" in which a section behaves exactly like a top-nav dropdown. The top layout is that
  mode, at desktop width: **the whole of the deleted renderer's unique logic was one function**
  (`clampDropdown`, which nudges a dropdown back inside the viewport near the right edge), and it now
  lives in the surviving renderer. Hover-to-open was always pure CSS. Deleting the second stylesheet
  paid for the new one almost exactly: the layout merge itself cost **+78 bytes of CSS**. (The release
  as a whole is +971 bytes — the rest buys the hostname wrap, the measured stacking and the
  content-width sidebar.)
- **The `with_label` template parameter and the elements it forked** (`.fs-appearance-btn`,
  `.fs-top-logout`). A layout is a presentation choice, so it must not fork the markup: Appearance and
  Log out are one row each, and the bar and the rail squash them into icon buttons in CSS.

### Fixed
- **A page with nothing to poll (Software, Backup…) showed a "Paused" pill, reporting on a poll that
  does not exist there.** LuCI shows the indicator on a `poll-start` event and flips it to "Paused" on
  `poll-stop` — and never hides it again (`ui.hideIndicator()` exists, but core only calls it for
  `uci-changes`). On a full page load that omission is invisible, because `Poll.start()` only
  dispatches `poll-start` when the queue is non-empty, so an unpolled page simply never grows an
  indicator. But this theme's SPA router flushes the queue and calls `stop()` on every navigation, and
  `stop()` *does* dispatch `poll-stop`. The pill now obeys the only rule that makes sense — it exists
  if and only if there is something to poll — so it disappears on an unpolled page and comes back on a
  polled one. A **manual** pause still shows "Paused", because there the queue is not empty and the
  word means something. This also cures the same ghost in stock LuCI, where removing the last poller
  stops the loop and leaves the pill behind.
- **Collapsing the sidebar into the icon rail and then shrinking the window made the sidebar spring
  back OPEN, and toggling it again dropped straight to the phone bar.** The rail's rules were guarded
  at `min-width: 768px` while the vertical sidebar's guard had moved to 521 px, so in the gap between
  them the vertical rules applied and the rail's did not — the sidebar expanded to its full 224 px as
  the window got *smaller*. The rail is a MODE of the vertical sidebar and can never be visible under
  conditions the vertical sidebar is not; the two guards are now literally the same.
- **The rail's "Refreshing" glyph could not be clicked to pause the poll — because it was spinning.**
  A target that never stops moving cannot be hit. It is now a still green glyph, which is also what it
  should have been: a spinner promises that something is happening *that you are waiting for*, while
  this is a poll ticking quietly in the background forever, and a permanently spinning icon in the
  corner of the eye just makes an idle router look busy. Pausing and resuming by click both work; and
  the glyph now goes grey when the poll is paused, instead of shining green while lying about it.
- **The "Refreshing" pill drifted away from the Appearance and Log out buttons in the bar** instead of
  hugging them. Both it and the buttons carried `margin-left: auto`, and two autos SPLIT the free
  space between them rather than pushing one cluster to the right edge.
- **The chevrons came back on the collapsed rail's menu items.** A rail item has no label and no
  accordion — its children fly out to the side — so the chevron says nothing and only crowds the icon.
  The rail's rule to hide it was (0,4,0) and lost to the vertical sidebar's (0,4,3), which turns it
  back on.
- **The apk Software package list stopped collapsing into rows and overflowed its section.** It is
  `<table class="table" id="packages">` — no `.cbi-section-table` class at all — and its header row is
  `.cbi-section-table-titles`, not the `.table-titles` the data-table tagger looked for. So it matched
  *neither* rule and needed a hand-written stacking block of its own, at a fifth breakpoint. The
  tagger now accepts either header markup, and the list card-stacks and un-stacks like every other
  data table.
- **A data table now becomes cards when it actually stops fitting, not when the viewport crosses a
  number.** It used to be a container query, and there were THREE thresholds for it — 568 for a plain
  table, 780 for the DHCP leases (their 8 nowrap mono columns hold a ~736 px floor, so they must card
  earlier) and 800 for the package list — with the last two each carrying their own **copy** of the
  card rules, because CSS cannot share a declaration block across two `@container` thresholds. Both of
  those were really asking *does it overflow?*, which is a **fact the browser computes**, so both are
  gone: the overflow is measured and each table discovers its own width — including a table from a
  third-party `luci-app-*`, whose column count we could never have guessed. The card rules now exist
  once. What survives is the one judgement a measurement cannot make ("too cramped to be a table at
  all", 568), and it sits beside the measurement rather than in the stylesheet.
- **A long hostname wraps instead of being silently truncated.** It was `nowrap` + ellipsis, which hid
  the one string that tells you WHICH router you are looking at. It now breaks across lines —
  `overflow-wrap: anywhere`, so it will break mid-word when a single "word" is itself wider than the box,
  but only when there is no better break, so a normal dotted name still breaks at its dots. Wrapping
  alone was not enough: the bar is flex-wrap, so instead of squeezing the brand, flexbox wrapped
  the *menu* away and let a 78-character hostname sit on its own line 609 px wide. The brand is therefore
  also **capped** (30ch), and the bar grows in height to hold the extra line.

## [0.7.18] — 2026-07-13

### Added
- **An Accent hue slider (Appearance → Accent) recolours the UI accent.** A second hue
  axis beside the background Tint, but pointed at the CHROME rather than the canvas: the
  solid buttons, the toggle knobs, the range sliders, the focus rings, the active
  menu/tab and the accented links all follow, because each reads `--fs-accent` or a
  `color-mix()` of it, and the brand logo rotates with it too. The rotation is
  `oklch(from … l c H)` — it keeps the palette's exact lightness and chroma and swaps
  only the hue, so `--fs-on-accent` stays legible on every hue (the ink is not
  recomputed). 0 = off = the palette's designed accent; the value is per-router
  (localStorage) and pre-painted by `head.ut` so a reload doesn't flash the default.

### Changed
- **The page footer ("Powered by LuCI…") is centred** instead of left-aligned, in both
  layouts.
- **A tagged release now leads with a short changelog summary instead of install
  boilerplate.** The release body was just apk/ipk commands — the actual list of
  changes lived only in the changelog nobody links from the release page. It is now
  generated from the tag's `CHANGELOG.md` section (`tools/release-notes.sh`): one line
  per change — the bold lead of each bullet, grouped under Fixed/Added/…, with the
  verbose rationale dropped — and the install commands moved into a collapsed block. The
  Russian summary (from `CHANGELOG_ru.md`) follows the English one under a divider, so the
  release page carries both languages.

### Fixed
- **A scrolling textarea's scrollbar overshot the field's rounded corners.** A native
  scrollbar is a square strip that `border-radius` does not clip, so on a tall config field
  (an NFQWS_OPT blob, a long option list) the grey bar poked past the top-/bottom-right
  corner as a square notch. The scrollbar is now a slim self-rounded thumb floated off the
  edges (a transparent border + `background-clip:padding-box` insets it, a transparent track
  lets the corner show through), via a `::-webkit-scrollbar` block. Deliberately no
  `scrollbar-width`/`scrollbar-color`: setting either makes Chromium switch to the standard
  scrollbar and ignore the custom one — and that standard bar is the square, unclipped one
  that caused the bug. Firefox keeps its native scrollbar, which it already clips to the
  radius. The resize grip is restyled to match: an accent arc tracing the frame's own
  rounded corner (following the Rounding setting and the accent hue) instead of the default
  white square that poked past it. The widget gallery gained a scrolling-textarea case so
  this stays covered.
- **The "Refreshing" poll pill sat at the far left of the phone top bar, before the logo.**
  On a phone the sidebar collapses into a top bar, but `#indicators` had no flex `order`, so
  it defaulted to 0 and rendered ahead of the brand (`order:1`). It now joins the right-hand
  cluster with Appearance and Logout (`order:2` + `margin-left:auto`), mirroring the top-nav
  layout's `.fs-topnav-right` where the pill is the first child.
- **A stacked data table's last row had square bottom corners against the rounded frame.**
  When a data table cards into label/value pairs on a narrow screen, zebra striping
  (`.cbi-rowstyle-2`) paints its background on the row itself, and the frame is
  `overflow:visible` — so a striped last row's square background overshot the 12px rounded
  corners. Stacked rows are flex-wrap and already fit the width (nothing horizontal left to
  clip, the only thing `overflow:visible` guarded), so the table is `overflow:hidden` while
  stacked, clipping the row backgrounds to the frame radius exactly as an ordinary `.table`
  does.
- **The last row of a data table drew a separator that poked out past the card's rounded
  corners.** The row-separator rule (`.tr:not(.table-titles):not(...)`, specificity 0,4,0)
  outranked the `.tr:last-child` override that was meant to drop it (0,3,0), so the last
  row kept its `border-bottom` — a straight 1px line that overshot the frame's rounded
  bottom corners on any `overflow:visible` data table (leases, wifi, processes). The
  exclusion now lives in the separator rule itself (`:not(:last-child)`), so the last row
  never gets the border and no specificity battle decides it. Invisible before only where
  the table was `overflow:hidden` and clipped the line.
- **The DHCP leases table stopped shrinking at ~736px and spilled out of its section.**
  The leases workaround kept every mono column (IPv4/MAC/IAID/Remaining/the Static-Lease
  button/Interface) on one line — `white-space: nowrap` — down to a 568px container, so
  the table held a data-dependent intrinsic floor (~736px on a busy router). But the
  card-stack that folds a data table into label/value pairs only kicked in below 568px,
  leaving a 569–780px dead band where the table could neither shrink nor stack and
  overflowed the card. The `.leases`/`.leases6` pair now stacks from 780px down —
  matching stock bootstrap, which switches its tables to the phone layout early rather
  than forcing a scroll — while nowrap only stays on at ≥781px, where the real table
  genuinely fits. The two thresholds are adjacent (780/781) so no width is left with
  neither behaviour. Other data tables (Processes/Startup/Routes) are narrower and keep
  the shared 568px threshold.

## [0.7.17] — 2026-07-13

### Changed
- **Data tables on a phone stack the way stock LuCI stacks them: the column label sits
  above its value, and each cell takes half the row.** They used to put label and value
  on one line with the value flushed right, which left the value about 40% of the
  width. An Associated Stations row then spent 7 full-width lines, and its
  `.ifacebadge`, signal graph and long DUID wrapped under their own labels anyway.
  Half-width pairs fold the same row into 4 lines and hand the value the whole
  half-column. The row's buttons (Disconnect, Reserve IP) take a full-width line of
  their own below the pairs. Values stay left-aligned: a MAC, a DUID or a rate is an
  opaque string, and a ragged right edge reads worse than a ragged left one.
- **Config tables stack the same way, and a cell holding a widget keeps the full
  width.** A `.cbi-section-table` row (OpenVPN instances, firewall zones, port
  forwards) used to card into `label : value` lines with the value flushed right. It
  now uses the pair layout above: read-only cells at half a row (`data-widget` =
  dummy/flag/button, in both the `CBI.*` spelling `form.js` emits and the lowercase one
  the Lua CBI does), and any cell with an input, select or dropdown in it at the full
  width, because a dropdown half a phone wide cannot be used. Row buttons get their own
  line.
- **The width at which a data table stops being a table is stock LuCI's now, not
  ours.** Bootstrap's `mobile.css` stacks at `max-device-width: 600px`; the theme
  carded at a container width of 800px, i.e. on small tablets and narrow desktop
  windows where the real table still fits. The threshold is a 568px `#view` container:
  a 600px viewport, less the 16px of side padding `.fs-content` carries below the 767px
  tier. The DHCP-leases nowrap rule moved to the adjacent `min-width: 569px`, so no band
  of widths is left with neither behaviour.

### Fixed
- **A dialog on a phone laid its form out as if it were a desktop, and cut the inputs
  off at its right edge.** Every mobile rule in the theme was scoped to `#view`, and
  `ui.js` appends a modal to `<body>`, so none of them ever reached it. The
  `@container` queries that stack tables resolved to nothing in there either, because
  a modal sits inside no container the theme names. The modal is now a container in
  its own right (`fs-view fs-content`), and the field-stacking rules no longer ask for
  `#view`. Any app's dialog stacks the way its page does, not just the dialogs we
  happened to test.
- **The theme ignored the phone contract that every `luci-app-*` is written against.**
  LuCI's own JS marks the cells it wants dropped on a phone with `.hide-xs`/`.hide-sm`
  and weights columns with `.col-1`…`.col-10` (`wireless.js`, `connections.js`,
  `package-manager.js`, `channel_analysis.js`, `ui.js`). No stylesheet but bootstrap's
  `mobile.css` styles those classes, so a theme that skips them renders a layout the
  app's own JS believes it has already handled. Associated Stations was showing the MAC
  column stock LuCI hides, at the cost of half a row. Both class families are
  implemented now. Stock needs `!important` to win that cascade; one extra class
  (`.table .td.hide-xs`) does it here.
- **Forms on a phone zoomed the page in and never zoomed back out.** iOS Safari zooms
  when a focused control's text is smaller than 16px, and the theme's inputs are 13px.
  Below 767px they are 16px now, as in stock LuCI.
- **A stacked config row stayed one column deep whatever the rules said.** Two rules
  from elsewhere were landing on its cells. The Lua CBI gives a table cell the same
  `.cbi-value-field` class a form field carries, and base indents that class by 20px to
  sit it next to its label, so a pair-cell measured `50% + 20px`, two of them no longer
  fit a line, and each wrapped onto its own. Cell padding, meanwhile, is written as
  `.table.cbi-section-table .td`, which outranked the stack's plainer selector, so the
  stack's padding never applied at all. Both are fixed where they are written, not with
  a flag.
- The header row of a config table stayed visible on a phone and ran off the right
  edge, above a card that already repeats every one of its labels. The rule hid only
  `.thead`, which is the JS form's markup. The Lua CBI that half the third-party apps
  still render through (`luci-app-openvpn`) emits a bare `tr.cbi-section-table-titles`
  instead. Both are hidden now.

### Performance
- **The overview showed nothing at all until its slowest section answered.** Stock
  `view.status.index` calls `poll_status()` with a `Promise.all` over every include's
  `load()`, and `render()` does not return its tree until that settles, so `#view` stays
  empty for the whole wait. Measured on the dev router (warm, in-place nav): 229 ms
  before the first section appeared, while System, CPU, Memory, Storage, DHCP and
  Network had their data at 88 ms and were held back by `29_ports` and `60_wifi`
  (180 ms each). Sections now paint as soon as their own data lands: first section
  229 → 91 ms, everything filled 243 → 191 ms.
- **The overview fetched all of its data twice on every visit.** Stock registers the
  poller only after the first load completes, and `Poll.add()` steps immediately, so the
  page re-ran every include's `load()` right after painting: roughly 250 ms of ubus work
  for data it had just fetched. An in-flight guard folds that second run into the one
  already running: 9 → 5 ubus requests per navigation.
  Both come from replacing `poll_status` from the theme's own overview include, which
  loads inside `index.load()`. That is the one window where the swap is safe (the view
  instance exists, `render()` has not been called), and it covers a full page load and
  an in-place nav alike. The section frames, the includes, their `render()` output and
  the Hide/Show toggles all stay upstream's. `fillSection()` is a transcription of
  stock's own loop, kept in the same order so it can be diffed against `index.js` when
  luci-mod-status changes. If the shape it expects is not there, the patch is skipped
  and the page runs stock.

## [0.7.16] — 2026-07-12

### Added
- The SPA router now follows `alias` and `firstchild` menu nodes, so the links
  that used to be its blind spot navigate in place like every other page:
  Firewall, System Log, Realtime Graphs, Administration, Terminal, Attended
  Sysupgrade. Those are 6 of the 27 links the menu renders — and among the most
  clicked — yet each one still did a full page reload, because the router only
  recognised `view` nodes and an alias is a redirect, not a page. Coverage over
  every clickable node goes from 50 to 62.
  Resolution is a port of `resolve_firstchild()`/`node_weight()` from
  `dispatcher.uc`, not an approximation of it: the same weight (`order ?? 9999`,
  a login node last), the same `firstchild_ineligible` and `satisfied` filters,
  the same recursion into a nested `firstchild`. It has to be exact — the server
  answers an alias URL with a 200 at that URL and resolves the leaf internally
  (no redirect), so a client that picked a different child would open one page on
  a click and another on F5. Verified against the live router: for all 65
  clickable nodes the SPA's `data-page`, `dispatchpath`, `pathinfo`, URL and tab
  strip are identical to a real full load of the same URL, in both layouts and
  across Back/Forward. `rewrite` is deliberately left alone (the tree has none,
  and a wrong guess would open the wrong page — worse than the reload it falls
  back to).
- This changelog and its Russian mirror.

### Changed
- Stylesheet deduplicated: 1.4 KB smaller, nothing rendered differently
  (`cssdiff` over nine pages). The solid buttons were written out twice, byte for
  byte, so a recolour would have landed on half of them. Twelve `base`
  declarations that a `theme` rule already repaints through a *different* selector
  are gone; `audit.py` compares identical selectors only and could not see them.
- `setOpen`, the Space key, click-outside and Escape lived in both menu files, and
  the copies had drifted: only the sidebar checked flyout mode. One implementation
  in `menu-footstrap-common.js` now, with the selector passed in. Byte-neutral
  after minification, but the two layouts can no longer disagree on what `.open`
  means.

### Fixed
- Read-only users got working Save/Apply/Reset buttons. The SPA router rebuilt
  `L.env.nodespec` on every navigation and dropped its `readonly` flag, which
  `luci.js` reads as `hasViewPermission() = !env.nodespec.readonly`. A full page
  load disabled the buttons correctly; arriving by menu click did not.
- The active interface lost its highlight. `.ifacebox-head.active` was declared in
  `base` while `theme` repainted the plain `.ifacebox-head`, and a cascade layer
  beats specificity, so IPv4 Upstream and the radios drew as flat grey plates.
- The SSH-Keys list was capped at 440 px, wrapping a ~400-char key over three
  lines. Its `max-width: none` sat in `base` and lost the same way. Moved to
  `@layer page`, which actually wins.

### Performance
- **Every view was rendered twice on the first visit to a page, and registered two
  pollers.** LuCI's `require()` does not hand back a class — it caches an *instance*,
  so requiring a view for the first time constructs it, and a view's `__init__` *is*
  its render (that is all `ui.instantiateView()` does). The router required the view
  and then built a second instance on top, so the page was painted twice and polled at
  double the RPC rate for as long as the user stayed on it. A fresh instance is now
  built only on a revisit, when `require()` returns the singleton whose `__init__`
  already ran. Present since the router landed.
- **A view whose content comes from its first poll took up to 5 s to fill after an
  in-place navigation.** Wireless is the visible case: its station list is drawn from
  the first poll, and it sat spinning for 4950 ms against ~360 ms on a full page load.
  LuCI runs one 1 s tick and fires a poller only when `tick % interval == 0`; a full
  load calls `Poll.start()`, which zeroes the tick and steps at once, whereas the
  router kept the *outgoing* page's tick running, so the incoming view's poller had to
  wait for the next multiple of its interval. The poll loop is now put back into the
  state a fresh load leaves it in (`stop()` then `start()` on an empty queue), and the
  view's own first `poll.add()` arms the timer and takes the first step — which is
  exactly the upstream sequence, not a shortcut around it. Wireless: **4950 → 137 ms**,
  Realtime→Wireless: **55 → 16 ms**. Note `stop()` alone is not the fix and never was:
  it deletes the tick, and `Poll.add()` only auto-starts when the tick exists, so the
  page would never poll at all. Also note the two bugs above are one bug: re-arming the
  poll while the view still rendered twice made the realtime graphs throw, because
  `view/status/load.js` keeps its graph list in a module-level array (a LuCI module is
  a cached singleton across SPA navs) and indexes its RPC results by that array's
  current length — the second render grew it mid-flight. Fixing the double render
  closed that window for good.
- The navigation benchmark now covers **38 standard pages, up from 14**, compares
  **three themes** (stock `luci-theme-bootstrap`, third-party
  `luci-theme-proton2025` 1.3.0, footstrap), and all 38 pages open in footstrap
  without a page reload. Summed medians: **10517 ms bootstrap, 11680 ms proton2025,
  4638 ms footstrap**; median per-page speedup **3.43x** over bootstrap and **3.94x**
  over proton2025, and there is no longer a single page where footstrap loses. Network
  requests per navigation drop from 15–48 (bootstrap) and 27–72 (proton2025) to
  **0–8**. proton2025 is *slower* than the stock theme it restyles — it ships 436 KB
  of CSS against footstrap's 106 KB and has no client router.
  The pages the old benchmark missed are the ones the theme is fastest on: a tab or an
  alias link carries almost no work of its own, so a full reload spends its whole time
  restarting the runtime — Realtime→Wireless 287 → 16 ms (17.5x), Diagnostics 189 →
  21 ms (9.2x).
  Two harness bugs were producing plausible but false numbers and are fixed: a
  3-second wait for a spinner that a cached view never renders (it reported ~3017 ms
  for the eight *fastest* pages), and a readiness check that the outgoing page's DOM
  already satisfied. Readiness is now "the old nodes are gone", which is exactly what
  `dom.content(#view, …)` guarantees.

## [0.7.15] — 2026-07-12

### Fixed
- CI never ran. A step name contained `": "`, which an unquoted YAML scalar cannot,
  so the parser read it as a nested mapping and rejected the whole workflow. Every
  run since 0.7.13 died at 0 s with no job starting.
- `build-css.sh` silently dropped a wrapped declaration. `squeeze()` joined lines
  with nothing between them, so a `calc()` spanning two source lines became a parse
  error (`…))- .004 *`). The custom property went undefined, every `var()` reading
  it turned invalid at computed-value time, and the surface fell back to `unset`: a
  white canvas at 1.5:1. The source was valid CSS, the build exited 0, the brace
  check passed. A newline now collapses like a space; existing sources build
  byte-identically.
- The tint had a flat chroma, so its strength depended on which hue you picked,
  which is the one thing an identity cue must not do. Blue and violet did nothing
  (the canvas is a blue-grey and already out-chroma'd them), warm hues were too strong, and
  light mode showed nothing at all. Chroma is now a floor plus a `cos()` boost
  peaking at 258° and a warm-sector subtraction at 55°. Light gets a higher floor
  than dark, because near-white has almost no chroma of its own.
- Cats wallpaper opacity `.15` → `.20`. A tinted canvas swallowed the old value.

## [0.7.14] — 2026-07-12

### Added
- Tint slider (Appearance → *Tint (router identification)*, 0–360, 0 = off). One hue
  washes into the page canvas. `localStorage` is keyed by origin, so the hue is
  per-router with nothing server-side: the main router reads green, the AP violet,
  and a screenshot pasted into a ticket says which box it came from. The tint sets
  hue and chroma via `oklch(from …)` and leaves lightness alone. `color-mix()` was
  written first and is a trap in a polar space: the result's hue snaps to the tint's
  almost immediately, so the percentage controls nothing you can see. Both contrast
  gates sweep the tint.
- A translation catalogue. Every string was already wrapped in `_()` and `head.ut`
  already loaded LuCI's client catalogue, but `luci.mk` derives `LUCI_LANGUAGES`
  from `po/*` and there was no `po/`, so no language package was ever built and
  every `_()` fell through to its English msgid. `luci-i18n-footstrap-ru` builds
  now, and `update-po.sh --check` is a CI gate, because a translation that never
  gets compiled cannot fail loudly.

### Changed
- Derived colours and motion are named tokens. 39 inline `color-mix()`es had no
  name, and an unnamed level drifts in silence: the same hairline was 40% in one
  file and 45% in another, the same diff surface 30% in `base` and 18% in `theme`.
  The derived tier is a four-step ladder (`-soft` 12%, `-fill` 18%, `-line` 40%,
  `-line-hi` 55%), and the role × step matrix is complete on purpose. Motion went
  from seven durations and four curves to four durations and no easing token at
  all; every transition takes the CSS default.
- The `--*-color-*` export tier is a real ramp, not three aliases. `high`, `medium`
  and `low` were one token under three names, so an app asking for a gradation got
  one flat colour: `luci-app-podkop` painted its "no data" latency in the same
  vivid accent as a live value. The ramp's axis is chroma at constant lightness.
  `tools/export-tier.mjs` gates it with 256 checks and proves `high != low`,
  because a flat colour passes every contrast threshold there is.

### Fixed
- A button dropdown's chevron takes the button's own ink (`currentColor`) instead
  of `--fs-dim`. On the accent-filled Save & Apply it was grey on blue and read as
  a smudge. Form-control dropdowns keep the muted chevron on purpose.

## [0.7.13] — 2026-07-12

### Changed
- Tokens split into a private tier and an outbound export tier. `:root` is a shared
  global scope, and every `luci-app-*` drops its CSS into the same document
  unlayered, which outranks every cascade layer. One app writing `:root { --accent:
  … }`, or `--radius`/`--text`/`--border`, repainted this whole theme silently.
  Base reading the *conventional* names was the wider hole, since `--text-color-high`
  is a LuCI convention and an app is likelier to declare it. Measured against a
  hostile `:root` over the widget gallery: 312 of 336 elements repainted before,
  0 after. `audit.py` fails on any read of an export name from inside `styles/`.

### Removed
- The RGB colour bridge (`--accent-rgb`, `--error-color-high-rgb`, …): the HSL
  bridge's mistake in a different notation, a hand-kept second copy of a colour
  that already exists as a token. It goes stale when a palette is recoloured, and a
  missing triple makes the declaration invalid at computed-value time, so the tint
  vanishes with no error anywhere. Consumers take `color-mix()` over the token now.
- 51 dead base declarations that a later layer repaints on the same selector, found
  by a new cross-layer check in `audit.py`. The check keeps them apart from the
  absorption backlog (50 declarations where only part of a selector group is
  repainted), which must not be deleted: that would un-theme the widgets no shipped
  LuCI page renders but a third-party app does.
- 11 redundant `!important` flags (44 → 33), each checked property by property
  against the JS that writes the inline style it was supposed to fight.

### Performance
- The bold mono face is gone: 20 KB fetched on every page, 30% of the font payload,
  drawing 227 elements across seven pages that were all *labels*. LuCI writes every
  status readout as `<strong>MAC:</strong> ac:1f:6b:…`, where the strong names the
  datum and the text after it is the datum. Labels take the UI face now, at zero
  cost, since Manrope 700 is already loaded. Fonts on disk 94 664 → 68 488 B; the
  CI budget ratchets down to 70 KB.

## [0.7.12] — 2026-07-12

### Added
- CI gates every push and PR, not just tags. `check` needs nothing but
  `python3`/`awk`/`sh`, so it can never break the OpenWrt buildbot: shell syntax,
  the stylesheet build with its size budget, a font-byte budget, and `audit.py
  --strict` (the flag is new; the script always exited 0 and was useless as a
  gate). `lint` is npm-only and CI-only: eslint, stylelint, axe-core over the widget
  gallery across the full {light,dark} × {footstrap,hicontrast} matrix, and the
  minifier-equivalence check.
- OpenWrt 24.10 support, verified rather than assumed. The `openwrt-24.10` branch of
  `openwrt/luci` is already ucode, every template API this theme uses exists there,
  and the `L.env` blob the menu and SPA router key off is byte-identical between the
  branches. Only the package manager differs (apk vs opkg).
- `docs/18`: the peer baseline (what argon/aurora/proton2025 actually ship, measured
  from their repos), the standards checklist, and the audit this release came out of.

### Fixed
- Accessibility, up to WCAG 2.2 AA. Buttons had no focus indicator at all: base
  listed `button:hover`, not `:focus`, and the theme layer erased what was left. One
  global `--on-accent: #fff` sat on every fill in every mode and measured 1.69:1 on
  dark palettes' light fills; it is four inks now, defined per palette and per mode.
  The "hicontrast" palette was less contrasty than the default. Chips had a systemic
  bug: text of colour C on a translucent tint of C eats its own contrast, and being
  translucent its value depends on the surface underneath, so no percentage is safe
  everywhere. Plus `prefers-reduced-motion`, `forced-colors`, the W3C APG disclosure
  pattern for menus, a `<nav>` landmark, a skip link, an `<h1>` and 24 px touch
  targets.
- `fs-select.js` leaked a listener per option-list rebuild. All three
  MutationObservers ran a full scan on every poll tick, forcing layout. `data-page`
  was stamped from the *request* path, so `/admin/status` produced `admin-status` and
  every page-scoped rule silently missed. A self-update RPC in flight could outlive a
  navigation and throw a modal onto an unrelated page.
- The `PKG_UPGRADE` install guard was dead in production. apk never sets it, so only
  `dev-sync.sh` ever took the upgrade branch. A marker file decides fresh install vs
  upgrade now.

### Security
- The self-update script's state moved out of `/tmp` into root-owned
  `/var/run/footstrap-update`. `/tmp` is 1777 and the old paths were predictable, so
  a local user could pre-create them as symlinks and make root's `cp`, `chmod`,
  `curl -o` and `>` write through to a file of their choosing (CWE-377). `PATH` is
  pinned, since rpcd lets the caller pass env. Both `curl` calls gained timeouts, and
  a truncated cache no longer wedges the update button until reboot.

### Performance
- The JS is minified again (83 → 35 KB). `LUCI_MINIFY_JS:=0` had been copied from
  the CSS side, where it is justified, since csstidy mangles `:has()`/`color-mix()`.
  But `luci.mk` minifies JS with jsmin, which is already on the buildbot, and uhttpd
  serves `/www` uncompressed, so those were wire bytes and flash bytes both.
  Comments stay in git. jsmin's hazard is real and silent: it tells a regex from a
  division by one preceding character, and can swallow the rest of a file while
  exiting 0. So `wrap-regex` forbids the shape and `tools/jsmin-verify.mjs` proves
  the output is token-identical to the source.
- `build-css.sh` squeezes the whitespace CSS ignores (117.5 → 108.3 KB), proven
  behaviour-neutral with `cssdiff` over ~4000 elements.

## [0.7.11] — 2026-07-12

### Added
- Bilingual GitHub issue forms. The bug form asks for what a layout bug cannot be
  reproduced without: theme version, board, layout, palette/mode, page path, viewport,
  and whether stock `luci-theme-bootstrap` shows it too.

### Changed
- The HSL component bridge is gone. Every base shadow and hairline that read
  `--*-hsl` / `--*-h/s/l` uses `color-mix()` over the real palette tokens, so a
  palette edit repaints them with no hand-synced copy. The native select chevron is
  a per-palette data-URI (a data-URI cannot read `var()`), so it follows palette and
  mode.
- The header and footer chrome is shared between both layouts. Brand, appearance
  button, logout, notices and the whole footer were written twice and had drifted;
  they live in `themes/footstrap/partials/` now. The page title goes through
  `striptags()`, because a third-party menu title is not trusted markup.

### Fixed
- `ui.Select.setValue()` rewrites the native select without dispatching `change`, so
  the enhanced widget went stale: it showed the old value while Save read the new one.
- A missing `#tabmenu`/`#modemenu` no longer rejects out of `ui.menu.load()` and kills
  every menu. SPA navigation carries a generation token, so a slow view can no longer
  render into `#view` on top of a newer one.
- `luci.mk` keys `Build/Prepare` on `LUCI_NAME`, which defaults to the checkout
  directory name, so a differently-named checkout silently skipped the CSS build.
  Pinned.
- `postrm` moves an active footstrap `mediaurlbase` back to `bootstrap` instead of
  leaning on LuCI's runtime fallback.

## [0.7.10] — 2026-07-11

### Fixed
- `appearance: base-select` is scoped to LuCI form selects only (issue #2).
  Third-party app selects, such as podkop-plus's connection-monitor filter, sit
  outside `.cbi-value-field` and populate options via `replaceChildren`. Forcing
  `base-select` on every select made them render Chrome's customizable `::picker`,
  which early Chrome builds mis-render, showing only the first option. App selects
  fall back to a themed closed control plus the native, reliable dropdown list.

## [0.7.9] — 2026-07-11

### Fixed
- The apk Software page stacks on phones. It injects an unlayered inline `<style>`
  (`.controls{display:flex}`) that no cascade layer can outrank, so the
  Filter/Download/Actions columns crammed side by side and their labels overlapped.
  The disk-space bar's value drops below the bar with reserved space, so the long
  "N MiB used of …" no longer collides with the label.

## [0.7.8] — 2026-07-11

### Fixed
- One seam-free wallpaper layer per layout. Top-nav painted the cats on both
  `.fs-topwrap` and its `.fs-main-top` child, so two semi-transparent tile layers
  doubled and misaligned. The denser new art made the seam obvious.
- An empty data table renders cleanly. `L.ui.Table`'s single-cell placeholder row
  spanned only the first column in a `display:table` table, and the corner rounding
  drew a tiny box.

## [0.7.7] — 2026-07-11

### Changed
- New cats artwork (`docs/design/cats_final3.svg` is the editable source), recoloured
  to the theme's neutral and slightly denser (tile 520 → 440 px).

## [0.7.6] — 2026-07-11

### Changed
- Standard breakpoints: mobile ≤767, tablet 768–1199, desktop ≥1200, remapped
  everywhere including the flyout-mode JS breakpoint. The overview grid moved from a
  viewport `@media` to a `@container`, and the content column cap goes
  1040 → 1280.
- The Port status cards on the overview are count-agnostic (`auto-fit
  minmax(126,200)`, so 2 to 24+ ports lay out without a card stretching full-width),
  with a per-card container query that stacks speed and traffic when a card is too
  narrow.

### Fixed
- A long DHCP hostname wraps instead of forcing the table wide.
- Config-form modals widen to `min(1100px, 94vw)` via `.modal:has(.cbi-map)`, so a
  table inside (Bridge VLAN filtering) shows as a real table on desktop instead of
  cards.

## [0.7.5] — 2026-07-10

### Changed
- Palettes are swappable variant blocks, one self-contained block per colourway ×
  light/dark in `styles/03-palettes.css`. Adding a colourway is copying a block. Zero
  render change.
- The sidebar's redundant page-title topbar is gone, and `#indicators` moves to the
  top of the sidebar (a spinning glyph on the collapsed rail).
- Data tables reflow to fit the content column instead of scrolling horizontally.

### Fixed
- Top-nav on phones: Log out becomes an icon button, and `stripFitsOneRow` ignores the
  hidden item, so the menu still shrinks to one row.
- `.cbi-value` stacks on phones, so a field's help text gets the full column instead of
  an 8-line crush.

## [0.7.4] — 2026-07-10

### Added
- Rounding slider (Appearance, 0–20 px). One user base radius drives the whole scale
  proportionally, and 76 literal radii across 15 files became tokens. `head.ut`
  pre-paints it before first paint, so a reload never flashes the old radius.

### Fixed
- System → Administration → SSH-Keys renders its whole view as a bare `<div>` with no
  `.cbi-section`, so on the wallpaper the text sat frameless. It gets the panel card.

## [0.7.3] — 2026-07-10

### Fixed
- Phantom scroll on every tabbed form (Network → DNS/Interfaces/DHCP, Firewall, Flash).
  Inactive tab panes were collapsed to `height:0; overflow:hidden`, but a
  clipped-content pane still inflates `scrollHeight`, and DNS scrolled 792 px into
  blank space below the footer. The old `display:none` fix only matched `.cbi-section`
  panes, and dnsmasq renders each tab as a plain `<div data-tab-title>`.

## [0.7.2] — 2026-07-10

### Added
- Appearance popover: Wallpaper group (Off/Cats), palette reduced to 2
  (footstrap/hicontrast), Submenus and Updates toggles restored.
- Tabs and top-nav auto-fit. JS measures the wrap and applies density classes,
  trimming padding first and font last, with a text floor.

### Changed
- Data tables get a whole-table contour with rounded corners, and any direct parent in
  `#view` scrolls, so a table never pokes past its section.

## [0.7.1] — 2026-07-10

### Fixed
- The release check caches for 5 minutes, not an hour. The TTL is exactly how long a
  freshly published release stays invisible in the popover, and an hour made a stale
  badge indistinguishable from a broken check. At 300 s the worst case is 12 API
  calls/hour, well inside GitHub's anonymous budget.

## [0.7.0] — 2026-07-10

### Added
- `audit.py` checks for declarations shadowed within a layer, so the stylesheet cannot
  drift back into a changelog.
### Changed
- The styles tree is one directory per cascade layer (`tokens, base, theme, page`),
  with the 2300-line base stylesheet split by component. Rule order inside each layer
  is unchanged, and `cssdiff` reports zero computed-style differences on both layouts.
- The changelog-shaped duplication is collapsed. 182 declarations were shadowed by a
  later rule on the same selector, 108 of them restating an identical value. Tabs were
  described twice, the base button three times, the open dropdown list five times. Two
  of those duplicates were load-bearing through source order alone, and now win on
  specificity instead of position. Minified output 116 → 110 KB.
- The last of the bootstrap heritage is gone. The 28 hardcoded colours left in base are
  tokens (`.close` rendered `#000` on a dark background), `common.bootstrap()` became
  `common.init()`, and the word is out of filenames and comments. The Apache-2.0
  attribution in the banner stays, being a licence obligation rather than a description.

### Removed
- The four legacy `-dark`/`-light` media and template symlinks per layout.
  `uci-defaults` migrates a stale `mediaurlbase` before the on-disk check runs, so they
  guarded nothing.


---

Everything below 0.7.0 predates this file and is summarised one section per minor
line, not one per tag. The individual patch releases are in the git history.

## [0.6.x] — 2026-07-09 … 07-10

### Added
- The theme version in the Appearance popover, an update badge when a newer GitHub
  release exists, and one-click self-update. The backend is an ACL-gated `file.exec`
  of one fixed path with no arguments, installing with apk on 25.12 or opkg on 24.10.
- An Updates toggle (Check/Off). Off skips the GitHub call entirely: no fetch, no
  badge, no button.

### Changed
- The release check moved off the browser and onto the router. A LAN client often has
  no route to the internet while the router does, and GitHub allows 60 anonymous calls
  per hour per IP, which a check on every page load burned through.
- Self-update runs detached. `rpc.js` aborts the XHR after 20 s and rpcd kills the
  exec'd process after 30 s, so a synchronous install could not fit and rpcd could kill
  apk mid-install. The script spawns a worker and the client polls `status`.

### Fixed
- Self-update reported failure when it had succeeded. `postinst` restarts rpcd, which
  drops the session, so the status poll died with "Login session is expired". That is
  the success path, and it says so now, with a Log in again button.
- The dropdown chevron had no hit area. `font-size: 0`, which hides the stock textual
  arrow, also collapsed the inherited `line-height`, so the span measured 28×0 while
  the chevron rendered outside it. Aiming at the visible chevron hit the button behind
  it, and on Diagnostics that started a ping. Now 34×30.
- Widget tables lost their rounded frame. A real `<table>` inherits `border-collapse:
  collapse`, which ignores `border-radius`, and the corners had come from an
  `overflow: hidden` that was dropped so an open dropdown would not be clipped.
  Switched to the separated border model with zero spacing: same layout, radius applies.
- The sidebar rail was gated at min-width 901 px while the mobile bar moved to 600, so
  between 601 and 900 the collapse button set `data-rail` with no rule to match it.
- A progressbar's value overlapped the row divider in multi-column tables
  (cpu-status "Detailed load of each CPU").

## [0.5.x] — 2026-07-09

### Added
- Collapsible sidebar rail (`data-rail`, persisted, applied before paint). Section
  submenus become hover/tap flyouts and leaves get a tooltip.
- Below 900 px the sidebar becomes the same sticky, blurred bar the top-nav layout uses.
- A Submenus switch in Appearance (sidebar only): Keep open, or Auto-collapse.

### Changed
- The custom overview dashboard is retired. `05_footstrap_dashboard.js` re-rendered a
  page-tall tree on every poll, which flickered and reset mobile scroll. A layout-only
  include replaces it: it tags the stock System/Memory/Storage sections and wraps them
  in a grid, leaving stock content and polling untouched.
- Every progressbar collapsed into one thin 10 px meter with the value above its right
  edge. Memory, Storage, CPU load, Active Connections and the Software disk bar all
  render identically now.
- The page heading and every tab strip sit in a rounded card.

### Fixed
- Login was a blank page. The forked `sysauth.ut` parked the form in a
  `<section hidden>` and revealed it from a view module, but there is no session on the
  login page, an RPC in that chain answers Access denied, and `render()` never ran. The
  card is rendered server-side now, with no JS at all.
- Keep-open sections survive a full page load, not just an SPA nav. The set lives in
  `localStorage` (`fs-menu-open`).
- Inactive CBI tab panes are taken out of flow. A `height:0; overflow:hidden` pane still
  inflates `scrollHeight`, which added ~585 px of phantom scroll below the footer.
- The sidebar-to-top-bar breakpoint dropped from 850 to 600 px, so the sidebar stays
  usable on narrow tablets.
- `form.TableSection`/`GridSection` render their table without an id, so the key/value
  rules were forcing `width: 40%` and `nowrap` on the first column and starving the
  data columns.

## [0.4.x] — 2026-07-09

### Added
- A client-side SPA router. A menu click re-instantiates the target LuCI view in place
  instead of reloading the page: no re-parse of `luci.js`/`cbi.js`, no re-fetched
  translations, no menu rebuild. It covers `view` nodes (~89% of pages), and
  call/function/template/alias nodes, external links, downloads, modified clicks and
  any error fall back to normal navigation. `pushState` keeps real dispatcher URLs, so
  F5, deep links and back/forward still work.
- A Playwright navigation benchmark against stock bootstrap: median 2.28× faster
  click-to-render, 1.91× total, and 15–39 requests per page down to 1–4 (`docs/15`).
- The uci changes modal is themed: token-based diff tints instead of the vivid stock
  colours, rounded to match the cards.

## [0.3.x] — 2026-07-08

### Added
- The GitHub Primer palette becomes the default `footstrap`; the previous high-contrast
  look stays selectable as Hi-Contrast.
- The cats wallpaper, shipped self-hosted, first as the Roman palette and then renamed
  Rvht (the legacy value migrates client-side before paint).
- CI builds an ipk for 24.10 alongside the apk for 25.12, and `install.sh` detects apk
  vs opkg and fetches the matching asset.

### Changed
- Six theme entries collapse to two layouts, FootstrapSidebar and FootstrapOnTop. Mode
  and palette became client-side toggles, and `uci-defaults` migrates existing installs
  onto their base layout.
- Standalone data tables (leases, Processes, Startup, Associated Stations) stack into
  cards below 820 px. They carry no `.cbi-map` wrapper, so the section-table container
  query never reached them and they overflowed to ~800 px on a phone.
- `postinst` and `postrm` restart rpcd, so a direct apk/opkg install picks up the ACLs
  and the theme registration without a reboot.

### Fixed
- Top-nav dropdowns work on touch. Hover-only submenus were unusable there: a tap now
  toggles a popup card below the bar, a second tap closes it, and on a hybrid device a
  real mouse entering the menu drops the tap-opened panel.
- The firewall zone table stacks through container queries instead of overflowing.

## [0.2.x] — 2026-07-08

### Added
- The Appearance popover (Mode auto/light/dark, plus Palette), replacing the plain dark
  toggle. Client-side, instant, persisted, no reload.

### Fixed
- Saving a wireless config, or any form with a native select, failed silently.
  `fs-select` rendered its styled dropdown *before* the native `<select>`, making the
  dropdown `frameEl.firstChild`, and `ui.Select.getValue()` reads
  `this.node.firstChild.value`. It got a `<div>` and returned undefined. The dropdown
  goes after the select now, with the value mirrored both ways.
- Inactive tab panes showed a ~38 px phantom strip on first render. LuCI sets
  `data-tab-active="true"` on the shown tab only, and the others carry no attribute yet,
  so a rule keyed on `"false"` missed them.
- The duplicate-hide MutationObserver was installed once per poll, leaking observers and
  slowing the page progressively.
- The `--faint` token (table headers, field labels) was used but never declared.
- The Enabled button on System → Startup was blue text on a green fill.

## [0.1.x] — 2026-07-08

### Added
- First release. `luci-theme-footstrap` for OpenWrt 25.12+: two layouts, a ucode-only
  server shell, and an apk build through the OpenWrt SDK.

### Fixed
- LuCI's CSS and JS minifiers are disabled. csstidy mangles `:has()`, `color-mix()` and
  nested `calc()`, which broke the layout outright. JS minification came back in 0.7.12,
  once jsmin was proven safe by a token-equivalence gate.

[0.14.25]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.14.24...v0.14.25
[0.14.24]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.14.23...v0.14.24
[0.14.23]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.14.22...v0.14.23
[0.14.22]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.14.21...v0.14.22
[0.14.21]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.14.20...v0.14.21
[0.14.20]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.14.19...v0.14.20
[0.14.19]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.14.18...v0.14.19
[0.14.18]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.14.17...v0.14.18
[0.14.17]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.14.16...v0.14.17
[0.14.16]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.14.15...v0.14.16
[0.14.15]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.14.14...v0.14.15
[0.14.14]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.14.13...v0.14.14
[0.14.13]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.14.12...v0.14.13
[0.14.12]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.14.11...v0.14.12
[0.14.11]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.14.10...v0.14.11
[0.14.10]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.14.9...v0.14.10
[0.14.9]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.14.8...v0.14.9
[0.14.8]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.14.7...v0.14.8
[0.14.7]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.14.6...v0.14.7
[0.14.6]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.14.5...v0.14.6
[0.14.5]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.14.4...v0.14.5
[0.14.4]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.14.3...v0.14.4
[0.14.3]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.14.2...v0.14.3
[0.14.2]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.14.1...v0.14.2
[0.14.1]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.14.0...v0.14.1
[0.14.0]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.13.5...v0.14.0
[0.13.5]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.13.4...v0.13.5
[0.13.4]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.13.3...v0.13.4
[0.13.3]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.13.2...v0.13.3
[0.13.2]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.13.1...v0.13.2
[0.13.1]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.13.0...v0.13.1
[0.13.0]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.12.9...v0.13.0
[0.12.9]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.12.8...v0.12.9
[0.12.8]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.12.7...v0.12.8
[0.12.7]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.12.6...v0.12.7
[0.12.6]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.12.5...v0.12.6
[0.12.5]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.12.4...v0.12.5
[0.12.4]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.12.3...v0.12.4
[0.12.3]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.12.2...v0.12.3
[0.12.2]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.12.1...v0.12.2
[0.12.1]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.12.0...v0.12.1
[0.12.0]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.11.7...v0.12.0
[0.11.7]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.11.6...v0.11.7
[0.11.6]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.11.5...v0.11.6
[0.11.5]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.11.4...v0.11.5
[0.11.4]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.11.3...v0.11.4
[0.11.3]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.11.2...v0.11.3
[0.11.2]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.11.1...v0.11.2
[0.11.1]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.11.0...v0.11.1
[0.11.0]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.10.2...v0.11.0
[0.10.2]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.10.1...v0.10.2
[0.10.1]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.10.0...v0.10.1
[0.10.0]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.9.7...v0.10.0
[0.9.7]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.9.6...v0.9.7
[0.9.6]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.9.5...v0.9.6
[0.9.5]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.9.4...v0.9.5
[0.9.4]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.9.3...v0.9.4
[0.9.3]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.9.2...v0.9.3
[0.9.2]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.9.1...v0.9.2
[0.9.1]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.9.0...v0.9.1
[0.9.0]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.8.9...v0.9.0
[0.8.9]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.8.8...v0.8.9
[0.8.8]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.8.7...v0.8.8
[0.8.7]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.8.6...v0.8.7
[0.8.6]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.8.5...v0.8.6
[0.7.17]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.7.16...v0.7.17
[0.7.16]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.7.15...v0.7.16
[0.7.15]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.7.14...v0.7.15
[0.7.14]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.7.13...v0.7.14
[0.7.13]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.7.12...v0.7.13
[0.7.12]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.7.11...v0.7.12
[0.7.11]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.7.10...v0.7.11
[0.7.10]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.7.9...v0.7.10
[0.7.9]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.7.8...v0.7.9
[0.7.8]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.7.7...v0.7.8
[0.7.7]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.7.6...v0.7.7
[0.7.6]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.7.5...v0.7.6
[0.7.5]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.7.4...v0.7.5
[0.7.4]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.7.3...v0.7.4
[0.7.3]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.7.2...v0.7.3
[0.7.2]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.7.1...v0.7.2
[0.8.5]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.8.4...v0.8.5
[0.8.4]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.8.3...v0.8.4
[0.8.3]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.8.2...v0.8.3
[0.8.2]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.8.1...v0.8.2
[0.8.1]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.8.0...v0.8.1
[0.8.0]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.7.18...v0.8.0
[0.7.18]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.7.17...v0.7.18
[0.7.1]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.7.0...v0.7.1
[0.7.0]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.6.5...v0.7.0
[0.6.x]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.5.7...v0.6.5
[0.5.x]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.4.1...v0.5.7
[0.4.x]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.3.8...v0.4.1
[0.3.x]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.2.4...v0.3.8
[0.2.x]: https://github.com/VizzleTF/luci-theme-footstrap/compare/v0.1.1...v0.2.4
[0.1.x]: https://github.com/VizzleTF/luci-theme-footstrap/commits/v0.1.1
