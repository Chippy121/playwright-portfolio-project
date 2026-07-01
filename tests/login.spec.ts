import { test } from '@playwright/test';
import { users } from '@fixtures/users';
import { LoginPage } from '@pages/LoginPage';
import { InventoryPage } from '@pages/InventoryPage';

test.describe('Login flow', () => {
  test('@smoke user can log in with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.open();
    await loginPage.login(users.standard.username, users.standard.password);
    await inventoryPage.expectLoaded();
  });

  test('locked user receives a clear error message', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.login(users.locked.username, users.locked.password);
    await loginPage.expectErrorContains('locked out');
  });
});
