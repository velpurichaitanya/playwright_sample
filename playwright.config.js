// @ts-check
// Playwright configuration with sensible defaults and environment support.
import { defineConfig } from '@playwright/test';
import path from 'path';

export default defineConfig({
  testDir: './tests',
  retries: 1,
  timeout: 30 * 1000,
  reporter: [['html', { open: 'never' }], ['list']],
  use: {
    baseURL: process.env.BASE_URL || 'https://staging.myapp.com',
    headless: true,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure'
  },
  outputDir: path.join(__dirname, 'reports/trace'),
});
