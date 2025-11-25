import { Page, Locator } from '@playwright/test';

export default class InventoryPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // Add a single product by data-test ID
  async addProductToCart(productId: string) {
    const button = this.page.locator(`button[data-test="add-to-cart-${productId}"]`);
    await button.evaluate((el: HTMLElement) => el.click()); // JS click for stability
  }

  async goToCart() {
    await this.page.locator('.shopping_cart_link').click();
  }
}
