import { test, expect } from '../../../fixtures/saucedemo';
import { products } from '../../../test-data/saucedemo';

test.describe('SauceDemo cart', () => {
  test('should show 1 on the cart badge when one item is added', { tag: '@smoke' }, async ({ loggedInPage }) => {
    await loggedInPage.addToCart(products.backpack);

    await expect(loggedInPage.cartBadge).toHaveText('1');
  });

  test('should update the cart badge when an item is removed', async ({ loggedInPage }) => {
    await loggedInPage.addToCart(products.backpack);
    await loggedInPage.addToCart(products.bikeLight);
    await expect(loggedInPage.cartBadge).toHaveText('2');

    await loggedInPage.removeFromCart(products.backpack);

    await expect(loggedInPage.cartBadge).toHaveText('1');
    const cartPage = await loggedInPage.openCart();
    await expect(cartPage.itemNames).toHaveText([products.bikeLight]);
  });
});
