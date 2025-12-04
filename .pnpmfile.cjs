// pnpmfile.cjs - pnpm hooks for custom package resolution
// This file allows you to customize how pnpm resolves packages
// Currently empty, but can be used for package overrides if needed

function readPackage(pkg, context) {
  // You can modify package.json here if needed
  // For example, to override dependencies or add custom resolutions
  return pkg
}

module.exports = {
  hooks: {
    readPackage,
  },
}

