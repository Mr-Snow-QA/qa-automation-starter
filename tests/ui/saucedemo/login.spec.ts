import { test, expect } from '../../../fixtures/saucedemo';
import { users, errors } from '../../../test-data/saucedemo';

test.describe('SauceDemo login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('should open the products page when credentials are valid', { tag: '@smoke' }, async ({ loginPage }) => {
    const inventoryPage = await loginPage.loginAs(users.standard);

    await expect(inventoryPage.page).toHaveURL(/\/inventory\.html$/);
    await expect(inventoryPage.title).toHaveText('Products');
  });

  test('should show a locked-out error when the user is locked out', { tag: '@smoke' }, async ({ loginPage }) => {
    await loginPage.login(users.lockedOut.username, users.lockedOut.password);

    await expect(loginPage.errorMessage).toHaveText(errors.lockedOut);
    await expect(loginPage.page).not.toHaveURL(/inventory/);
  });

  test('should show a mismatch error when the password is wrong', async ({ loginPage }) => {
    await loginPage.login(users.standard.username, 'wrong_password');

    await expect(loginPage.errorMessage).toHaveText(errors.mismatch);
  });

  test('should show a mismatch error when the username is unknown', async ({ loginPage }) => {
    await loginPage.login('not_a_user', users.standard.password);

    await expect(loginPage.errorMessage).toHaveText(errors.mismatch);
  });

  test('should show a required error when the username is empty', async ({ loginPage }) => {
    await loginPage.login('', users.standard.password);

    await expect(loginPage.errorMessage).toHaveText(errors.usernameRequired);
  });

  test('should show a required error when the password is empty', async ({ loginPage }) => {
    await loginPage.login(users.standard.username, '');

    await expect(loginPage.errorMessage).toHaveText(errors.passwordRequired);
  });
});
