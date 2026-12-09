import { test, expect } from '../../../fixtures/saucedemo';
import { products, checkoutInfo, errors } from '../../../test-data/saucedemo';

test.describe('SauceDemo checkout', () => {
  test('should show the thank-you page when the order is completed', { tag: '@smoke' }, async ({ loggedInPage }) => {
    await loggedInPage.addToCart(products.backpack);
    const cartPage = await loggedInPage.openCart();
    await expect(cartPage.itemNames).toHaveText([products.backpack]);

    const checkoutPage = await cartPage.checkout();
    await checkoutPage.fillInformation(checkoutInfo.valid);
    await expect(checkoutPage.title).toHaveText('Checkout: Overview');
    await checkoutPage.finish();

    await expect(checkoutPage.page).toHaveURL(/checkout-complete\.html$/);
    await expect(checkoutPage.completeHeader).toBeVisible();
    // After ordering, the cart is empty: the badge disappears.
    await expect(loggedInPage.cartBadge).toBeHidden();
  });

  test('should show an error when the first name is missing', async ({ loggedInPage }) => {
    await loggedInPage.addToCart(products.backpack);
    const cartPage = await loggedInPage.openCart();
    const checkoutPage = await cartPage.checkout();

    await checkoutPage.fillInformation(checkoutInfo.missingFirstName);

    await expect(checkoutPage.errorMessage).toHaveText(errors.firstNameRequired);
    await expect(checkoutPage.title).toHaveText('Checkout: Your Information');
  });
});
