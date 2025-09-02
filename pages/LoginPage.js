// pages/LoginPage.js
class LoginPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    // resilient Playwright locators
    this.userName = page.getByPlaceholder('Username');
    this.password = page.getByPlaceholder('Password');
    this.loginBtn = page.getByRole('button', { name: 'Login' });
    this.dashboardHeader = page.getByRole('heading', { name: /Dashboard/i });
    this.errorToast = page.locator('.oxd-alert-content-text');
  }

  async open() {
    // baseURL comes from playwright.config.js
    await this.page.goto('/web/index.php/auth/login');
  }

  async login(username, password) {
    await this.userName.fill(username);
    await this.password.fill(password);
    await this.loginBtn.click();
  }

  async expectDashboard() {
    await this.dashboardHeader.waitFor({ state: 'visible' });
  }

  async expectError() {
    await this.errorToast.waitFor({ state: 'visible' });
  }
}
module.exports = { LoginPage };
