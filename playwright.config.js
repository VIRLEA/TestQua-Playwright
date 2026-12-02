// @ts-check
const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: true,
  retries: 1,
  timeout: 90_000,                 // per-test limit (default is 30s)
  expect: { timeout: 10_000 },     // per-assertion limit (default is 5s)
  reporter: [['html', { open: 'never' }]],
  use: {
    baseURL: 'https://test-qua-eosin.vercel.app',
    actionTimeout: 15_000,
    navigationTimeout: 45_000,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
  ],
});