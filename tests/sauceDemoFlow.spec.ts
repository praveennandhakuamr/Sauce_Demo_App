// import { test, expect } from '@playwright/test';
// import LoginPage from '../pages/loginPage';
// import InventoryPage from '../pages/inventoryPage';
// import CartPage from '../pages/cartPage';
// import CheckoutPage from '../pages/checkoutPage';
// import HeaderPage from '../pages/headerPage';

// test('SauceDemo single product positive flow', async ({ page }) => {

//   test.setTimeout(60000); // 1 minute

//   const loginPage = new LoginPage(page);
//   const inventoryPage = new InventoryPage(page);
//   const cartPage = new CartPage(page);
//   const checkoutPage = new CheckoutPage(page);
//   const headerPage = new HeaderPage(page);

//   // 1️⃣ Login
//   await page.goto('https://www.saucedemo.com/');
//   await loginPage.login('standard_user', 'secret_sauce');
//   await expect(page).toHaveURL(/inventory/);

//   // 2️⃣ Add one product
//   await inventoryPage.addProductToCart('sauce-labs-backpack');
//   await inventoryPage.goToCart();

//   // 3️⃣ Checkout
//   await cartPage.proceedToCheckout();
//   await checkoutPage.fillCheckoutInfo('Praveen', 'Kumar', '500001');
//   await checkoutPage.finishCheckout();

//   // 4️⃣ Verify success
//   const message = await checkoutPage.verifySuccessMessage();
//   expect(message?.toLowerCase()).toBe('thank you for your order!');

//   // 5️⃣ Logout
//   await headerPage.logout();
//   await expect(page).toHaveURL('https://www.saucedemo.com/');
// });
