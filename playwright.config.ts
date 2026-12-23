import { defineConfig } from '@playwright/test';

// Run after "npm run build" to exercise production HTML and hydration.
const baseURL = 'http://127.0.0.1:34191';

export default defineConfig({
  testDir: './tests',
  use: {
    baseURL,
    launchOptions: { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH },
  },
  webServer: {
    command: 'npm run start -- --hostname 127.0.0.1 --port 34191',
    url: baseURL,
    reuseExistingServer: !process.env.CI,
  },
});
