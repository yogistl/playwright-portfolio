import { test, expect } from '../fixtures/base';
import usersData from '../test-data/users.json';

test.describe('Data-Driven Testing & Custom Fixtures', () => {

  // 1 blok tes ini akan otomatis berjalan 3 kali sesuai isi users.json!
  for (const data of usersData) {
    test(data.scenario, async ({ page, loginPage }) => {
      await loginPage.goto();
      await loginPage.login(data.username, data.password);

      if (data.expectedResult === 'success') {
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
      } else {
        await expect(loginPage.errorMessage).toContainText(data.errorMessage!);
      }
    });
  }

  // Contoh memakai 3 Page Object sekaligus tanpa menulis "new" atau "beforeEach"!
  test('Tambah barang & buka keranjang pakai Custom Fixture', async ({ page, loginPage, inventoryPage, cartPage }) => {
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');

    await inventoryPage.tambahProduk('Sauce Labs Backpack');
    await inventoryPage.bukaKeranjang();
    await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');

    await cartPage.klikCheckout();
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html');
  });

});
