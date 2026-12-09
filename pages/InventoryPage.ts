import { type Locator, type Page } from '@playwright/test';
import { CartPage } from './CartPage';

/** The values of SauceDemo's sort dropdown. */
export type SortOption = 'az' | 'za' | 'lohi' | 'hilo';

/** The "Products" page you land on after logging in. */
export class InventoryPage {
  readonly page: Page;
  readonly title: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;
  readonly sortDropdown: Locator;
  readonly activeSortOption: Locator;
  readonly itemPrices: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.getByTestId('title');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
    this.cartLink = page.getByTestId('shopping-cart-link');
    this.sortDropdown = page.getByTestId('product-sort-container');
    this.activeSortOption = page.getByTestId('active-option');
    this.itemPrices = page.getByTestId('inventory-item-price');
  }

  /** The card of one product, found by its exact name. */
  item(productName: string): Locator {
    return this.page
      .getByTestId('inventory-item')
      .filter({ has: this.page.getByTestId('inventory-item-name').getByText(productName, { exact: true }) });
  }

  async addToCart(productName: string) {
    // { name: 'Add to cart' } matters: each card has 3 elements with role "button".
    await this.item(productName).getByRole('button', { name: 'Add to cart' }).click();
  }

  async removeFromCart(productName: string) {
    await this.item(productName).getByRole('button', { name: 'Remove' }).click();
  }

  async sortBy(option: SortOption) {
    await this.sortDropdown.selectOption(option);
  }

  /** Reads all prices on the page as numbers, e.g. "$29.99" -> 29.99. */
  async getPrices(): Promise<number[]> {
    const texts = await this.itemPrices.allTextContents();
    return texts.map((text) => Number(text.replace('$', '')));
  }

  async openCart(): Promise<CartPage> {
    await this.cartLink.click();
    return new CartPage(this.page);
  }
}
