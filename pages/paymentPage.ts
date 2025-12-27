import { BasePage } from './basePage';
import { Page } from '@playwright/test';

export class PaymentPage extends BasePage {
  // Locators
  private readonly cardNameInput = 'input[data-qa="name-on-card"]';
  private readonly cardNumberInput = 'input[data-qa="card-number"]';
  private readonly cvvInput = 'input[data-qa="cvc"]';
  private readonly expiryMonthInput = 'input[data-qa="exp-month"]';
  private readonly expiryYearInput = 'input[data-qa="exp-year"]';
  private readonly payButton = 'button[id="submit"]';
  private readonly successMessage = 'div:has-text("success")';

  constructor(page: Page) {
    super(page);
  }

  async enterCardDetails(
    cardName: string,
    cardNumber: string,
    cvv: string,
    expiryMonth: string,
    expiryYear: string
  ) {
    await this.fill(this.cardNameInput, cardName);
    await this.fill(this.cardNumberInput, cardNumber);
    await this.fill(this.cvvInput, cvv);
    await this.fill(this.expiryMonthInput, expiryMonth);
    await this.fill(this.expiryYearInput, expiryYear);
  }

  async payNow() {
    await this.click(this.payButton);
    await this.waitForPageLoad();
  }

  async isPaymentSuccessful(): Promise<boolean> {
    // Check for success message after payment
    const successMsg = this.page.locator('div').filter({ hasText: /success|Thank you|Order received/i });
    return await successMsg.isVisible();
  }

  async getOrderConfirmationDetails(): Promise<string> {
    const message = await this.page.locator('div[class*="alert"]').first().textContent();
    return message?.trim() || '';
  }
}
