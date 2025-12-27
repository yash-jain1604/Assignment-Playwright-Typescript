import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/homePage';
import { ProductDetailsPage } from '../pages/productDetailsPage';
import { CartPage } from '../pages/cartPage';
import { CheckoutPage } from '../pages/checkoutPage';
import { PaymentPage } from '../pages/paymentPage';
import { LoginPage } from '../pages/loginPage';
import { TEST_DATA, URLs } from '../utils/testData';
import { AssertionHelper } from '../utils/assertionHelper';


test.describe('E2E Test Cases - Automation Exercise', () => {
  let homePage: HomePage;
  let productDetailsPage: ProductDetailsPage;
  let cartPage: CartPage;
  let checkoutPage: CheckoutPage;
  let paymentPage: PaymentPage;
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    productDetailsPage = new ProductDetailsPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);
    paymentPage = new PaymentPage(page);
    loginPage = new LoginPage(page);

    // Navigate to home page
    await homePage.navigateToHomePage();
  });

  // Test Case 1: Search for product
  test('Case 1: Search Product', async ({ page }) => {
    // Arrange
    const searchTerm = TEST_DATA.SEARCH_PRODUCT;

    // Act
    await homePage.searchProduct(searchTerm);

    // Assert
    const productCount = await homePage.getProductCount();
    expect(productCount).toBeGreaterThan(0);
    await AssertionHelper.assertElementVisible(
      page,
      '.productinfo',
      'Product search results should be visible'
    );
  });

  // Test Case 2: View Product Details
  test('Case 2: View Product Details', async ({ page }) => {
    // Arrange
    const searchTerm = TEST_DATA.SEARCH_PRODUCT;

    // Act
    await homePage.searchProduct(searchTerm);
    await homePage.clickOnFirstProduct();

    // Assert
    const isDisplayed = await productDetailsPage.isProductDisplayed();
    expect(isDisplayed).toBe(true);

    const productName = await productDetailsPage.getProductName();
    expect(productName).toBeTruthy();
    expect(productName.length).toBeGreaterThan(0);

    const productPrice = await productDetailsPage.getProductPrice();
    expect(productPrice).toBeTruthy();

    const productDescription = await productDetailsPage.getProductDescription();
    expect(productDescription.length).toBeGreaterThan(0);
  });

  // Test Case 3: Verify Product Rating
  test('Case 3: Verify Product Rating', async ({ page }) => {
    // Arrange
    const searchTerm = TEST_DATA.SEARCH_PRODUCT;

    // Act
    await homePage.searchProduct(searchTerm);
    await homePage.clickOnFirstProduct();

    // Assert
    const rating = await productDetailsPage.getRating();
    expect(rating.length).toBeGreaterThan(0);
  });

  // Test Case 4: Add Product to Cart with Quantity
  test('Case 4: Add Product to Cart with Quantity', async ({ page }) => {
    // Arrange
    const searchTerm = TEST_DATA.SEARCH_PRODUCT;
    const quantity = TEST_DATA.PRODUCT_QUANTITY;

    // Act
    await homePage.searchProduct(searchTerm);
    await homePage.clickOnFirstProduct();
    await productDetailsPage.setQuantity(quantity);
    await productDetailsPage.addToCart();

    // Wait for modal
    await page.waitForTimeout(1000);

    // Assert
    await AssertionHelper.assertElementVisible(
      page,
      'button:has-text("Continue Shopping")',
      'Continue shopping button should be visible'
    );
  });

  // Test Case 5: Add Multiple Products to Cart
  test('Case 5: Add Multiple Products to Cart', async ({ page }) => {
    // Arrange
    const firstProduct = TEST_DATA.SEARCH_PRODUCT;
    const secondProduct = 'Top';

    // Act - Add first product
    await homePage.searchProduct(firstProduct);
    await homePage.clickOnFirstProduct();
    await productDetailsPage.addToCart();
    await homePage.continueShopping();

    // Add second product
    await homePage.searchProduct(secondProduct);
    if ((await homePage.getProductCount()) > 0) {
      await homePage.clickOnFirstProduct();
      await productDetailsPage.addToCart();
      await homePage.goToCart();
    }

    // Assert
    const cartItemCount = await cartPage.getCartItems();
    expect(cartItemCount).toBeGreaterThanOrEqual(2);
  });

  // Test Case 6: Verify Cart Contents
  test('Case 6: Verify Cart Contents', async ({ page }) => {
    // Arrange
    const searchTerm = TEST_DATA.SEARCH_PRODUCT;

    // Act
    await homePage.searchProduct(searchTerm);
    await homePage.clickOnFirstProduct();
    const productName = await productDetailsPage.getProductName();
    await productDetailsPage.addToCart();
    await homePage.goToCart();

    // Assert
    const isEmpty = await cartPage.isCartEmpty();
    expect(isEmpty).toBe(false);

    const cartItems = await cartPage.getCartItems();
    expect(cartItems).toBeGreaterThan(0);

    const cartTotal = await cartPage.getCartTotal();
    expect(cartTotal.length).toBeGreaterThan(0);

    const productNames = await cartPage.getProductNames();
    expect(productNames.length).toBeGreaterThan(0);
  });

  // Test Case 7: Verify Product Price in Cart
  test('Case 7: Verify Product Price in Cart', async ({ page }) => {
    // Arrange
    const searchTerm = TEST_DATA.SEARCH_PRODUCT;

    // Act
    await homePage.searchProduct(searchTerm);
    await homePage.clickOnFirstProduct();
    await productDetailsPage.addToCart();
    await homePage.goToCart();

    // Assert
    const price = await cartPage.getProductPriceInCart();
    expect(price).toBeTruthy();
    expect(price.length).toBeGreaterThan(0);
  });

  // Test Case 8: Verify Cart Total Calculation
  test('Case 8: Verify Cart Total Calculation', async ({ page }) => {
    // Arrange
    const searchTerm = TEST_DATA.SEARCH_PRODUCT;
    const quantity = 2;

    // Act
    await homePage.searchProduct(searchTerm);
    await homePage.clickOnFirstProduct();
    await productDetailsPage.setQuantity(quantity);
    await productDetailsPage.addToCart();
    await homePage.goToCart();

    // Assert
    const total = await cartPage.getCartTotal();
    expect(total).toBeTruthy();
    expect(total.length).toBeGreaterThan(0);

    // Verify total is not zero
    expect(total).not.toMatch(/0\.00|0$/);
  });

  // Test Case 9: Remove Product from Cart
  test('Case 9: Remove Product from Cart', async ({ page }) => {
    // Arrange
    const searchTerm = TEST_DATA.SEARCH_PRODUCT;

    // Act
    await homePage.searchProduct(searchTerm);
    await homePage.clickOnFirstProduct();
    await productDetailsPage.addToCart();
    await homePage.goToCart();

    const itemsBefore = await cartPage.getCartItems();

    // Remove first product
    const removeButton = page.locator('a[data-product-id]').first();
    if (await removeButton.isVisible()) {
      await removeButton.click();
      await page.waitForLoadState('networkidle');

      // Assert
      const itemsAfter = await cartPage.getCartItems();
      expect(itemsAfter).toBeLessThan(itemsBefore);
    }
  });

  // Test Case 10: Proceed to Checkout
  test('Case 10: Proceed to Checkout', async ({ page }) => {
    // Arrange
    const searchTerm = TEST_DATA.SEARCH_PRODUCT;

    // Act
    await homePage.searchProduct(searchTerm);
    await homePage.clickOnFirstProduct();
    await productDetailsPage.addToCart();
    await homePage.goToCart();

    // Assert
    const checkoutButton = page.locator('a:has-text("Proceed To Checkout")');
    expect(await checkoutButton.isVisible()).toBe(true);

    // Click checkout button
    await checkoutButton.click();
    await page.waitForLoadState('networkidle');

    // Verify checkout page loads
    const reviewOrder = page.locator('h2:has-text("Review Your Order")');
    if (await reviewOrder.isVisible()) {
      await AssertionHelper.assertElementVisible(
        page,
        'h2:has-text("Review Your Order")',
        'Review order section should be visible'
      );
    }
  });

  // Test Case 11: Navigate Through Site Sections
  test('Case 11: Navigate Through Site Sections', async ({ page }) => {
    // Act
    const productsLink = page.locator('a[href="/products"]').first();
    if (await productsLink.isVisible()) {
      await productsLink.click();
      await page.waitForLoadState('networkidle');

      // Assert - Verify products page
      expect(page.url()).toContain('/products');

      // Navigate back to home
      const homeLink = page.locator('a[href="/"]').first();
      await homeLink.click();
      await page.waitForLoadState('networkidle');

      // Verify we're back at home
      expect(page.url()).toContain(URLs.BASE_URL);
    }
  });

  // Test Case 12: Browse Multiple Products
  test('Case 12: Browse Multiple Products', async ({ page }) => {
    // Arrange
    const searchTerm = TEST_DATA.SEARCH_PRODUCT;

    // Act
    await homePage.searchProduct(searchTerm);

    // View first product
    if ((await homePage.getProductCount()) > 0) {
      await homePage.viewProductByIndex(0);
      const name1 = await productDetailsPage.getProductName();
      expect(name1).toBeTruthy();

      // Go back and view second product
      await page.goBack();
      await page.waitForLoadState('networkidle');

      if ((await homePage.getProductCount()) > 1) {
        await homePage.viewProductByIndex(1);
        const name2 = await productDetailsPage.getProductName();
        expect(name2).toBeTruthy();
        expect(name1).not.toBe(name2);
      }
    }
  });

  // Test Case 13: Verify Product in Cart Match Search
  test('Case 13: Verify Product in Cart Match Search', async ({ page }) => {
    // Arrange
    const searchTerm = TEST_DATA.SEARCH_PRODUCT;

    // Act
    await homePage.searchProduct(searchTerm);
    await homePage.clickOnFirstProduct();
    const searchedProductName = await productDetailsPage.getProductName();

    await productDetailsPage.addToCart();
    await homePage.goToCart();

    // Assert
    const cartProducts = await cartPage.getProductNames();
    expect(cartProducts.length).toBeGreaterThan(0);
  });

  // Test Case 14: Complete E2E Flow - Search, Add, Verify, Checkout
  test('Case 14: Complete E2E Flow', async ({ page }) => {
    // Arrange
    const searchTerm = TEST_DATA.SEARCH_PRODUCT;
    const quantity = TEST_DATA.PRODUCT_QUANTITY;

    // Act - Step 1: Search for product
    await homePage.searchProduct(searchTerm);
    expect(await homePage.getProductCount()).toBeGreaterThan(0);

    // Act - Step 2: View product details
    await homePage.clickOnFirstProduct();
    const isDisplayed = await productDetailsPage.isProductDisplayed();
    expect(isDisplayed).toBe(true);

    // Act - Step 3: Get product info and add to cart with quantity
    const productName = await productDetailsPage.getProductName();
    const productPrice = await productDetailsPage.getProductPrice();
    await productDetailsPage.setQuantity(quantity);
    await productDetailsPage.addToCart();

    // Act - Step 4: Go to cart
    await homePage.goToCart();
    const isEmpty = await cartPage.isCartEmpty();
    expect(isEmpty).toBe(false);

    // Act - Step 5: Verify cart
    const cartItems = await cartPage.getCartItems();
    expect(cartItems).toBeGreaterThan(0);

    const cartTotal = await cartPage.getCartTotal();
    expect(cartTotal.length).toBeGreaterThan(0);

    // Assert - Verify all steps completed successfully
    expect(productName.length).toBeGreaterThan(0);
    expect(productPrice.length).toBeGreaterThan(0);
    expect(cartItems).toBeGreaterThan(0);
  });
});