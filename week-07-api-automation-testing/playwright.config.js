import { defineConfig, devices } from '@playwright/test'
import {
  API_URL,
  CLIENT_DIR,
  SERVER_DIR,
  SERVER_ENV,
  START_SERVER,
  WEB_BUILD,
  WEB_URL,
} from './test-env.js'

export default defineConfig({
  testDir: './e2e',
  // One test at a time, so each step can be followed on screen.
  fullyParallel: false,
  workers: 1,
  forbidOnly: Boolean(process.env.CI),
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: WEB_URL,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    // Show the Chrome window and slow each action down (in milliseconds) to watch the steps.
    // Set HEADLESS=1 to run hidden and at full speed.
    headless: process.env.HEADLESS === '1',
    launchOptions: { slowMo: process.env.HEADLESS === '1' ? 0 : 500 },
  },
  // Uses the Google Chrome that is already installed, so there is no browser to download.
  projects: [{ name: 'chrome', use: { ...devices['Desktop Chrome'], channel: 'chrome' } }],
  webServer: [
    {
      command: START_SERVER,
      cwd: SERVER_DIR,
      env: SERVER_ENV,
      url: API_URL.replace('/api', '/openapi.json'),
      reuseExistingServer: false,
    },
    {
      // A separate build, so the tests also work while the app itself is running.
      command: `npx vite build --outDir "${WEB_BUILD}" --emptyOutDir && npx vite preview --outDir "${WEB_BUILD}" --port 5174 --strictPort`,
      cwd: CLIENT_DIR,
      env: { VITE_API_URL: API_URL },
      url: WEB_URL,
      reuseExistingServer: false,
    },
  ],
})
