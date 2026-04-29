# Playwright Test Automation Framework

A comprehensive Playwright test automation framework built with JavaScript/ES modules, featuring Page Object Model (POM), data management, utilities, and CI/CD integration.

## Table of Contents

- [Features](#features)
- [Project Structure](#project-structure)
- [Installation & Setup](#installation--setup)
- [Configuration](#configuration)
- [Running Tests](#running-tests)
- [Writing Tests](#writing-tests)
- [Page Object Model](#page-object-model)
- [Test Data Management](#test-data-management)
- [Utilities & Helpers](#utilities--helpers)
- [Reporting](#reporting)
- [CI/CD Integration](#cicd-integration)
- [Advanced Features](#advanced-features)

## Features

✅ **Page Object Model (POM)** - Encapsulated page interactions for maintainability  
✅ **Multi-Environment Support** - Dev, Staging, Production configurations  
✅ **Test Data Management** - JSON fixtures and dynamic data generation with Faker  
✅ **Custom Utilities** - Helper functions for common automation tasks  
✅ **Cross-Browser Testing** - Chromium, Firefox, WebKit browsers  
✅ **Mobile Testing** - Pixel 5 and iPhone 12 device profiles  
✅ **HTML Reports** - Comprehensive test reports with screenshots  
✅ **Screenshots & Videos** - Automatically captured on test failures  
✅ **CI/CD Integration** - GitHub Actions workflow included  
✅ **Custom Fixtures** - Setup/teardown logic and mock data  
✅ **Parallel Execution** - Run tests in parallel for faster execution  
✅ **API Testing** - Integrated API request testing  

## Project Structure

```
FrameworkUsingAI/
├── tests/
│   ├── pages/                 # Page Object Models
│   │   ├── homePage.js
│   │   └── searchPage.js
│   ├── utils/                 # Utilities & Helpers
│   │   ├── helpers.js         # Common utility functions
│   │   └── dataGenerator.js   # Faker-based data generation
│   ├── fixtures/              # Test data & fixtures
│   │   ├── testData.json
│   │   └── customFixtures.js  # Custom Playwright fixtures
│   ├── example.spec.js        # Example tests
│   └── advanced.spec.js       # Advanced test examples
├── reports/                   # Test reports & artifacts
│   ├── html/
│   ├── test-results.json
│   └── test-results/
├── .github/workflows/         # CI/CD workflows
│   └── playwright-tests.yml
├── .env                       # Environment configuration
├── playwright.config.js       # Playwright configuration
├── package.json              # Project dependencies
└── README.md                 # This file
```

## Installation & Setup

### Prerequisites
- Node.js 18+ installed
- npm or yarn

### Steps

1. **Clone/Navigate to the project**
   ```bash
   cd FrameworkUsingAI
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install Playwright browsers**
   ```bash
   npx playwright install
   ```

4. **Configure environment variables**
   - Update `.env` file with your test environment URLs and credentials

## Configuration

### Environment Configuration (.env)

```env
ENV=dev                              # dev, staging, or prod
BASE_URL_DEV=http://localhost:3000
BASE_URL_STAGING=https://staging.example.com
BASE_URL_PROD=https://www.example.com
TEST_USERNAME=testuser@example.com
TEST_PASSWORD=TestPassword123!
HEADLESS=true                        # Run in headless mode
```

### Playwright Configuration (playwright.config.js)

- **Multi-browser support**: Chromium, Firefox, WebKit
- **Mobile device testing**: Pixel 5, iPhone 12
- **Reporting**: HTML, JSON, JUnit XML
- **Screenshots**: Captured on failure
- **Videos**: Recorded on failure
- **Trace**: Collected on first retry
- **Parallel execution**: Configurable workers
- **Timeout**: 30 seconds global, 5 seconds for assertions

## Running Tests

### Run all tests
```bash
npm test
```

### Run tests in specific environment
```bash
npm run test:dev        # Dev environment
npm run test:staging    # Staging environment
npm run test:prod       # Production environment
```

### Run tests on specific browser
```bash
npm run test:chromium   # Chrome/Chromium only
npm run test:firefox    # Firefox only
npm run test:webkit     # Safari/WebKit only
```

### Run tests with options
```bash
npm run test:parallel   # Run in parallel (4 workers)
npm run test:debug      # Debug mode with Inspector
npm run test:ui         # UI mode for interactive testing
```

### View test reports
```bash
npm run report          # Open HTML report
```

## Writing Tests

### Basic Test Structure

```javascript
import { test, expect } from '@playwright/test';
import { HomePage } from './pages/homePage.js';
import { generateUser } from './utils/dataGenerator.js';
import { logMessage } from './utils/helpers.js';

test.describe('Home Page Tests', () => {
  let homePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
  });

  test('should load home page successfully', async ({ page }) => {
    logMessage('Starting: Home page test');
    await homePage.navigateTo();
    
    const pageTitle = await homePage.getPageTitle();
    expect(pageTitle).toBeTruthy();
  });
});
```

## Page Object Model

### Creating a Page Object

```javascript
export class HomePage {
  constructor(page) {
    this.page = page;
    this.searchBox = page.locator('input[placeholder="Search"]');
    this.searchButton = page.locator('button[type="submit"]');
  }

  async navigateTo(baseURL = '') {
    await this.page.goto(baseURL || '/', { waitUntil: 'networkidle' });
  }

  async performSearch(query) {
    await this.searchBox.fill(query);
    await this.searchButton.click();
  }
}
```

### Using Page Objects in Tests

```javascript
let homePage;

test.beforeEach(async ({ page }) => {
  homePage = new HomePage(page);
});

test('search functionality', async () => {
  await homePage.navigateTo();
  await homePage.performSearch('Playwright');
});
```

## Test Data Management

### Using Static Test Data

```javascript
import testData from './fixtures/testData.json';

test('search with keywords', async () => {
  for (const keyword of testData.searchKeywords) {
    // Perform search with keyword
  }
});
```

### Generating Dynamic Test Data

```javascript
import { 
  generateUser, 
  generateProduct, 
  generateOrder 
} from './utils/dataGenerator.js';

test('create new user', async () => {
  const user = generateUser();
  // Use user.firstName, user.email, user.password, etc.
});
```

### Available Data Generators

- `generateUser()` - User with firstName, lastName, email, password, phone
- `generateUsers(count)` - Multiple users
- `generateProduct()` - Product with name, description, price, category
- `generateProducts(count)` - Multiple products
- `generateAddress()` - Address data
- `generateOrder()` - Order with items and total
- `generateBlogPost()` - Blog post with title, content, author
- `generateCreditCard()` - Credit card details
- `generateCompany()` - Company information
- `generateComment()` - User comments

## Utilities & Helpers

### Available Utility Functions

```javascript
// Date functions
getTodayDate(format)           // Get today's date (YYYY-MM-DD, DD/MM/YYYY, etc.)
convertDate(date, format)      // Convert date to specific format

// Wait and timing
wait(milliseconds)             // Wait for specified time
retryWithBackoff(fn, maxAttempts, delay)  // Retry with exponential backoff

// String generation
generateRandomString(length)   // Generate random alphanumeric string
generateRandomNumber(min, max) // Generate random number in range

// Validation
isValidEmail(email)            // Validate email format

// Array operations
extractFromArray(data, key)    // Extract values from array of objects
arraysEqual(arr1, arr2)        // Compare two arrays

// Object operations
deepCopy(obj)                  // Create deep copy of object

// Currency & formatting
formatCurrency(amount, currency)  // Format number as currency

// Logging
logMessage(message, level)     // Log with timestamp (info, warn, error)

// Environment
getEnvVariable(key, defaultValue)  // Get environment variable with fallback
```

## Reporting

### Report Types Generated

1. **HTML Report** - Interactive report at `reports/html/index.html`
2. **JSON Report** - Machine-readable report at `reports/test-results.json`
3. **JUnit XML** - CI/CD compatible report at `reports/junit.xml`
4. **Console Output** - Real-time test execution logs

### Report Artifacts

- Screenshots - Captured on test failures
- Videos - Recorded on test failures (MP4 format)
- Trace Files - Playwright trace for debugging
- Test Results - Detailed execution logs

### Viewing Reports

```bash
# HTML Report
npm run report

# Or open directly
open reports/html/index.html
```

## CI/CD Integration

### GitHub Actions Workflow

Configured in `.github/workflows/playwright-tests.yml`

**Features:**
- Runs on push to main/develop branches
- Runs on pull requests
- Scheduled nightly runs (2 AM UTC)
- Tests on Node 18.x and 20.x
- Cross-browser testing (Chromium, Firefox, WebKit)
- Artifact uploads for reports
- Test result publishing

**Triggered automatically on:**
- Push to main/develop
- Pull requests to main/develop
- Daily schedule (2 AM UTC)

## Advanced Features

### Custom Fixtures

```javascript
import { test, expect } from './fixtures/customFixtures.js';

test('with custom screenshot function', async ({ takeScreenshot }) => {
  await page.goto('/');
  await takeScreenshot('homepage');
});

test('with authenticated user', async ({ authenticatedPage }) => {
  // User already logged in via fixture
  await authenticatedPage.goto('/dashboard');
});
```

### API Testing

```javascript
test('API request', async ({ request }) => {
  const response = await request.get('https://api.example.com/users');
  expect(response.status()).toBe(200);
  const data = await response.json();
  expect(data).toBeTruthy();
});
```

### Cross-Browser Testing

Tests automatically run on multiple browsers:
- Chromium (Chrome/Edge)
- Firefox
- WebKit (Safari)

Additionally tests mobile viewports:
- Pixel 5 (Android)
- iPhone 12 (iOS)

### Performance Metrics

```javascript
test('measure performance', async ({ page }) => {
  const startTime = Date.now();
  await page.goto('/');
  const loadTime = Date.now() - startTime;
  
  console.log(`Page load time: ${loadTime}ms`);
  expect(loadTime).toBeLessThan(3000);
});
```

### Keyboard Navigation

```javascript
test('keyboard accessibility', async ({ page }) => {
  await page.keyboard.press('Tab');
  const focusedElement = await page.locator(':focus');
  expect(focusedElement).toBeTruthy();
});
```

## Best Practices

1. **Use Page Object Model** - Keep page logic separate from test logic
2. **Generate Test Data** - Use Faker for realistic, dynamic data
3. **Use Utilities** - Leverage helper functions for common tasks
4. **Log Actions** - Use logMessage() for debugging and traceability
5. **Wait Strategically** - Use waitForLoadState() or waitFor() instead of fixed waits
6. **Organize Tests** - Group related tests with test.describe()
7. **Use Fixtures** - Leverage fixtures for common setup/teardown
8. **Handle Errors** - Use try-catch for optional features
9. **Run in Parallel** - Enable parallel execution for faster feedback
10. **Check Reports** - Regularly review test reports and artifacts

## Troubleshooting

### Tests timing out
- Increase timeout in playwright.config.js
- Check if application is running
- Verify network connectivity

### Tests failing on CI/CD
- Ensure .env variables are set in CI environment
- Check browser installation: `npx playwright install --with-deps`
- Review trace files in reports

### Screenshots not captured
- Ensure test uses `.only` for debugging
- Check `screenshots/` directory exists
- Verify `screenshot` setting in config

## Resources

- [Playwright Documentation](https://playwright.dev)
- [Faker.js Documentation](https://fakerjs.dev)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)

## License

ISC

---

**Last Updated:** 2026-04-29  
**Framework Version:** 1.0.0
