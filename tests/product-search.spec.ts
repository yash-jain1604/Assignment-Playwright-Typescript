import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/homePage';
import { ProductDetailsPage } from '../pages/productDetailsPage';
import { CartPage } from '../pages/cartPage';
import { TEST_DATA } from '../utils/testData';

test.describe('Product Search and Browse Tests', () => {
  let homePage: HomePage;
  let productDetailsPage: ProductDetailsPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    productDetailsPage = new ProductDetailsPage(page);
    await homePage.navigateToHomePage();
  });

  test('Test 1: Search for specific product', async ({ page }) => {
    await homePage.searchProduct(TEST_DATA.SEARCH_PRODUCT);
    const count = await homePage.getProductCount();
    expect(count).toBeGreaterThan(0);
  });

  test('Test 2: View product details and verify information', async ({ page }) => {
    await homePage.searchProduct(TEST_DATA.SEARCH_PRODUCT);
    await homePage.clickOnFirstProduct();

    const isDisplayed = await productDetailsPage.isProductDisplayed();
    expect(isDisplayed).toBe(true);

    const name = await productDetailsPage.getProductName();
    expect(name).toBeTruthy();

    const price = await productDetailsPage.getProductPrice();
    expect(price).toBeTruthy();
  });

  test('Test 3: Verify product has rating', async ({ page }) => {
    await homePage.searchProduct(TEST_DATA.SEARCH_PRODUCT);
    await homePage.clickOnFirstProduct();

    const rating = await productDetailsPage.getRating();
    expect(rating.length).toBeGreaterThan(0);
  });

  test('Test 4: View multiple products by browsing', async ({ page }) => {
    await homePage.searchProduct(TEST_DATA.SEARCH_PRODUCT);

    // View first product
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
  });

  test('Test 5: Verify product description availability', async ({ page }) => {
    await homePage.searchProduct(TEST_DATA.SEARCH_PRODUCT);
    await homePage.clickOnFirstProduct();

    const description = await productDetailsPage.getProductDescription();
    expect(description.length).toBeGreaterThan(0);
  });
});
