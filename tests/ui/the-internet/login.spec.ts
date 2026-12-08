import { test, expect } from '@playwright/test';

// Public demo credentials printed on https://the-internet.herokuapp.com/login
const USERNAME = 'tomsmith';
const PASSWORD = 'SuperSecretPassword!';

test.describe('The Internet - form authentication', () => {
  test.beforeEach(async ({ page }) => {
    // 'domcontentloaded' = continue once the HTML is ready, without waiting for every
    // font/image. This site loads an icon font that sometimes hangs, which made the
    // default 'load' wait time out. Auto-waiting on each element keeps this safe.
    await page.goto('https://the-internet.herokuapp.com/login', { waitUntil: 'domcontentloaded' });
  });

  // This site has no data-test attributes on the message box, so we fall back to
  // a CSS id selector - the last option in the locator preference list.
  const flash = (page: import('@playwright/test').Page) => page.locator('#flash');

  // TC1 - positive case
  test('should open the secure area when credentials are valid', async ({ page }) => {
    // getByLabel finds the input connected to the <label>Username</label> text
    await page.getByLabel('Username').fill(USERNAME);
    await page.getByLabel('Password').fill(PASSWORD);
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).toHaveURL(/\/secure$/);
    // toContainText: the box also holds a "×" close button, so we match part of the text
    await expect(flash(page)).toContainText('You logged into a secure area!');
  });

  // TC2 - unknown username
  test('should show an invalid username error when the username is wrong', async ({ page }) => {
    await page.getByLabel('Username').fill('not_a_user');
    await page.getByLabel('Password').fill(PASSWORD);
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(flash(page)).toContainText('Your username is invalid!');
    await expect(page).toHaveURL(/\/login$/);
  });

  // TC3 - wrong password
  test('should show an invalid password error when the password is wrong', async ({ page }) => {
    await page.getByLabel('Username').fill(USERNAME);
    await page.getByLabel('Password').fill('wrong_password');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(flash(page)).toContainText('Your password is invalid!');
  });

  // TC4 - empty username
  test('should show an invalid username error when the username is empty', async ({ page }) => {
    await page.getByLabel('Password').fill(PASSWORD);
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(flash(page)).toContainText('Your username is invalid!');
  });

  // TC5 - logout returns to the login page
  test('should return to the login page when the user logs out', async ({ page }) => {
    await page.getByLabel('Username').fill(USERNAME);
    await page.getByLabel('Password').fill(PASSWORD);
    await page.getByRole('button', { name: 'Login' }).click();

    await page.getByRole('link', { name: 'Logout' }).click();

    await expect(page).toHaveURL(/\/login$/);
    await expect(flash(page)).toContainText('You logged out of the secure area!');
  });
});
