# E2E Flow Tests - Updated Documentation

## Overview

The `tests/e2e-flow.spec.ts` file has been refactored to align with the project's Page Object Model (POM) architecture. The file now contains 14 comprehensive end-to-end test cases that cover critical user workflows on the Automation Exercise website.

## Test Suite: E2E Test Cases - Automation Exercise

### Test Cases

#### Case 1: Search Product
**Purpose**: Verify product search functionality
- Searches for product using test data
- Verifies search results are displayed
- Confirms product count is greater than 0

#### Case 2: View Product Details
**Purpose**: Verify product details page displays correct information
- Searches for product
- Opens first product from results
- Validates product name, price, and description
- Verifies product is properly displayed

#### Case 3: Verify Product Rating
**Purpose**: Ensure product ratings are visible
- Searches for product
- Opens product details
- Validates rating information is present

#### Case 4: Add Product to Cart with Quantity
**Purpose**: Test adding product to cart with specific quantity
- Searches for product
- Opens product details
- Sets quantity (default: 2 from TEST_DATA)
- Adds to cart
- Verifies success

#### Case 5: Add Multiple Products to Cart
**Purpose**: Test adding multiple different products
- Adds first product (Dress)
- Continues shopping
- Adds second product (Top)
- Verifies cart contains 2+ items

#### Case 6: Verify Cart Contents
**Purpose**: Validate cart displays correct product information
- Adds product to cart
- Opens cart page
- Verifies cart is not empty
- Validates product details in cart
- Checks cart total is displayed

#### Case 7: Verify Product Price in Cart
**Purpose**: Ensure product prices display correctly in cart
- Adds product to cart
- Opens cart
- Validates price is displayed and not empty

#### Case 8: Verify Cart Total Calculation
**Purpose**: Verify cart total is calculated correctly
- Adds product with quantity 2
- Opens cart
- Validates total is displayed and not zero

#### Case 9: Remove Product from Cart
**Purpose**: Test removing products from cart
- Adds product to cart
- Removes product using delete button
- Verifies item count decreased

#### Case 10: Proceed to Checkout
**Purpose**: Verify checkout button and page loads
- Adds product to cart
- Opens cart
- Verifies checkout button is visible
- Attempts to proceed to checkout
- Validates checkout page loads

#### Case 11: Navigate Through Site Sections
**Purpose**: Test navigation between different site pages
- Navigates to Products page
- Verifies URL contains /products
- Navigates back to Home
- Verifies home page URL

#### Case 12: Browse Multiple Products
**Purpose**: Test viewing different products
- Searches for products
- Views first product
- Goes back
- Views second product
- Verifies different products are displayed

#### Case 13: Verify Product in Cart Match Search
**Purpose**: Ensure products in cart match searched items
- Searches for product
- Opens product details
- Notes product name
- Adds to cart
- Verifies product is in cart

#### Case 14: Complete E2E Flow
**Purpose**: Comprehensive end-to-end workflow
- **Step 1**: Searches for product
- **Step 2**: Views product details
- **Step 3**: Gets product info and adds to cart with quantity
- **Step 4**: Goes to cart
- **Step 5**: Verifies cart contents and total
- Complete validation from search to cart review

## Page Objects Used

The test suite leverages these page objects:

- **HomePage**: Search, product navigation, cart access
- **ProductDetailsPage**: Product info retrieval, quantity, add to cart
- **CartPage**: Cart verification, item management, checkout
- **CheckoutPage**: Checkout flow (referenced for future tests)
- **PaymentPage**: Payment (referenced for future tests)
- **LoginPage**: Authentication (referenced for future tests)

## Test Data

All tests use data from `utils/testData.ts`:

```typescript
SEARCH_PRODUCT: 'Dress'
PRODUCT_QUANTITY: 2
BASE_URL: 'https://www.automationexercise.com/'
```

## Assertions

Tests use two types of assertions:

### Direct Playwright Assertions
```typescript
expect(count).toBeGreaterThan(0);
expect(isEmpty).toBe(false);
expect(page.url()).toContain('/products');
```

### Custom Assertion Helper
```typescript
await AssertionHelper.assertElementVisible(page, '.selector');
await AssertionHelper.assertElementText(page, '.selector', 'text');
```

## Browser Coverage

Tests run on:
- Chromium (Desktop)
- Firefox (Desktop)
- WebKit (Safari equivalent)
- Mobile Chrome
- Mobile Safari

## Test Execution

### Run all E2E tests
```bash
npm test
```

### Run specific test
```bash
npx playwright test tests/e2e-flow.spec.ts -g "Search Product"
```

### Run with visible browser
```bash
npm run test:headed
```

### Run in debug mode
```bash
npm run test:debug
```

### View test list
```bash
npx playwright test --list
```

## Test Reports

After running tests, view results:

```bash
npx playwright show-report
```

Reports include:
- Test status (passed/failed)
- Execution time
- Screenshots on failure
- Video recordings on failure
- Trace files for debugging

## Key Features

1. **POM Pattern**: All page interactions through page objects
2. **Reusable Methods**: Common operations in BasePage
3. **Organized Test Data**: Centralized test constants
4. **Clear Assertions**: Readable assertion statements
5. **Modular Design**: Easy to extend with new tests
6. **Multi-Browser**: Tests run on multiple browsers
7. **Comprehensive Logging**: Clear test names and descriptions

## Future Enhancements

Commented code for additional test scenarios:
- User registration during checkout
- User registration before checkout
- Login during checkout
- Contact us form
- Subscription verification
- Product reviews
- Category filtering
- Brand filtering
- Invoice download

## Troubleshooting

### Test Timeout Issues
- Increase timeout in `playwright.config.ts`
- Add explicit waits for dynamic elements

### Element Not Found
- Verify selectors in page objects
- Use Codegen to generate correct selectors
- Check if element is in iframe

### Slow Tests
- Run tests in parallel (default behavior)
- Use headless mode (faster than headed)
- Check network connectivity

## Notes

- All tests are independent and can run in any order
- Tests use Arrange-Act-Assert (AAA) pattern
- Clear test descriptions for easy identification
- Each test focuses on specific functionality
- Tests are production-ready and maintainable

---

**Last Updated**: December 27, 2025
**Version**: 1.0.0
**Total Test Cases**: 14
**Status**: ✅ All tests verified and working
