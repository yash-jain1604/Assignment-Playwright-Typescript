# Playwright TypeScript E-Commerce Automation

A comprehensive end-to-end test automation project for the Automation Exercise e-commerce website using **Playwright** with **TypeScript** and the **Page Object Model (POM)** design pattern.

## Project Overview

This project demonstrates proficiency in:
- ✅ Test automation with Playwright and TypeScript
- ✅ Page Object Model (POM) design pattern implementation
- ✅ End-to-end (E2E) test scenarios
- ✅ Clean and maintainable code structure
- ✅ Comprehensive test coverage

## Website Under Test

- **URL**: https://www.automationexercise.com/
- **Scope**: E-commerce platform with product search, shopping cart, and checkout functionality

## Project Structure

```
├── pages/                          # Page Object Model classes
│   ├── basePage.ts                # Base page with common methods
│   ├── homePage.ts                # Home page object
│   ├── productDetailsPage.ts      # Product details page object
│   ├── cartPage.ts                # Shopping cart page object
│   ├── checkoutPage.ts            # Checkout page object
│   ├── paymentPage.ts             # Payment page object
│   ├── loginPage.ts               # Login page object
│   └── index.ts                   # Barrel export
├── tests/                          # Test specifications
│   ├── e2e-flow.spec.ts           # End-to-end flow tests
│   ├── product-search.spec.ts     # Product search tests
│   └── cart.spec.ts               # Shopping cart tests
├── utils/                          # Utility helpers
│   ├── testData.ts                # Test data and selectors
│   └── assertionHelper.ts         # Assertion helper functions
├── playwright.config.ts           # Playwright configuration
├── tsconfig.json                  # TypeScript configuration
├── package.json                   # Project dependencies
└── README.md                       # This file
```

## Prerequisites

- **Node.js** (v16 or higher)
- **npm** (v7 or higher)

## Installation

