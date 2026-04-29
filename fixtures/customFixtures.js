/**
 * Custom Playwright Fixtures
 * Define reusable fixtures for tests with setup/teardown logic
 */
import { test as base } from '@playwright/test';
import fs from 'fs';
import path from 'path';

/**
 * Create a custom fixture that logs the test name
 */
const testWithLogging = base.extend({
  logTestName: async ({}, use) => {
    const timestamp = new Date().toISOString();
    console.log(`\n[${timestamp}] Test started`);
    await use();
    console.log(`[${timestamp}] Test completed`);
  },
});

/**
 * Create a fixture that takes screenshots on demand
 */
const testWithScreenshots = base.extend({
  takeScreenshot: async ({ page }, use) => {
    const screenshotDir = path.join('screenshots');
    if (!fs.existsSync(screenshotDir)) {
      fs.mkdirSync(screenshotDir, { recursive: true });
    }

    const takeScreenshotFn = async (name = 'screenshot') => {
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const filename = `${name}-${timestamp}.png`;
      await page.screenshot({
        path: path.join(screenshotDir, filename),
        fullPage: true,
      });
    };

    await use(takeScreenshotFn);
  },
});

/**
 * Create a fixture for API testing
 */
const testWithAPI = base.extend({
  apiContext: async ({ playwright }, use) => {
    const context = await playwright.request.newContext();
    await use(context);
    await context.dispose();
  },
});

/**
 * Create a fixture with predefined user login state
 */
const testWithAuthenticatedUser = base.extend({
  authenticatedPage: async ({ browser }, use) => {
    const context = await browser.newContext();
    const page = await context.newPage();

    // Mock authentication - replace with your actual login flow
    await page.context().addInitScript(() => {
      localStorage.setItem('authToken', 'mock-token-12345');
      localStorage.setItem('userId', '1');
    });

    await use(page);

    await context.close();
  },
});

/**
 * Create a fixture that provides mock data
 */
const testWithMockData = base.extend({
  mockData: async ({ page }, use) => {
    const mockData = {
      users: [
        { id: 1, name: 'Test User 1', email: 'test1@example.com' },
        { id: 2, name: 'Test User 2', email: 'test2@example.com' },
      ],
      products: [
        { id: 1, name: 'Product 1', price: 99.99 },
        { id: 2, name: 'Product 2', price: 149.99 },
      ],
    };

    // Intercept API calls and return mock data
    await page.route('**/api/users', (route) => {
      route.abort('blockedbyClient');
    });

    await use(mockData);
  },
});

/**
 * Combine all fixtures
 */
export const test = base
  .extend({})
  .extend(testWithLogging)
  .extend(testWithScreenshots)
  .extend(testWithAPI)
  .extend(testWithAuthenticatedUser)
  .extend(testWithMockData);

export const expect = base.expect;
