import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: 'tests/e2e',
  timeout: 30_000,
  workers: 2,
  use: { baseURL: 'http://127.0.0.1:3000', browserName: 'chromium' },
  webServer: { command: 'pnpm dev --port 3000 --host 127.0.0.1', url: 'http://127.0.0.1:3000/', reuseExistingServer: true, timeout: 120_000 }
})
