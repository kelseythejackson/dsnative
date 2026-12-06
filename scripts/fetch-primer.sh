#!/bin/sh
# Fetch the Primer React source (stories) at the version installed in node_modules.
set -e
cd "$(dirname "$0")/.."
VERSION=$(node -p "require('@primer/react/package.json').version")
rm -rf vendor/primer-react
mkdir -p vendor
git clone -q --depth 1 --branch "@primer/react@$VERSION" --filter=blob:none --sparse https://github.com/primer/react.git vendor/primer-react
git -C vendor/primer-react sparse-checkout set packages/react/src
echo "Fetched @primer/react@$VERSION source into vendor/primer-react"
