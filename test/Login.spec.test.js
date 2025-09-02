// test/Login.spec.js
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const creds = require('../data/credentials.json');

const ENV = (process.env.ENV || 'dev').toLowerCase();
const { username, password } = creds[ENV];

test('@smoke Login works', async ({ page }) => {
  const lp = new LoginPage(page);
  await lp.open();
  await lp.login(username, password);
  await lp.expectDashboard();
  await expect(lp.dashboardHeader).toHaveText(/Dashboard/i);
});

test('Invalid login shows error', async ({ page }) => {
  const lp = new LoginPage(page);
  await lp.open();
  await lp.login('wrong', 'wrong');
  await lp.expectError();
});
