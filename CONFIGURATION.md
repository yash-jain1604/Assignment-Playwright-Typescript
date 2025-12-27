# Configuration Guide

## Project Setup Details

### Project Information
- **Project Name**: Playwright TypeScript Automation
- **Version**: 1.0.0
- **Framework**: Playwright
- **Language**: TypeScript
- **Pattern**: Page Object Model (POM)
- **Target Website**: https://www.automationexercise.com/

## Environment Setup

### Required Software
1. **Node.js** (v16 or higher)
   - Download from: https://nodejs.org/

2. **npm** (comes with Node.js)
   - Verify installation: `npm --version`

3. **Git** (for version control)
   - Download from: https://git-scm.com/

### Installation Steps

```bash
# 1. Navigate to project directory
cd Assignment-Playwright\ Typescript

# 2. Install dependencies
npm install

# 3. Install Playwright browsers
npx playwright install

# 4. Verify installation
npm test -- --list
```

## Project Configuration Files

### 1. `package.json`
- Manages project dependencies and scripts
- Key dependencies: `@playwright/test`, `typescript`, `@types/node`
- Scripts defined for running tests in different modes

### 2. `tsconfig.json`
- TypeScript compiler configuration
- Targets ES2020
- Strict mode enabled for type safety
- Source maps enabled for debugging

### 3. `playwright.config.ts`
- Playwright test configuration
- Base URL set to: https://www.automationexercise.com/
- Multiple browser configurations (Chromium, Firefox, WebKit)
- Screenshot and video capture on failure
- Trace files enabled for debugging

## Running Tests

### Basic Commands

```bash
# Run all tests
npm test

# Run tests in UI mode (interactive dashboard)
npm run test:ui

# Run tests in headed mode (browser visible)
npm run test:headed

# Run tests in debug mode
npm run test:debug

# Run specific test file
npx playwright test tests/e2e-flow.spec.ts

# Run tests matching a pattern
npx playwright test -g "Search"

# Run tests in specific browser
npx playwright test --project=chromium

# Run tests with specific configuration
npx playwright test --config=playwright.config.ts
```

### Advanced Options

```bash
# Run with verbose output
npx playwright test --reporter=list

# Run with detailed report
npx playwright test --reporter=html

# Run tests in parallel
npx playwright test --workers=4

# Run tests sequentially
npx playwright test --workers=1

# Run with retries
npx playwright test --retries=3

# Run with timeout
npx playwright test --timeout=60000
```

## Project Structure Explanation

### Pages Directory (`pages/`)
Contains Page Object Model classes for different pages of the website.

**BasePage** (`basePage.ts`)
- Base class for all page objects
- Common methods: goto(), click(), fill(), getText(), etc.
- Handles page load waits and element interactions

**HomePage** (`homePage.ts`)
- Home page interactions: search, browse products
- Methods: searchProduct(), clickOnFirstProduct(), addProductToCart()

**ProductDetailsPage** (`productDetailsPage.ts`)
- Product detail page interactions
- Methods: getProductName(), getProductPrice(), addToCart()

**CartPage** (`cartPage.ts`)
- Shopping cart interactions
- Methods: getCartItems(), proceedToCheckout(), removeProductFromCart()

**CheckoutPage** (`checkoutPage.ts`)
- Checkout flow interactions
- Methods: fillCheckoutDetails(), placeOrder()

**PaymentPage** (`paymentPage.ts`)
- Payment processing interactions
- Methods: enterCardDetails(), payNow()

**LoginPage** (`loginPage.ts`)
- Authentication interactions
- Methods: login(), logout(), navigateToLogin()

### Tests Directory (`tests/`)
Contains test specifications using Playwright's test framework.

**e2e-flow.spec.ts**
- Complete end-to-end test scenarios
- 8 comprehensive E2E flow tests
- Covers: search, product view, add to cart, checkout

**product-search.spec.ts**
- Product search and browse functionality tests
- 5 test cases
- Covers: search results, product details, ratings

**cart.spec.ts**
- Shopping cart functionality tests
- 8 test cases
- Covers: add to cart, quantity, removal, checkout

### Utils Directory (`utils/`)
Contains helper files and utilities.

**testData.ts**
- Test user data and credentials
- Product search terms
- Selectors and URLs
- Payment information
- Constants for tests

**assertionHelper.ts**
- Reusable assertion methods
- Methods: assertElementVisible(), assertPageTitle(), etc.
- Ensures consistent assertion patterns

## Page Object Model (POM) Architecture

### Benefits of POM
1. **Maintainability**: Locators centralized in page classes
2. **Reusability**: Methods can be reused across tests
3. **Readability**: Test code is more readable and understandable
4. **Scalability**: Easy to add new pages and tests
5. **Flexibility**: Changes to UI only require updates in page classes

