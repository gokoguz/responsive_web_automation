const fs = require('fs');
const { allure } = require('allure-playwright');

async function attachTrace(page) {
  const tracePath = await page.context().tracing.stop();

  allure.attachment(
    'trace',
    fs.readFileSync(tracePath),
    'application/zip'
  );
}

module.exports = { attachTrace };