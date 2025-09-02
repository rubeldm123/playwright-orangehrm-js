// playwright.config.js
const { defineConfig, devices } = require('@playwright/test');

const ENV = (process.env.ENV || 'dev').toLowerCase();
const baseURLs = {
  dev:   'https://opensource-demo.orangehrmlive.com',
  qa:    'https://opensource-demo.orangehrmlive.com',
  stage: 'https://opensource-demo.orangehrmlive.com',
  uat:   'https://opensource-demo.orangehrmlive.com'
};

module.exports = defineConfig({
  testDir: './test',
  reporter: 'html',
  use: {
    baseURL: baseURLs[ENV],           // switch env without code changes
    headless: true,
    screenshot: 'only-on-failure',
    trace: 'on-first-retry'
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } }
  ]
});
