#!/bin/sh
# Copy the playable game (only the files the browser loads) into the portfolio repo as /jazda/.
# Usage: sh tools/publish-to-portfolio.sh /path/to/portfolio      then commit and push the portfolio repo.
set -e
DEST="$1/jazda"; [ -d "$1" ] || { echo "portfolio folder not found: $1"; exit 1; }
cd "$(dirname "$0")/.."
rm -rf "$DEST"; mkdir -p "$DEST"
cp index.html "$DEST/"; cp -R js assets "$DEST/"
mkdir -p "$DEST/vendor"; cp -R vendor/three "$DEST/vendor/"
rm -rf "$DEST/vendor/three/examples/jsm/exporters" "$DEST/vendor/three/examples/jsm/utils/TextureUtils.js"   # dev tools only
echo "Copied Jazda $(git rev-parse --short HEAD) to $DEST ($(du -sh "$DEST" | cut -f1))"