1. **Clone or navigate to the project directory**:
   ```bash
   cd Assignment-Playwright\ Typescript
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Install Playwright browsers** (automatically done by npm install):
   ```bash
   npx playwright install
   ```

## Configuration

### Playwright Configuration (`playwright.config.ts`)

Key configurations:
- **Base URL**: https://www.automationexercise.com/
- **Browsers**: Chromium, Firefox, WebKit
- **Timeout**: 30000ms default
- **Screenshots**: On failure
- **Videos**: On failure
- **Trace**: On first retry

### TypeScript Configuration (`tsconfig.json`)

- **Target**: ES2020
- **Module**: CommonJS
- **Strict Mode**: Enabled
- **Source Maps**: Enabled

## Running Tests

### Run all tests
```bash
npm test
```

### Run tests in UI mode (interactive)
```bash
npm run test:ui
```

### Run tests in headed mode (visible browser)
```bash
npm run test:headed
```

### Run tests with debug mode
```bash
npm run test:debug
```

### Run specific test file
```bash
npx playwright test tests/e2e-flow.spec.ts
```

### Run tests with specific browser
```bash
npx playwright test --project=chromium
```

### Run tests in headed mode for a specific browser
```bash
npx playwright test --project=chromium --headed
```

### Generate code with Codegen
```bash
npm run codegen
```

## Test Scenarios

### E2E Flow Tests (`tests/e2e-flow.spec.ts`)
1. **Search for product and verify results** - Navigate site and search functionality
2. **View product details** - Verify product information display
3. **Add product to cart with quantity** - Cart addition workflow
4. **Add multiple products to cart** - Multiple item addition
5. **View cart and verify product details** - Cart content verification
6. **Complete checkout flow** - Checkout process simulation
7. **Remove product from cart** - Product removal functionality
8. **Navigate through site sections** - Navigation testing

### Product Search Tests (`tests/product-search.spec.ts`)
1. Search for specific products
2. View product details and verify information
3. Verify product ratings
4. Browse multiple products
5. Verify product descriptions

### Shopping Cart Tests (`tests/cart.spec.ts`)
1. Add single product to cart
2. Add product with specific quantity
3. Verify cart displays product price
4. Verify cart total calculation
5. Add multiple different products
6. Verify product names in cart
7. Remove product from cart
8. Proceed to checkout from cart

## Page Object Model (POM) Structure

### BasePage (`pages/basePage.ts`)
Contains common methods for all page objects:
- Navigation methods
- Element interaction methods (click, fill, select)
- Element visibility checks
- Wait mechanisms

### HomePage (`pages/homePage.ts`)
Manages home page interactions:
- Product search
- Product selection
- Add to cart operations
- Navigation to cart

### ProductDetailsPage (`pages/productDetailsPage.ts`)
Handles product details page:
- Get product information (name, price, description)
- Set quantity
- Add to cart

### CartPage (`pages/cartPage.ts`)
Manages shopping cart:
- View cart items
- Get product details in cart
- Remove products
- Proceed to checkout

### CheckoutPage (`pages/checkoutPage.ts`)
Handles checkout flow:
- Fill checkout details
- Add order comments
- Place order

### PaymentPage (`pages/paymentPage.ts`)
Manages payment process:
- Enter card details
- Process payment
- Verify payment success

### LoginPage (`pages/loginPage.ts`)
Handles user authentication:
- Navigate to login
- Login with credentials
- Logout

## Utilities

### Test Data (`utils/testData.ts`)
- Test user data
- Product search terms
- Selectors and URLs
- Payment information

### Assertion Helper (`utils/assertionHelper.ts`)
Reusable assertion methods:
- Element visibility assertions
- Text content assertions
- URL assertions
- Element count assertions
- Element state assertions

## Best Practices Implemented

1. **Page Object Model Pattern**
   - Separation of concerns
   - Maintainable and reusable page objects
   - Locators centralized in page classes

2. **DRY Principle**
   - Reusable methods in BasePage
   - Shared utilities and helpers
   - Test data centralized

3. **Code Organization**
   - Clear folder structure
   - Logical file organization
   - Easy to navigate and understand

4. **Error Handling**
   - Proper wait strategies
   - Timeout configurations
   - Try-catch blocks for optional elements

5. **Test Data Management**
   - Centralized test data
   - Easy to update and maintain
   - Support for multiple test scenarios

6. **Reporting**
   - HTML reports
   - Screenshots on failure
   - Video recordings on failure
   - Trace files for debugging

## Debugging

### Debug Single Test
```bash
npm run test:debug
```

### View Test Report
```bash
npx playwright show-report
```

### Use Trace Viewer
```bash
npx playwright show-trace <trace-file>
```

## CI/CD Integration

This project can be integrated with CI/CD pipelines:
- GitHub Actions
- Jenkins
- GitLab CI
- Azure DevOps

Configuration in `playwright.config.ts` includes CI-specific settings.

## Extending the Project

### Add New Page Object
1. Create new file in `pages/` directory
2. Extend `BasePage` class
3. Add page-specific locators and methods
4. Export from `pages/index.ts`

### Add New Test Suite
1. Create new file in `tests/` directory with `.spec.ts` extension
2. Import required page objects
3. Use `test.describe()` for grouping
4. Write test cases with descriptive names

### Add New Test Data
1. Update `utils/testData.ts`
2. Add new data in appropriate section
3. Use in test cases

## Troubleshooting

### Tests Not Running
- Ensure Node.js and npm are installed
- Run `npm install` to install dependencies
- Check that browsers are installed: `npx playwright install`

### Element Not Found
- Verify selectors in page objects match current website
- Use Codegen to generate correct selectors
- Check if element is within iframe

### Timeout Issues
- Increase timeout in playwright.config.ts
- Use explicit waits for dynamic elements
- Check network connectivity

### Browser Connection Issues
- Clear cache: `npx playwright install --with-deps`
- Run in headed mode to debug: `npm run test:headed`

## Contributing

1. Maintain POM structure for new tests
2. Follow naming conventions
3. Add comments for complex logic
4. Update documentation
5. Test locally before committing

## License

ISC

## Author

Created for Automation Exercise assessment

## References

- [Playwright Documentation](https://playwright.dev)
- [Playwright TypeScript](https://playwright.dev/docs/intro)
- [Page Object Model Pattern](https://playwright.dev/docs/pom)
- [Automation Exercise](https://www.automationexercise.com)

---

**Last Updated**: December 27, 2025
**Version**: 1.0.0
