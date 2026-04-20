const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');

test('Ürün listeleme ve scroll', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');

  const items = page.locator('.inventory_item');

  await expect(items.first()).toBeVisible();
  await expect(items).toHaveCount(6);

  await page.mouse.wheel(0, 1000);

  await expect(items.last()).toBeVisible();
});