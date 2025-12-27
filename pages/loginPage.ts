import { BasePage } from './basePage';
import { Page } from '@playwright/test';

export class LoginPage extends BasePage {
  // Locators
  private readonly emailInput = 'input[data-qa="login-email"]';
  private readonly passwordInput = 'input[data-qa="login-password"]';
  private readonly loginButton = 'button[data-qa="login-button"]';
  private readonly logoutLink = 'a[href="/logout"]';
  private readonly userNameDisplay = 'b:has-text("Logged in as")';

  constructor(page: Page) {
    super(page);
  }

  async navigateToLogin() {
    const loginLink = this.page.locator('a[href="/login"]');
    await loginLink.click();
    await this.waitForPageLoad();
  }

  async login(email: string, password: string) {
    await this.fill(this.emailInput, email);
    await this.fill(this.passwordInput, password);
    await this.click(this.loginButton);
    await this.waitForPageLoad();
  }

  async logout() {
    const logoutLink = this.page.locator(this.logoutLink);
    if (await logoutLink.isVisible()) {
      await logoutLink.click();
      await this.waitForPageLoad();
    }
  }

  async isUserLoggedIn(): Promise<boolean> {
    return await this.isElementVisible(this.userNameDisplay);
  }
}
