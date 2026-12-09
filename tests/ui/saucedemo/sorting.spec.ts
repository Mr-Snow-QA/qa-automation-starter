import { test, expect } from '../../../fixtures/saucedemo';

test.describe('SauceDemo product sorting', () => {
  test('should list prices from low to high when sorted by price ascending', async ({ loggedInPage }) => {
    await loggedInPage.sortBy('lohi');
    // Web-first check that the page has re-rendered before we read the prices.
    await expect(loggedInPage.activeSortOption).toHaveText('Price (low to high)');

    const prices = await loggedInPage.getPrices();
    const sortedCopy = [...prices].sort((a, b) => a - b);

    expect(prices.length).toBeGreaterThan(1);
    expect(prices).toEqual(sortedCopy);
  });
});
