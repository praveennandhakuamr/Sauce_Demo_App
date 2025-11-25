import { Page, expect } from '@playwright/test';

export default class CartPage {
  constructor(private page: Page) {}

  async verifyProductInCart(productName: string) {
    await expect(this.page.locator(`text=${productName}`)).toBeVisible({ timeout: 5000 });
  }

  async checkout() {
    await this.page.locator('[data-test="checkout"]').click();
  }
}
