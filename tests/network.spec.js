const { test, expect } = require('@playwright/test');

test('Network kesintisi - UI resilience', async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto('https://www.saucedemo.com');

  await expect(page.locator('#login-button')).toBeVisible();

  await context.setOffline(true);

  await expect(page.locator('body')).toBeVisible();

  await context.close();
});