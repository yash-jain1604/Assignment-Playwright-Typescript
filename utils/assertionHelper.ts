import { Page, expect } from '@playwright/test';

export class AssertionHelper {
  static async assertElementVisible(page: Page, selector: string, message?: string) {
    const element = page.locator(selector);
    await expect(element).toBeVisible({ timeout: 10000 });
  }

  static async assertElementText(page: Page, selector: string, expectedText: string) {
    const element = page.locator(selector);
    await expect(element).toContainText(expectedText);
  }

  static async assertURL(page: Page, expectedURL: string) {
    expect(page.url()).toContain(expectedURL);
  }

  static async assertPageTitle(page: Page, expectedTitle: string) {
    await expect(page).toHaveTitle(expectedTitle);
  }

  static async assertElementCount(page: Page, selector: string, expectedCount: number) {
    const elements = page.locator(selector);
    await expect(elements).toHaveCount(expectedCount);
  }

  static async assertElementEnabled(page: Page, selector: string) {
    const element = page.locator(selector);
    await expect(element).toBeEnabled();
  }

  static async assertElementDisabled(page: Page, selector: string) {
    const element = page.locator(selector);
    await expect(element).toBeDisabled();
  }
}
