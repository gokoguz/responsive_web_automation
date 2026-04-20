const { test, expect } = require('@playwright/test');

const viewports = [
  { width: 360, height: 800 },
  { width: 414, height: 896 },
  { width: 768, height: 1024 }
];

for (const vp of viewports) {
  test(`Responsive test ${vp.width}`, async ({ browser }) => {
    const context = await browser.newContext({ viewport: vp });
    const page = await context.newPage();

    await page.goto('https://www.saucedemo.com');

    const loginBtn = page.locator('#login-button');

    await expect(loginBtn).toBeVisible();

    const box = await loginBtn.boundingBox();
    expect(box.width).toBeGreaterThan(0);

    await context.close();
  });
}