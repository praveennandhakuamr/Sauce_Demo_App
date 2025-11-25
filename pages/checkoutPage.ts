import { Page, expect } from '@playwright/test';

export default class CheckoutPage {
  constructor(private page: Page) {}

  async fillCheckoutDetails(firstName: string, lastName: string, postalCode: string) {
    await this.page.locator('[data-test="firstName"]').fill(firstName);
    await this.page.locator('[data-test="lastName"]').fill(lastName);
    await this.page.locator('[data-test="postalCode"]').fill(postalCode);
    await this.page.locator('[data-test="continue"]').click();
  }

  async finishCheckout() {
    await this.page.locator('#finish').click();
    // Correct assertion matching Sauce Demo text exactly
    await expect(this.page.locator('.complete-header')).toHaveText('Thank you for your order!');
  }
}
