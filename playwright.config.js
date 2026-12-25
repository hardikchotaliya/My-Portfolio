// @ts-check
import { defineConfig, devices } from '@playwright/test';

// The smoke spec runs against a production build served by `next start`.
// Build first: BLOG_FEED=off npm run build
const PORT = 3100;

export default defineConfig({
  testDir: './tests',
  timeout: 20_000,
  globalTimeout: 60_000, // the whole run must finish within 60 seconds
  retries: 0,
  workers: 1,
  forbidOnly: !!process.env.CI,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: 'retain-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: `npm run start -- -p ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
    timeout: 30_000,
    // The served site must not call Hashnode while the spec runs.
    env: { BLOG_FEED: 'off' },
  },
});
