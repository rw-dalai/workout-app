import path from 'path'
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin'
import { playwright } from '@vitest/browser-playwright'
import { defineConfig, mergeConfig } from 'vitest/config'
import viteConfig from './vite.config.ts'

// TESTS: jede Story im Storybook ist ein Test, starten mit: npx vitest run
// MERGE: übernimmt Plugins und den Alias @ aus vite.config.ts
export default mergeConfig(viteConfig, defineConfig({
  test: {
    projects: [
      {
        extends: true,
        plugins: [
          storybookTest({ configDir: path.join(import.meta.dirname, '.storybook') }),  // liest die Stories aus .storybook/main.ts
        ],
        test: {
          name: 'storybook',
          browser: {
            enabled: true,
            headless: true,                         // der Browser bleibt unsichtbar
            provider: playwright({}),
            instances: [{ browser: 'chromium' }],
          },
        },
      },
    ],
  },
}))
