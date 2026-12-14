import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  timeout: 30_000,
  retries: 0,
  use: {
    baseURL: 'http://127.0.0.1:4315',
    headless: true,
  },
  webServer: {
    command: 'node ../../packages/cli/dist/bin.js ui --port 4315',
    url: 'http://127.0.0.1:4315/api/registry',
    reuseExistingServer: !process.env.CI,
    timeout: 20_000,
  },
});
