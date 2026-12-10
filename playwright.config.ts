import { defineConfig } from '@playwright/test'

const port = Number(process.env.PLAYWRIGHT_PORT || '4200')
const baseURL = process.env.PLAYWRIGHT_BASE_URL || `http://127.0.0.1:${port}`

export default defineConfig({
  testDir: 'tests/e2e',
  timeout: 30_000,
  workers: 2,
  use: { baseURL, browserName: 'chromium' },
  webServer: { command: `pnpm ng serve --host 127.0.0.1 --port ${port}`, url: `${baseURL}/`, reuseExistingServer: false, timeout: 120_000 }
})
