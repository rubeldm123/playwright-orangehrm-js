// test/Dashboard.spec.js
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { DashboardPage } = require('../pages/DashboardPage');
const creds = require('../data/credentials.json');

const ENV = (process.env.ENV || 'dev').toLowerCase();
const { username, password } = creds[ENV];

test.describe('Dashboard', () => {

  test.beforeEach(async ({ page }) => {
    // Login once per test so each scenario starts authenticated
    const lp = new LoginPage(page);
    await lp.open();
    await lp.login(username, password);
    // land on dashboard
    const dp = new DashboardPage(page);
    await dp.expectLoaded();
  });

  test('@smoke shows Dashboard header', async ({ page }) => {
    const dp = new DashboardPage(page);
    await expect(dp.headerTitle).toBeVisible();
    await expect(dp.headerTitle).toHaveText(/Dashboard/i);
  });

  test('shows common widgets', async ({ page }) => {
    const dp = new DashboardPage(page);

    // Some OrangeHRM demo layouts may vary; assert the ones that appear
    await expect(dp.quickLaunch).toBeVisible();
    // The following two may depend on viewport; use soft expectations if you prefer
    await expect(dp.timeAtWork).toBeVisible();
    await expect(dp.myActions).toBeVisible();
  });

  test('user menu opens and contains About', async ({ page }) => {
    const dp = new DashboardPage(page);
    await dp.openUserMenu();
    await expect(dp.aboutItem).toBeVisible();
  });

  // Optional: direct navigation to dashboard URL
  test('can open dashboard URL directly when authenticated', async ({ page }) => {
    await page.goto('/web/index.php/dashboard/index');
    const dp = new DashboardPage(page);
    await dp.expectLoaded();
  });
});
