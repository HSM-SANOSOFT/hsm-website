import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: 'tests/e2e',
  timeout: 30_000,
  workers: 2,
  use: { baseURL: 'http://127.0.0.1:4200', browserName: 'chromium' },
  webServer: { command: 'pnpm ng serve --host 127.0.0.1 --port 4200', url: 'http://127.0.0.1:4200/', reuseExistingServer: true, timeout: 120_000 }
})
