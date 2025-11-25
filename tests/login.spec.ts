
import { test, expect } from '@playwright/test';
import LoginPage from '../pages/loginPage';
import { readExcelData } from '../utils/helper';

const loginData = await readExcelData('data/loginData.xlsx');

test.describe('Login Tests - Data Driven from Excel', () => {
  loginData.forEach(({ username, password, expected }) => {
    test(`Login for ${username} should ${expected}`, async ({ page }) => {
      const loginPage = new LoginPage(page);
      // navigate to the login page using Playwright's page object
      await page.goto('/login');
      await loginPage.login(username, password);

      if (expected === 'success') {
        // assert successful login by checking a common post-login element
        // update the selector to match your application's actual post-login indicator
        await expect(page.locator('text=Logout')).toBeVisible();
      } else {
        // assert login failure by checking for a visible error message
        // update the selector/text to match your application's actual error message
        await expect(page.locator('text=Invalid username or password')).toBeVisible();
      }
    });
  });
});
