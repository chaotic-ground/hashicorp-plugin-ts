#!/bin/sh
# Builds dist/ from the upstream sources, the patches and the overlay.
# Usage: sh scripts/build.sh <version>
set -eu
version=${1:?Usage: sh scripts/build.sh <version>}
sh scripts/apply-patches.sh
node scripts/package.mjs "$version"
npm install --no-audit --no-fund
npx tsc -p tsconfig.build.json
sh scripts/check.sh
