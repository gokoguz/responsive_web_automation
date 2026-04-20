const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const ProductPage = require('../pages/ProductPage');

test('Sepete ürün ekleme', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const productPage = new ProductPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');

  await productPage.addFirstProductToCart();

  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
  await expect(page.locator('.shopping_cart_link')).toBeVisible();

  await page.click('.shopping_cart_link');

  await expect(page).toHaveURL(/cart/);
  await expect(page.locator('.cart_item')).toHaveCount(1);
});