import { Options, defineConfig } from 'tsup'

const browserConfig: Options = {
  entry: [
    './src/index.ts',
    './src/presets/browser.ts',
    './src/interceptors/XMLHttpRequest/index.ts',
    './src/interceptors/fetch/index.ts',
    './src/interceptors/WebSocket/index.ts',
  ],
  outDir: './lib',
  platform: 'browser',
  format: ['cjs', 'esm'],
  sourcemap: true,
  dts: true,
  esbuildOptions(options) {
    options.alias = {
      [`internal:brotli-decompress`]:
        './src/interceptors/fetch/utils/brotli-decompress.browser.ts',
    }
  },
}

export default defineConfig(browserConfig)
