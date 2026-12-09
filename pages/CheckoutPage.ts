import { type Locator, type Page } from '@playwright/test';
import { type CheckoutInfo } from '../test-data/saucedemo';

/**
 * The three checkout steps: "Your Information" -> "Overview" -> "Complete!".
 * They are small, so one page object covers all three.
 */
export class CheckoutPage {
  readonly page: Page;
  readonly title: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly finishButton: Locator;
  readonly errorMessage: Locator;
  readonly completeHeader: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.getByTestId('title');
    this.firstNameInput = page.getByTestId('firstName');
    this.lastNameInput = page.getByTestId('lastName');
    this.postalCodeInput = page.getByTestId('postalCode');
    this.continueButton = page.getByRole('button', { name: 'Continue' });
    this.finishButton = page.getByRole('button', { name: 'Finish' });
    this.errorMessage = page.getByTestId('error');
    this.completeHeader = page.getByRole('heading', { name: 'Thank you for your order!' });
  }

  /** Step 1: fill in the form and continue. Empty fields are left blank on purpose. */
  async fillInformation(info: CheckoutInfo) {
    await this.firstNameInput.fill(info.firstName);
    await this.lastNameInput.fill(info.lastName);
    await this.postalCodeInput.fill(info.postalCode);
    await this.continueButton.click();
  }

  /** Step 2: confirm the order on the overview page. */
  async finish() {
    await this.finishButton.click();
  }
}
