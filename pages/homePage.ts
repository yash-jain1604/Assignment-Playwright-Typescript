import { BasePage } from './basePage';
import { Page } from '@playwright/test';

export class HomePage extends BasePage {
  // Locators
  private readonly searchInput = 'input[placeholder="Search"]';
  private readonly searchButton = 'button[type="submit"]';
  private readonly productItems = '.productinfo';
  private readonly viewProductButton = 'a[href="#"]';
  private readonly cartButton = 'a[href="/view_cart"]';
  private readonly continueShoppingButton = 'button:has-text("Continue Shopping")';

  constructor(page: Page) {
    super(page);
  }

  async navigateToHomePage() {
    await this.goto('');
    await this.waitForPageLoad();
  }

  async searchProduct(productName: string) {
    await this.fill(this.searchInput, productName);
    await this.click(this.searchButton);
    await this.waitForPageLoad();
  }

  async getProductCount(): Promise<number> {
    const products = await this.page.locator(this.productItems).count();
    return products;
  }

  async clickOnFirstProduct() {
    const firstProduct = this.page.locator('.productinfo').first();
    const viewLink = firstProduct.locator('a[href*="product_details"]');
    await viewLink.click();
    await this.waitForPageLoad();
  }

  async viewProductByIndex(index: number) {
    const products = this.page.locator('.productinfo');
    const product = products.nth(index);
    const viewLink = product.locator('a[href*="product_details"]');
    await viewLink.click();
    await this.waitForPageLoad();
  }

  async addProductToCart() {
    const addToCartButton = this.page.locator('button:has-text("Add to cart")').first();
    await addToCartButton.click();
  }

  async continueShopping() {
    const continueButton = this.page.locator('button:has-text("Continue Shopping")');
    if (await continueButton.isVisible()) {
      await continueButton.click();
    }
  }

  async goToCart() {
    const cartLink = this.page.locator('a[href="/view_cart"]').first();
    await cartLink.click();
    await this.waitForPageLoad();
  }
}
