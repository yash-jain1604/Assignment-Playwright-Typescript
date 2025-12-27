import { BasePage } from './basePage';
import { Page } from '@playwright/test';

export class CheckoutPage extends BasePage {
  // Locators
  private readonly reviewOrderMessage = 'h2:has-text("Review Your Order")';
  private readonly commentTextarea = 'textarea[name="message"]';
  private readonly placeOrderButton = 'a:has-text("Place Order")';
  private readonly paymentButton = 'button:has-text("Pay with Stripe")';

  constructor(page: Page) {
    super(page);
  }

  async isReviewOrderDisplayed(): Promise<boolean> {
    return await this.isElementVisible(this.reviewOrderMessage);
  }

  async addOrderComment(comment: string) {
    await this.fill(this.commentTextarea, comment);
  }

  async placeOrder() {
    const orderButton = this.page.locator('a:has-text("Place Order")');
    await orderButton.click();
    await this.waitForPageLoad();
  }

  async getOrderSummary(): Promise<string> {
    const summary = await this.page.locator('table tbody tr').count();
    return summary.toString();
  }

  async fillCheckoutDetails(
    firstName: string,
    lastName: string,
    email: string,
    phone: string,
    address: string,
    city: string,
    state: string,
    zipCode: string,
    country: string
  ) {
    // Fill first name
    await this.fill('input[data-qa="first-name"]', firstName);
    // Fill last name
    await this.fill('input[data-qa="last-name"]', lastName);
    // Fill email
    await this.fill('input[data-qa="email"]', email);
    // Fill phone
    await this.fill('input[data-qa="phone"]', phone);
    // Fill address
    await this.fill('input[data-qa="address"]', address);
    // Fill city
    await this.fill('input[data-qa="city"]', city);
    // Fill state
    await this.fill('input[data-qa="state"]', state);
    // Fill zip code
    await this.fill('input[data-qa="zipcode"]', zipCode);
    // Select country
    await this.selectOption('select[data-qa="country"]', country);
  }
}
