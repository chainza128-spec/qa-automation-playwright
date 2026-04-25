import { defineConfig } from '@playwright/test';

export default defineConfig({
  use: {
    baseURL: 'https://dev.app.agnoshealth.com',
    headless: false,
    screenshot: 'on',
    video: 'retain-on-failure'
  },
  testDir: './tests'
});