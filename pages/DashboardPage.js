// pages/DashboardPage.js
class DashboardPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // Resilient, user-facing locators
    this.headerTitle = page.getByRole('heading', { name: /Dashboard/i });

    // Topbar / user menu
    this.userMenu = page.locator('.oxd-userdropdown');                    // avatar area
    this.aboutItem = page.getByRole('menuitem', { name: 'About' }).or(page.getByRole('menuitem', { name: /About/i }));

    // Common dashboard widgets (ids/classes can change; prefer headings/labels)
    this.quickLaunch = page.getByRole('heading', { name: /Quick Launch/i });
    this.timeAtWork = page.getByRole('heading', { name: /Time at Work/i }).or(page.getByText(/Time at Work/i));
    this.myActions  = page.getByRole('heading', { name: /My Actions/i }).or(page.getByText(/My Actions/i));
    this.buzzLatest = page.getByRole('heading', { name: /Buzz Latest Posts/i }).or(page.getByText(/Buzz Latest/i));
  }

  // If you ever want to navigate directly (usually you arrive here after login)
  async open() {
    await this.page.goto('/web/index.php/dashboard/index');
  }

  async expectLoaded() {
    await this.headerTitle.waitFor({ state: 'visible' });
  }

  async openUserMenu() {
    await this.userMenu.click();
  }
}

module.exports = { DashboardPage };
