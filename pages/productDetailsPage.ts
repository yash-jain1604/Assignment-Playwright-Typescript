import { BasePage } from './basePage';
import { Page } from '@playwright/test';

export class ProductDetailsPage extends BasePage {
  // Locators
  private readonly productName = 'h2';
  private readonly productPrice = 'span span';
  private readonly quantityInput = '#quantity';
  private readonly addToCartButton = 'button:has-text("Add to cart")';
  private readonly productRating = '.rating';

  constructor(page: Page) {
    super(page);
  }

  async getProductName(): Promise<string> {
    const name = await this.page.locator(this.productName).first().textContent();
    return name?.trim() || '';
  }

  async getProductPrice(): Promise<string> {
    const price = await this.page.locator(this.productPrice).first().textContent();
    return price?.trim() || '';
  }

  async getProductDescription(): Promise<string> {
    const description = await this.page.locator('p').first().textContent();
    return description?.trim() || '';
  }

  async setQuantity(quantity: number) {
    await this.fill(this.quantityInput, quantity.toString());
  }

  async addToCart() {
    await this.click(this.addToCartButton);
  }

  async isProductDisplayed(): Promise<boolean> {
    const name = await this.page.locator(this.productName).first();
    return await name.isVisible();
  }

  async getRating(): Promise<string> {
    const rating = await this.page.locator(this.productRating).first().textContent();
    return rating?.trim() || '';
  }
}
