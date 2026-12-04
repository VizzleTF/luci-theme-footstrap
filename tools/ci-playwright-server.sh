#!/bin/sh
# Every Playwright engine, with every library it needs, from Microsoft's own image, served to this
# runner over a websocket. Prints the endpoint for PW_SERVER, which tools/anchor-check.mjs connects
# to instead of launching a browser itself.
#
#   PW_SERVER=$(sh tools/ci-playwright-server.sh [engine…])   (default: chromium firefox webkit)
#
# WebKit does not launch on GitHub's image without ~117 MB of apt packages, and installing those per
# run tied every anchor run to apt mirrors and to a .deb cache that dpkg could break (a cached
# icu-devtools upgrade whose Breaks dpkg refused, 2026-12-03). The image pins the browsers and their
# libraries to the client's Playwright version; the client is this checkout's own node_modules,
# mounted read-only, so the two can never disagree. --network host: the browsers reach the owlab
# routers on this runner's localhost, and the runner reaches the server there.
set -eu

cd "$(dirname "$0")/.."

PORT="${PW_SERVER_PORT:-3000}"
version=$(node -p "require('playwright/package.json').version")
image="mcr.microsoft.com/playwright:v${version}-noble"

sh tools/ci-retry.sh 300 docker pull -q "$image" >&2
docker rm -f pw-server >/dev/null 2>&1 || true
docker run -d --name pw-server --init --ipc=host --network host -e DEBUG=pw:browser -e WEBKIT_DEBUG=ScrollAnchoring \
	-v "$PWD/node_modules:/pw/node_modules:ro" -w /pw "$image" \
	node node_modules/playwright/cli.js run-server --port "$PORT" --host 127.0.0.1 >/dev/null

i=0
until docker logs pw-server 2>&1 | grep -q '^Listening on '; do
	i=$((i + 1))
	if [ "$i" -gt 60 ] || [ "$(docker inspect -f '{{.State.Running}}' pw-server 2>/dev/null)" != true ]; then
		docker logs pw-server >&2 || true
		echo "ci-playwright-server: the server did not start" >&2
		exit 1
	fi
	sleep 1
done
endpoint="ws://127.0.0.1:${PORT}/"
# proven, not assumed: each engine the job drives opens a page through the server
[ $# -gt 0 ] || set -- chromium firefox webkit
for engine in "$@"; do
	node -e "require('playwright')['$engine'].connect(process.argv[1]).then(b => b.newPage().then(() => b.close()))" "$endpoint" >&2 \
		|| { docker logs pw-server >&2 || true; echo "ci-playwright-server: $engine does not open a page" >&2; exit 1; }
	echo "ci-playwright-server: $engine opens a page" >&2
done
echo "$endpoint"
