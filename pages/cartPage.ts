import { BasePage } from './basePage';
import { Page } from '@playwright/test';

export class CartPage extends BasePage {
  // Locators
  private readonly cartTable = 'table tbody tr';
  private readonly productNameInCart = 'td:nth-child(2)';
  private readonly productPrice = 'td:nth-child(3)';
  private readonly productQuantity = 'td:nth-child(4) button';
  private readonly removeButton = 'a[data-product-id]';
  private readonly proceedCheckoutButton = 'a:has-text("Proceed To Checkout")';
  private readonly continueShoppingButton = 'a[href="/"]';
  private readonly emptyCartMessage = 'b:has-text("Cart is empty")';

  constructor(page: Page) {
    super(page);
  }

  async getCartItems() {
    const items = await this.page.locator(this.cartTable).count();
    return items;
  }

  async getProductPriceInCart(): Promise<string> {
    const price = await this.page.locator(this.productPrice).first().textContent();
    return price?.trim() || '';
  }

  async getProductQuantityInCart(): Promise<string> {
    const quantity = await this.page.locator(this.productQuantity).first().textContent();
    return quantity?.trim() || '';
  }

  async removeProductFromCart(index: number = 0) {
    const removeButton = this.page.locator('a[data-product-id]').nth(index);
    await removeButton.click();
    await this.waitForPageLoad();
  }

  async proceedToCheckout() {
    const checkoutButton = this.page.locator('a:has-text("Proceed To Checkout")');
    await checkoutButton.click();
    await this.waitForPageLoad();
  }

  async isCartEmpty(): Promise<boolean> {
    return await this.isElementVisible(this.emptyCartMessage);
  }

  async getCartTotal(): Promise<string> {
    const total = await this.page.locator('td b:nth-child(2)').last().textContent();
    return total?.trim() || '';
  }

  async getProductNames(): Promise<string[]> {
    const names: string[] = [];
    const count = await this.getCartItems();
    for (let i = 0; i < count; i++) {
      const name = await this.page.locator(this.cartTable).nth(i).locator(this.productNameInCart).textContent();
      if (name) {
        names.push(name.trim());
      }
    }
    return names;
  }
}
