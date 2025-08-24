import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    include: ['./src/**/*.test.ts', './test/**/*.test.ts'],
    exclude: ['./test/**/*.browser.test.ts'], // Exclude browser tests from unit tests
  },
  esbuild: {
    target: 'es2022',
  },
})
