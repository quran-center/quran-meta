module.exports = {
  hooks: {
    readPackage(pkg) {
      if (pkg.name === "typedoc" && pkg.version.startsWith("0.28.")) {
        // TypeDoc needs the JavaScript compiler API; keep it separate from TypeScript 7.
        delete pkg.peerDependencies.typescript
        pkg.dependencies.typescript = "~6.0.3"
      }
      return pkg
    }
  }
}
