import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { users } from '../test-data/saucedemo';

// The extra things a SauceDemo test can ask for, on top of Playwright's own (page, request, ...).
type SauceDemoFixtures = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  /** Already logged in as standard_user, sitting on the Products page. */
  loggedInPage: InventoryPage;
};

export const test = base.extend<SauceDemoFixtures>({
  // Each fixture: build the thing, hand it to the test with use(), (optionally) clean up after.
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },

  // Fixtures can use other fixtures: this one builds on loginPage.
  loggedInPage: async ({ loginPage }, use) => {
    await loginPage.goto();
    const inventoryPage = await loginPage.loginAs(users.standard);
    // Guard: if login is broken, fail here with a clear message instead of a confusing
    // error later in the test.
    await expect(inventoryPage.title, 'login in loggedInPage fixture failed').toHaveText('Products');
    await use(inventoryPage);
  },
});

export { expect };
