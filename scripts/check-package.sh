#!/bin/sh
# Packs the package and checks the tarball, the way someone installing it gets it.
set -e

dir=$(mktemp -d)
trap 'rm -rf "$dir"' EXIT

npm pack --pack-destination "$dir" # builds first, with prepack
mv "$dir"/*.tgz "$dir/package.tgz"

publint --strict "$dir/package.tgz"
attw "$dir/package.tgz" --profile esm-only

# Import it from outside this repository, so only its own dependencies are there.
cd "$dir"
echo "{}" > package.json
npm install --no-audit --no-fund ./package.tgz
node -e "import('$npm_package_name')"
npm install --no-audit --no-fund tailwindcss # optional, only for the editor config
node -e "import('$npm_package_name/intellisense')"

# Try the config and its types with the oldest Tailwind that is supported.
range=$(node -p "require('$npm_package_name/package.json').peerDependencies.tailwindcss")
npm install --no-audit --no-fund "tailwindcss@${range#>=}"
echo "export { tailwindConfig as default } from '$npm_package_name/intellisense';" > tailwind.config.mjs
node -e "require('tailwindcss/loadConfig')('$dir/tailwind.config.mjs')"
tsc --noEmit --strict --module nodenext "node_modules/$npm_package_name/dist/intellisense/index.d.ts"
