import { type Locator, type Page } from '@playwright/test';
import { type User } from '../test-data/saucedemo';
import { InventoryPage } from './InventoryPage';

/** The SauceDemo login page (https://www.saucedemo.com). */
export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.getByPlaceholder('Username');
    this.passwordInput = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.errorMessage = page.getByTestId('error');
  }

  async goto() {
    await this.page.goto('https://www.saucedemo.com/');
  }

  /** Fills in the form and clicks Login. Use this for negative cases (stays on the login page). */
  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  /** Logs in as a user who should get in, and returns the page they land on. */
  async loginAs(user: User): Promise<InventoryPage> {
    await this.login(user.username, user.password);
    return new InventoryPage(this.page);
  }
}
