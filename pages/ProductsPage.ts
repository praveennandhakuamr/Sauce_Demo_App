import { Page } from '@playwright/test';

export default class ProductsPage {
  constructor(private page: Page) {}

  async waitForInventory() {
    await this.page.locator('[data-test="inventory-container"]').waitFor({ state: 'visible', timeout: 10000 });
  }

  async addProductToCart(productName: string) {
    const productSelectorMap: { [key: string]: string } = {
      'Sauce Labs Backpack': '[data-test="add-to-cart-sauce-labs-backpack"]',
      'Sauce Labs Bike Light': '[data-test="add-to-cart-sauce-labs-bike-light"]',
      'Sauce Labs Bolt T-Shirt': '[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]',
      'Sauce Labs Fleece Jacket': '[data-test="add-to-cart-sauce-labs-fleece-jacket"]'
    };

    const selector = productSelectorMap[productName];
    if (!selector) throw new Error(`Selector not defined for product: ${productName}`);

    await this.page.locator(selector).click({ timeout: 10000 });
  }

  async goToCart() {
    await this.page.locator('.shopping_cart_link').click({ timeout: 5000 });
  }
}
