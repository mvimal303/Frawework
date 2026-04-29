// @ts-check
import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables from .env file
dotenv.config({ path: path.resolve(__dirname, '.env') });

// Determine the environment and base URL
const baseURLs = {
  staging: 'https://staging.playwright.dev',
  prod: 'https://www.google.com',
};

const environment = process.env.ENV || process.env.ENVIRONMENT || 'prod';
const baseURL = baseURLs[environment] || baseURLs.prod;


/**
 * @see https://playwright.dev/docs/test-configuration
 * Comprehensive Playwright Configuration with:
 * - Multi-environment support (dev, staging, prod)
 * - HTML and JSON reporting
 * - Screenshots and videos on failure
 * - Cross-browser testing
 * - Parallel execution
 */
export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.{js,ts}',
  testIgnore: '**/fixtures/**',

  /* Global timeout for all tests */
  timeout: 30 * 1000,

  /* Expect timeout */
  expect: {
    timeout: 5 * 1000,
  },

  /* Run tests in files in parallel */
  fullyParallel: !process.env.CI,

  /* Fail the build on CI if you accidentally left test.only in the source code */
  forbidOnly: !!process.env.CI,

  /* Retry failed tests on CI only */
  retries: process.env.CI ? 2 : 0,

  /* Number of workers on CI */
  workers: process.env.CI ? 1 : undefined,

  /* Reporter configurations */
  reporter: [
    ['html', { outputFolder: 'reports/html' }],
    ['json', { outputFile: 'reports/test-results.json' }],
    ['junit', { outputFile: 'reports/junit.xml' }],
    ['list'],
  ],

  /* Shared settings for all the projects below */
  use: {
    /* Base URL for navigation */
    baseURL,

    /* Collect trace when retrying the failed test */
    trace: 'on-first-retry',

    /* Screenshot configuration */
    screenshot: 'only-on-failure',

    /* Video configuration */
    video: 'retain-on-failure',
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        screenshot: 'only-on-failure',
        video: 'retain-on-failure',
      },
    },

    {
      name: 'firefox',
      use: {
        ...devices['Desktop Firefox'],
        screenshot: 'only-on-failure',
        video: 'retain-on-failure',
      },
    },

    {
      name: 'webkit',
      use: {
        ...devices['Desktop Safari'],
        screenshot: 'only-on-failure',
        video: 'retain-on-failure',
      },
    },

    /* Test against mobile viewports */
    {
      name: 'Mobile Chrome',
      use: {
        ...devices['Pixel 5'],
        screenshot: 'only-on-failure',
        video: 'retain-on-failure',
      },
    },

    {
      name: 'Mobile Safari',
      use: {
        ...devices['iPhone 12'],
        screenshot: 'only-on-failure',
        video: 'retain-on-failure',
      },
    },
  ],

  /* Run your local dev server before starting the tests (optional) */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  //   timeout: 120 * 1000,
  // },
});

