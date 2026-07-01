import { expect, test } from '@playwright/test';
import { users } from '@fixtures/users';
import { LoginPage } from '@pages/LoginPage';
import { InventoryPage } from '@pages/InventoryPage';
import { CartPage } from '@pages/CartPage';

test.describe('Shopping cart flow', () => {
  test('@smoke user can add product to cart and start checkout', async ({ page }) => {
    const productName = 'Sauce Labs Backpack';
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await loginPage.open();
    await loginPage.login(users.standard.username, users.standard.password);
    await inventoryPage.addProductToCart(productName);

    await expect(inventoryPage.cartBadge).toHaveText('1');
    await inventoryPage.goToCart();
    await cartPage.expectProductVisible(productName);
    await cartPage.checkout();

    await expect(page).toHaveURL(/checkout-step-one/);
  });

  test('product sorting changes first visible product', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.open();
    await loginPage.login(users.standard.username, users.standard.password);

    await inventoryPage.sortBy('Name (Z to A)');
    await expect.poll(() => inventoryPage.firstProductName()).toBe('Test.allTheThings() T-Shirt (Red)');
  });
});
