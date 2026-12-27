import { dynamicImportVarsPlugin, importGlobPlugin } from "rolldown/experimental"
import { defineConfig } from "tsdown"

export default defineConfig({
  entry: "./lib/index.ts",
  platform: "node",
  outDir: "./dist",
  dts: true,
  tsconfig: "./tsconfig.build.json",
  // `dist/` mirrors `lib/`: a stack trace of a consumer names the module
  unbundle: true,
  checks: {
    pluginTimings: false,
  },
  // Language files load with a template `import()`; these turn it into one import per file
  plugins: [dynamicImportVarsPlugin(), importGlobPlugin()],
})
