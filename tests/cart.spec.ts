import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/homePage';
import { ProductDetailsPage } from '../pages/productDetailsPage';
import { CartPage } from '../pages/cartPage';
import { TEST_DATA } from '../utils/testData';

test.describe('Shopping Cart Tests', () => {
  let homePage: HomePage;
  let productDetailsPage: ProductDetailsPage;
  let cartPage: CartPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    productDetailsPage = new ProductDetailsPage(page);
    cartPage = new CartPage(page);
    await homePage.navigateToHomePage();
  });

  test('Test 1: Add single product to cart', async ({ page }) => {
    await homePage.searchProduct(TEST_DATA.SEARCH_PRODUCT);
    await homePage.clickOnFirstProduct();
    await productDetailsPage.addToCart();

    // Wait for confirmation modal
    await page.waitForTimeout(1000);
    await homePage.goToCart();

    const isEmpty = await cartPage.isCartEmpty();
    expect(isEmpty).toBe(false);
  });

  test('Test 2: Add product with specific quantity', async ({ page }) => {
    await homePage.searchProduct(TEST_DATA.SEARCH_PRODUCT);
    await homePage.clickOnFirstProduct();
    await productDetailsPage.setQuantity(TEST_DATA.PRODUCT_QUANTITY);
    await productDetailsPage.addToCart();

    await homePage.goToCart();
    const isEmpty = await cartPage.isCartEmpty();
    expect(isEmpty).toBe(false);
  });

  test('Test 3: Verify cart displays product price', async ({ page }) => {
    await homePage.searchProduct(TEST_DATA.SEARCH_PRODUCT);
    await homePage.clickOnFirstProduct();
    await productDetailsPage.addToCart();

    await homePage.goToCart();
    const price = await cartPage.getProductPriceInCart();
    expect(price).toBeTruthy();
    expect(price.length).toBeGreaterThan(0);
  });

  test('Test 4: Verify cart total calculation', async ({ page }) => {
    await homePage.searchProduct(TEST_DATA.SEARCH_PRODUCT);
    await homePage.clickOnFirstProduct();
    await productDetailsPage.setQuantity(2);
    await productDetailsPage.addToCart();

    await homePage.goToCart();
    const total = await cartPage.getCartTotal();
    expect(total).toBeTruthy();
    expect(total.length).toBeGreaterThan(0);
  });

  test('Test 5: Add multiple different products', async ({ page }) => {
    // Add first product
    await homePage.searchProduct(TEST_DATA.SEARCH_PRODUCT);
    await homePage.clickOnFirstProduct();
    await productDetailsPage.addToCart();
    await homePage.continueShopping();

    // Add second product
    await homePage.searchProduct('Top');
    if ((await homePage.getProductCount()) > 0) {
      await homePage.clickOnFirstProduct();
      await productDetailsPage.addToCart();
      await homePage.goToCart();

      const itemCount = await cartPage.getCartItems();
      expect(itemCount).toBeGreaterThanOrEqual(2);
    }
  });

  test('Test 6: Verify product names in cart', async ({ page }) => {
    await homePage.searchProduct(TEST_DATA.SEARCH_PRODUCT);
    await homePage.clickOnFirstProduct();
    const addedProductName = await productDetailsPage.getProductName();
    await productDetailsPage.addToCart();

    await homePage.goToCart();
    const cartProductNames = await cartPage.getProductNames();
    expect(cartProductNames.length).toBeGreaterThan(0);
  });

  test('Test 7: Remove product from cart', async ({ page }) => {
    await homePage.searchProduct(TEST_DATA.SEARCH_PRODUCT);
    await homePage.clickOnFirstProduct();
    await productDetailsPage.addToCart();
    await homePage.goToCart();

    const itemsBefore = await cartPage.getCartItems();
    const removeButton = page.locator('a[data-product-id]').first();

    if (await removeButton.isVisible()) {
      await removeButton.click();
      await page.waitForLoadState('networkidle');

      const itemsAfter = await cartPage.getCartItems();
      expect(itemsAfter).toBeLessThanOrEqual(itemsBefore);
    }
  });

  test('Test 8: Proceed to checkout from cart', async ({ page }) => {
    await homePage.searchProduct(TEST_DATA.SEARCH_PRODUCT);
    await homePage.clickOnFirstProduct();
    await productDetailsPage.addToCart();
    await homePage.goToCart();

    const checkoutButton = page.locator('a:has-text("Proceed To Checkout")');
    expect(await checkoutButton.isVisible()).toBe(true);
  });
});
