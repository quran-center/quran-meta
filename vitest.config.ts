import { defineConfig } from "vitest/config"

export default defineConfig({
  test: {
    coverage: {
      include: ["src/**/*.ts"],
      exclude: ["src/**/types.ts"],
      reporter: ["text", "lcov"],
      // CI runs `pnpm coverage`, so any uncovered line, branch or function fails the build
      thresholds: { 100: true }
    },

    globals: true
  }
})
