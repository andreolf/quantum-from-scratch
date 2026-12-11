import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  // The 3D lab pages are heavy: four at once on a laptop makes them time out
  // at random. Three workers and one retry keep a full local run honest: a
  // test that fails twice is a real failure, one that passes on retry is
  // reported as flaky.
  retries: process.env.CI ? 2 : 1,
  workers: process.env.CI ? 2 : 3,
  reporter: 'html',
  use: {
    baseURL: 'http://localhost:3002/quantum-from-scratch',
    trace: 'on-first-retry',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],

  webServer: {
    command: 'python3 ../serve-docs.py',
    url: 'http://localhost:3002/quantum-from-scratch/',
    reuseExistingServer: !process.env.CI,
    timeout: 120 * 1000,
  },
});
