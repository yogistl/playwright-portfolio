import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';

test.describe('Pengujian E-Commerce dengan Page Object Model', () => {
  let loginPage: LoginPage;
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);

    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
  });

  test('Tambah 2 produk berbeda ke keranjang', async () => {
    await inventoryPage.tambahProduk('Sauce Labs Backpack');
    await inventoryPage.tambahProduk('Sauce Labs Bike Light');

    await expect(inventoryPage.cartBadge).toHaveText('2');
  });

  test('Urutkan produk dari harga termurah (Low to High)', async ({ page }) => {
    await inventoryPage.urutkanProduk('lohi');

    const hargaPertama = page.locator('.inventory_item_price').first();
    await expect(hargaPertama).toHaveText('$7.99');
  });
  
   test('Tambah produk lalu lanjut ke halaman Checkout', async ({ page }) => {
    await inventoryPage.tambahProduk('Sauce Labs Backpack');
    await inventoryPage.bukaKeranjang();

    await cartPage.klikCheckout();
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html');
  });

  
});
