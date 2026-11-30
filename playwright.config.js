import { defineConfig, devices } from '@playwright/test';

// Opens index.html from disk: the site is one static page.
export default defineConfig({
  testDir: './tests',
  forbidOnly: !!process.env['CI'],
  reporter: 'list',
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'phone', use: { ...devices['Pixel 7'] } },
  ],
});
