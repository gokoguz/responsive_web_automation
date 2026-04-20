const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');

test('Login başarılı', async ({ page }) => {
  const loginPage = new LoginPage(page);

  const start = Date.now();

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');

  const loadTime = Date.now() - start;

  // URL kontrol
  await expect(page).toHaveURL(/inventory/);

  // UI doğrulama
  await expect(page.locator('.inventory_list')).toBeVisible();
  await expect(page.locator('.inventory_item')).toHaveCount(6);
  await expect(page.locator('.shopping_cart_link')).toBeVisible();

  // Performance check (case requirement)
  expect(loadTime).toBeLessThan(3000);

  console.log(LoginPage);
});