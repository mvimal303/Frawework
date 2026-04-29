/**
 * Configuration Helper
 * Manages test environment and configuration settings
 */

/**
 * Get the current environment
 * @returns {string} Current environment (dev, staging, prod)
 */
export function getEnvironment() {
  return process.env.ENV || process.env.ENVIRONMENT || 'dev';
}

/**
 * Get base URL for current environment
 * @returns {string} Base URL for the environment
 */
export function getBaseURL() {
  const environment = getEnvironment();
  const baseURLs = {
    dev: 'http://localhost:3000',
    staging: 'https://staging.example.com',
    prod: 'https://www.example.com',
  };
  return baseURLs[environment] || baseURLs.dev;
}

/**
 * Get API URL for current environment
 * @returns {string} API URL for the environment
 */
export function getAPIURL() {
  const environment = getEnvironment();
  const apiURLs = {
    dev: 'http://localhost:3001/api',
    staging: 'https://staging.example.com/api',
    prod: 'https://www.example.com/api',
  };
  return apiURLs[environment] || apiURLs.dev;
}

/**
 * Check if running in CI environment
 * @returns {boolean} True if running in CI
 */
export function isCI() {
  return process.env.CI === 'true' || !!process.env.CI;
}

/**
 * Check if running in headless mode
 * @returns {boolean} True if headless mode is enabled
 */
export function isHeadless() {
  return process.env.HEADLESS !== 'false';
}

/**
 * Get number of workers for parallel execution
 * @returns {number} Number of workers
 */
export function getWorkerCount() {
  if (isCI()) return 1;
  return parseInt(process.env.WORKERS || '4', 10);
}

/**
 * Get test timeout
 * @returns {number} Test timeout in milliseconds
 */
export function getTimeout() {
  return parseInt(process.env.TIMEOUT || '30000', 10);
}

/**
 * Get all configuration settings
 * @returns {object} Complete configuration object
 */
export function getConfig() {
  return {
    environment: getEnvironment(),
    baseURL: getBaseURL(),
    apiURL: getAPIURL(),
    isCI: isCI(),
    isHeadless: isHeadless(),
    workers: getWorkerCount(),
    timeout: getTimeout(),
  };
}

/**
 * Log current configuration
 */
export function logConfig() {
  const config = getConfig();
  console.log('\n=== Test Configuration ===');
  console.log(`Environment: ${config.environment}`);
  console.log(`Base URL: ${config.baseURL}`);
  console.log(`API URL: ${config.apiURL}`);
  console.log(`CI Mode: ${config.isCI}`);
  console.log(`Headless: ${config.isHeadless}`);
  console.log(`Workers: ${config.workers}`);
  console.log(`Timeout: ${config.timeout}ms`);
  console.log('==========================\n');
}
