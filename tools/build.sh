#!/bin/sh
# Build the app at the repo root: assemble index.html from src/, then copy the site files (service worker, manifest,
# icons) from src/site/. Edit those in src/site/, never the root copies; the build overwrites them.
set -e
R=$(cd "$(dirname "$0")/.." && pwd)
(cd "$R/src" && python3 assemble.py)
for f in sw.js manifest.json icon-180.png icon-512.png; do cp "$R/src/site/$f" "$R/$f"; done
