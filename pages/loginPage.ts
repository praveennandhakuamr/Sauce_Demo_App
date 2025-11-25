import { Page, expect } from '@playwright/test';

export default class LoginPage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('https://www.saucedemo.com/');
  }

  async login(username: string, password: string) {
    await this.page.locator('#user-name').fill(username);
    await this.page.locator('#password').fill(password);
    await this.page.locator('#login-button').click();
  }

  async expectSuccess() {
    await expect(this.page.locator('[data-test="inventory-container"]')).toBeVisible({ timeout: 10000 });
  }

  async expectFailure() {
    await expect(this.page.locator('[data-test="error"]')).toBeVisible();
  }
}
