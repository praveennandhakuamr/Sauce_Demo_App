import { test } from '@playwright/test';
import LoginPage from '../pages/loginPage';
import ProductsPage from '../pages/ProductsPage';
import CartPage from '../pages/cartPage';
import CheckoutPage from '../pages/checkoutPage';
import { readExcelData } from '../utils/helper';

test.describe('Full Sauce Demo Flow', () => {
  test('Run full flow for all users from Excel', async ({ page }) => {
    const loginData = await readExcelData('data/loginData.xlsx');

    if (loginData.length === 0) {
      throw new Error('No login data found. Please check loginData.xlsx path and content.');
    }

    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    for (const { username, password, expected } of loginData) {
      // ---- LOGIN ----
      await loginPage.goto();
      await loginPage.login(username, password);

      if (expected === 'success') {
        await loginPage.expectSuccess();

        // ---- PRODUCTS ----
        await productsPage.waitForInventory();
        await productsPage.addProductToCart('Sauce Labs Backpack');
        await productsPage.addProductToCart('Sauce Labs Bike Light');
        await productsPage.goToCart();

        // ---- CART ----
        await cartPage.verifyProductInCart('Sauce Labs Backpack');
        await cartPage.verifyProductInCart('Sauce Labs Bike Light');
        await cartPage.checkout();

        // ---- CHECKOUT ----
        await checkoutPage.fillCheckoutDetails('John', 'Doe', '12345');
        await checkoutPage.finishCheckout();

        // ---- LOGOUT ----
        await page.locator('#react-burger-menu-btn').click();
        await page.locator('#logout_sidebar_link').click();

      } else {
        await loginPage.expectFailure();
      }
    }
  });
});
