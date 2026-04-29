/**
 * Search Page Object Model
 * Contains all elements and interactions for the search results page
 */
export class SearchPage {
  constructor(page) {
    this.page = page;
    // Define page elements/locators
    this.searchResults = page.locator('[data-testid="search-results"], .search-result, .result');
    this.resultCount = page.locator('[data-testid="result-count"], .result-count');
    this.filterButton = page.locator('button[aria-label*="Filter"], .filter-btn');
    this.sortDropdown = page.locator('select[name="sort"], .sort-dropdown');
    this.noResultsMessage = page.locator('text=No results found');
    this.loadMoreButton = page.locator('button:has-text("Load More"), .load-more-btn');
    this.searchBox = page.locator('input[placeholder="Search"]');
  }

  /**
   * Get the number of search results displayed
   * @returns {Promise<number>} Count of search results
   */
  async getResultsCount() {
    return await this.searchResults.count();
  }

  /**
   * Check if no results message is displayed
   * @returns {Promise<boolean>} True if no results found
   */
  async isNoResultsDisplayed() {
    return await this.noResultsMessage.isVisible().catch(() => false);
  }

  /**
   * Get all search result titles
   * @returns {Promise<Array<string>>} Array of result titles
   */
  async getResultTitles() {
    return await this.searchResults.locator('h3, h2, .title').allTextContents();
  }

  /**
   * Click on a specific search result by index
   * @param {number} index - The index of the result to click
   */
  async clickResultByIndex(index) {
    await this.searchResults.nth(index).click();
    await this.page.waitForNavigation({ waitUntil: 'networkidle' });
  }

  /**
   * Click on a result by title
   * @param {string} title - The title of the result to click
   */
  async clickResultByTitle(title) {
    await this.page.locator(`text="${title}"`).first().click();
    await this.page.waitForNavigation({ waitUntil: 'networkidle' });
  }

  /**
   * Apply a filter to search results
   * @param {string} filterName - The name of the filter to apply
   */
  async applyFilter(filterName) {
    await this.filterButton.click();
    await this.page.locator(`text="${filterName}"`).click();
  }

  /**
   * Sort results by a specific option
   * @param {string} sortOption - The sort option to select
   */
  async sortResults(sortOption) {
    await this.sortDropdown.selectOption(sortOption);
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Load more results if available
   */
  async loadMoreResults() {
    const isVisible = await this.loadMoreButton.isVisible().catch(() => false);
    if (isVisible) {
      await this.loadMoreButton.click();
      await this.page.waitForLoadState('networkidle');
    }
  }

  /**
   * Perform a new search from the search page
   * @param {string} query - The new search query
   */
  async performNewSearch(query) {
    await this.searchBox.fill(query);
    await this.page.keyboard.press('Enter');
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Take a screenshot of search results
   * @param {string} filename - The filename for the screenshot
   */
  async takeScreenshot(filename = 'search-results.png') {
    await this.page.screenshot({ path: `./screenshots/${filename}` });
  }
}
