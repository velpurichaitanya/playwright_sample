// Regression test for cart functionality
import { test, expect } from '@playwright/test';

test('user can add an item to cart', async ({ page }) => {
  await page.goto('/products');
  await page.click('text=Add to cart');
  await page.click('a[href="/cart"]');
  await expect(page.locator('.cart-item')).toHaveCount(1);
});
