import { test, expect } from '@playwright/test';

// Public demo password shown on the SauceDemo login page.
const PASSWORD = 'secret_sauce';

// test.describe groups related tests. It shows as one section in the report.
test.describe('SauceDemo login', () => {
  // Runs before EACH test in this describe block: every test starts on a fresh login page.
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
  });

  // TC1 - positive case
  test('should open the products page when credentials are valid', async ({ page }) => {
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill(PASSWORD);
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.getByTestId('title')).toHaveText('Products');
  });

  // TC2 - valid credentials, but the account is blocked
  test('should show a locked-out error when the user is locked out', async ({ page }) => {
    await page.getByPlaceholder('Username').fill('locked_out_user');
    await page.getByPlaceholder('Password').fill(PASSWORD);
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.getByTestId('error')).toHaveText(
      'Epic sadface: Sorry, this user has been locked out.',
    );
    await expect(page).not.toHaveURL(/inventory/);
  });

  // TC3 - wrong password
  test('should show a mismatch error when the password is wrong', async ({ page }) => {
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('wrong_password');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.getByTestId('error')).toHaveText(
      'Epic sadface: Username and password do not match any user in this service',
    );
  });

  // TC4 - username that does not exist
  test('should show a mismatch error when the username is unknown', async ({ page }) => {
    await page.getByPlaceholder('Username').fill('not_a_user');
    await page.getByPlaceholder('Password').fill(PASSWORD);
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.getByTestId('error')).toHaveText(
      'Epic sadface: Username and password do not match any user in this service',
    );
  });

  // TC5 - required field validation
  test('should show a required error when the username is empty', async ({ page }) => {
    await page.getByPlaceholder('Password').fill(PASSWORD);
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.getByTestId('error')).toHaveText('Epic sadface: Username is required');
  });

  // TC6 - required field validation
  test('should show a required error when the password is empty', async ({ page }) => {
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.getByTestId('error')).toHaveText('Epic sadface: Password is required');
  });
});
