const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  timeout: 30000,

  testDir: './tests',

  use: {
    baseURL: 'https://www.saucedemo.com',
    headless: true,

    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure'
  },

  reporter: [
    ['list'],
    ['allure-playwright']
  ]
});