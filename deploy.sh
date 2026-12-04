#!/usr/bin/env bash
# Builds docs.xosting.net and publishes it to /var/www/docs-xosting (root:root, read-only for nginx).
#
#   ./deploy.sh            build in a throwaway node:22-alpine container, then publish
#   OUT=/tmp/x ./deploy.sh  build only, into /tmp/x
#
# The build reads plan prices and domain zones from the live billing API, so the tables in the
# guides always match what customers are charged.
set -Eeuo pipefail
cd "$(dirname "$(readlink -f "${BASH_SOURCE[0]}")")"
API="${API:-https://api.xosting.net}"
STAGE="$(mktemp -d)"
trap 'rm -rf "$STAGE"' EXIT

docker run --rm --network host -e API="$API" -v "$PWD:/src:ro" -v "$STAGE:/out" node:22-alpine sh -c '
  set -e
  cp -r /src /tmp/docs && cd /tmp/docs && rm -rf node_modules dist
  npm ci --no-audit --no-fund --silent
  node build.mjs /out/site'

if [ -n "${OUT:-}" ]; then
  rm -rf "$OUT" && cp -r "$STAGE/site" "$OUT" && echo "built into $OUT"
  exit 0
fi
install -d -m 755 /var/www/docs-xosting
rsync -a --delete --chmod=D755,F644 --chown=root:root "$STAGE/site/" /var/www/docs-xosting/
echo "published to /var/www/docs-xosting"
