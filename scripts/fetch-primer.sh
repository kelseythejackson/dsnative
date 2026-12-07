#!/bin/sh
# Fetch the Primer React source (stories) at the version installed in node_modules.
set -e
cd "$(dirname "$0")/.."
# Read package.json from disk: @primer/react's "exports" doesn't expose it to require().
VERSION=$(node -p "JSON.parse(require('fs').readFileSync('node_modules/@primer/react/package.json', 'utf8')).version")
rm -rf vendor/primer-react
mkdir -p vendor
git clone -q --depth 1 --branch "@primer/react@$VERSION" --filter=blob:none --sparse https://github.com/primer/react.git vendor/primer-react
git -C vendor/primer-react sparse-checkout set packages/react/src
echo "Fetched @primer/react@$VERSION source into vendor/primer-react"
