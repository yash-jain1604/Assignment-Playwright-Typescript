# Quick Start Guide

## 5-Minute Setup

### Step 1: Install Dependencies
```bash
cd Assignment-Playwright\ Typescript
npm install
```

### Step 2: Install Browsers
```bash
npx playwright install
```

### Step 3: Run Tests
```bash
npm test
```

### Step 4: View Results
```bash
npx playwright show-report
```

## Project Overview

**What's Inside**:
- ✅ 8 E2E test scenarios
- ✅ 5 Product search tests
- ✅ 8 Shopping cart tests
- ✅ Complete POM structure
- ✅ Utility helpers
- ✅ Detailed documentation

**Test Coverage**:
- 🔍 Product search and filtering
- 📦 Product details viewing
- 🛒 Add to cart functionality
- 💳 Checkout simulation
- 🔄 Multiple product handling
- ❌ Product removal
- 📊 Cart calculations

## Key Commands

| Command | Purpose |
|---------|---------|
| `npm test` | Run all tests |
| `npm run test:headed` | Run tests with visible browser |
| `npm run test:ui` | Run tests in interactive UI mode |
| `npm run test:debug` | Run tests in debug mode |
| `npm run codegen` | Generate test code from browser actions |

## File Structure

```
Assignment-Playwright Typescript/
├── pages/              # Page Object Model classes
├── tests/              # Test specifications
├── utils/              # Helper utilities
├── playwright.config.ts    # Configuration
├── tsconfig.json           # TypeScript config
├── package.json            # Dependencies
├── README.md               # Full documentation
└── CONFIGURATION.md        # Detailed configuration guide
```

## How Tests Work

### Test Execution Flow
1. **Initialize Page Objects** - Create instances of page classes
2. **Navigate to Website** - Go to https://www.automationexercise.com/
3. **Perform Actions** - Search, click, add to cart, etc.
4. **Verify Results** - Assert expected outcomes
5. **Generate Report** - Create HTML report with screenshots

### Example Test
```typescript
test('Search and add product to cart', async ({ page }) => {
  const homePage = new HomePage(page);
  
  // Navigate
  await homePage.navigateToHomePage();
  
  // Search
  await homePage.searchProduct('Dress');
  
  // Verify
  const count = await homePage.getProductCount();
  expect(count).toBeGreaterThan(0);
});
```

## Troubleshooting Quick Fixes

| Issue | Solution |
|-------|----------|
| Browsers not found | Run: `npx playwright install` |
| Tests timeout | Increase timeout in `playwright.config.ts` |
| Element not found | Use Codegen: `npm run codegen` |
| TypeScript errors | Run: `npx tsc --noEmit` |

## Next Steps

1. **Explore Page Objects**: Check `pages/` directory
2. **Review Tests**: Look at `tests/` directory
3. **Run Tests**: Execute `npm test`
4. **View Report**: Open HTML report
5. **Modify Tests**: Add your own test scenarios
6. **Debug**: Use `npm run test:debug` for investigation

## Test Data

Located in `utils/testData.ts`:
- **Product to search**: "Dress"
- **Quantity for cart**: 2
- **Test user details**: First name, email, phone, etc.
- **Payment info**: Test card numbers
- **Selectors**: CSS selectors for elements

## Adding New Tests

1. Create file in `tests/` with `.spec.ts` extension
2. Import page objects:
   ```typescript
   import { HomePage } from '../pages/homePage';
   ```
3. Create test:
   ```typescript
   test('Your test name', async ({ page }) => {
     const homePage = new HomePage(page);
     // Test code here
   });
   ```

## Browser Compatibility

Tests run on:
- ✅ Chromium (Latest)
- ✅ Firefox (Latest)
- ✅ WebKit (Safari equivalent)
- ✅ Mobile Chrome
- ✅ Mobile Safari

## Performance Tips

1. **Parallel Execution** (default): Tests run simultaneously
2. **Selective Tests**: Run only specific tests
3. **Single Browser**: Test on one browser first
4. **Headless Mode**: Faster than headed mode

## Getting Help

1. **Check README.md** - Comprehensive documentation
2. **Check CONFIGURATION.md** - Detailed setup guide
3. **Playwright Docs** - https://playwright.dev
4. **Trace Viewer** - Debug tool in Playwright
5. **Inspector** - Built-in debugging tool

## Common Next Steps

### Modify Test Data
Edit `utils/testData.ts` with your values.

### Add Custom Assertions
Add methods to `utils/assertionHelper.ts`.

### Add New Page
Create new file in `pages/` extending `BasePage`.

### Run Specific Browser
```bash
npx playwright test --project=firefox
```

### Generate New Test
```bash
npm run codegen
```

---

**Ready to start?** Run `npm test` and check the results!
