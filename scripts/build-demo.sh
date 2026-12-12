#!/usr/bin/env bash
# Builds a static preview of the site into demo-out/ (plain files, one .html per page, relative paths).
# Open demo-out/index.html from any folder or file viewer; no server needed.
set -euo pipefail
cd "$(dirname "$0")/.."
rm -rf .next-demo demo-out
STATIC_DEMO=1 NEXT_PUBLIC_STATIC_DEMO=1 npx next build
node scripts/demo-postprocess.mjs
echo "static preview: $(pwd)/demo-out"