### POM Structure
```
Test Case
   ↓
Page Object (e.g., HomePage)
   ↓
BasePage Methods + Page-Specific Methods
   ↓
Playwright Methods (click, fill, etc.)
   ↓
Browser Automation
```

## Running Tests in Different Modes

### 1. Headed Mode (Browser Visible)
```bash
npm run test:headed
```
- Browser window is visible during test execution
- Useful for debugging and understanding test flow

### 2. Headless Mode (Default)
```bash
npm test
```
- Browser runs in the background
- Faster execution
- Better for CI/CD pipelines

### 3. UI Mode (Interactive)
```bash
npm run test:ui
```
- Interactive dashboard to run tests
- Can step through tests
- View test results in real-time

### 4. Debug Mode
```bash
npm run test:debug
```
- Opens Playwright Inspector
- Can pause, step through, and inspect elements
- Useful for debugging failing tests

## Viewing Test Reports

### HTML Report
```bash
npx playwright show-report
```
- Opens interactive HTML report in browser
- Shows test results, screenshots, videos
- Timeline view of test execution

### Trace Files
```bash
npx playwright show-trace playwright-report/traces/*.zip
```
- Opens Playwright Trace Viewer
- Shows network activity, DOM snapshots, console logs
- Frame-by-frame debugging

## Configuring Test Execution

### Update Timeout
In `playwright.config.ts`:
```typescript
use: {
  timeout: 30000, // milliseconds
}
```

### Configure Retries
In `playwright.config.ts`:
```typescript
retries: process.env.CI ? 2 : 0,
```

### Enable Screenshots
In `playwright.config.ts`:
```typescript
use: {
  screenshot: 'only-on-failure',
}
```

### Enable Video Recording
In `playwright.config.ts`:
```typescript
use: {
  video: 'retain-on-failure',
}
```

## Debugging Tips

### 1. Use Console.log()
```typescript
console.log('Current URL:', page.url());
```

### 2. Use Playwright Inspector
```bash
npm run test:debug
```

### 3. Use Page Screenshots
```typescript
await page.screenshot({ path: 'screenshot.png' });
```

### 4. Use Browser DevTools
```typescript
await page.pause(); // Pauses execution and opens DevTools
```

### 5. Check Trace Files
Located in `playwright-report/` folder after test failure.

## Troubleshooting

### Issue: "Browser not found"
**Solution**: Run `npx playwright install`

### Issue: "Element not found"
**Solution**: 
- Verify CSS selector using DevTools
- Use Playwright Codegen: `npm run codegen`
- Add appropriate wait: `await page.waitForSelector()`

### Issue: "Timeout waiting for element"
**Solution**:
- Increase timeout in playwright.config.ts
- Check if element is inside iframe
- Add explicit wait conditions

### Issue: "Test fails in CI but passes locally"
**Solution**:
- Run in headless mode locally: `npm test`
- Check for timing issues
- Add explicit waits instead of fixed delays

## Best Practices

1. **Use Page Object Model**: Organize code in page classes
2. **Centralize Test Data**: Keep test data in `utils/testData.ts`
3. **Use Meaningful Assertions**: Use AssertionHelper for consistency
4. **Handle Waits Properly**: Use explicit waits, not fixed delays
5. **Keep Tests Independent**: Each test should be able to run independently
6. **Add Descriptive Names**: Use clear test names that describe what's being tested
7. **Handle Dynamic Elements**: Use proper locators and waits for dynamic content
8. **Clean Up After Tests**: Navigate back to base state if needed

## Performance Optimization

### 1. Parallel Execution
Tests run in parallel by default. Configure workers:
```bash
npx playwright test --workers=4
```

### 2. Selective Test Runs
Run only specific tests:
```bash
npx playwright test -g "Search"
```

### 3. Project-Specific Runs
Run tests only on specific browser:
```bash
npx playwright test --project=chromium
```

## CI/CD Integration

### GitHub Actions Example
```yaml
- name: Run tests
  run: npm test
```

### Jenkins Example
```groovy
stage('Test') {
  steps {
    sh 'npm install'
    sh 'npm test'
  }
}
```

## Resources

- [Playwright Documentation](https://playwright.dev)
- [Playwright TypeScript API](https://playwright.dev/docs/api/class-playwright)
- [Page Object Model Guide](https://playwright.dev/docs/pom)
- [Automation Exercise](https://www.automationexercise.com)
- [TypeScript Documentation](https://www.typescriptlang.org)

---

**Version**: 1.0.0
**Last Updated**: December 27, 2025
