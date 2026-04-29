/**
 * Home Page Object Model
 * Contains all elements and interactions for the home page
 */
export class HomePage {
  constructor(page) {
    this.page = page;
    // Define page elements/locators
    this.searchBox = page.locator('input[placeholder="Search"]');
    this.searchButton = page.locator('button[type="submit"]');
    this.heading = page.locator('h1, h2');
    this.navigationMenu = page.locator('nav');
  }

  /**
   * Navigate to the home page
   * @param {string} baseURL - The base URL to navigate to
   */
  async navigateTo(baseURL = '') {
    await this.page.goto(baseURL || '/', { waitUntil: 'networkidle' });
  }

  /**
   * Get the page title
   * @returns {Promise<string>} The page title
   */
  async getPageTitle() {
    return await this.page.title();
  }

  /**
   * Get the heading text from the page
   * @returns {Promise<string>} The heading text
   */
  async getHeadingText() {
    return await this.heading.first().textContent();
  }

  /**
   * Check if the search box is visible
   * @returns {Promise<boolean>} True if search box is visible
   */
  async isSearchBoxVisible() {
    return await this.searchBox.isVisible();
  }

  /**
   * Take a screenshot of the current page
   * @param {string} filename - The filename for the screenshot
   */
  async takeScreenshot(filename = 'home-page.png') {
    await this.page.screenshot({ path: `./screenshots/${filename}` });
  }

  /**
   * Perform a basic search operation
   * @param {string} query - The search query
   */
  async performSearch(query) {
    await this.searchBox.fill(query);
    await this.searchButton.click();
    await this.page.waitForNavigation({ waitUntil: 'networkidle' });
  }

  /**
   * Wait for page to be ready
   */
  async waitForPageReady() {
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Close the page
   */
  async closePage() {
    await this.page.close();
  }
}
