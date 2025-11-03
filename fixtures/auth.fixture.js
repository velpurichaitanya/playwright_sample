// A fixture to automatically log in before tests that require authentication
import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/login.page.js';

export const test = base.extend({
  authPage: async ({ page }, use) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login('qa@company.com', 'supersecret');
    await use(login);
  },
});

export { expect } from '@playwright/test';
