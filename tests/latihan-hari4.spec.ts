import { test, expect } from '@playwright/test';

// Mengelompokkan semua skenario fitur Katalog & Keranjang
test.describe('Fitur Katalog & Keranjang SauceDemo', () => {

  // Berjalan otomatis SEBELUM setiap skenario di bawah ini dimulai
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    // Pastikan sudah berhasil masuk ke halaman katalog
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
  });

  // Berjalan otomatis SETELAH setiap skenario selesai
  test.afterEach(async ({ page }) => {
    console.log(`Selesai menguji halaman: ${page.url()}`);
  });

  // Skenario 1: Tidak perlu nulis login lagi!
  test('Tambah 1 produk ke keranjang', async ({ page }) => {
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');
  });

  // Skenario 2: Tambah lalu hapus produk
  test('Tambah dan hapus produk dari keranjang', async ({ page }) => {
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');

    // Klik Remove
    await page.locator('[data-test="remove-sauce-labs-bike-light"]').click();
    // Pastikan angka badge keranjang hilang dari layar
    await expect(page.locator('[data-test="shopping-cart-badge"]')).not.toBeVisible();
  });

  // Skenario 3: Urutkan produk dari Z ke A
  test('Filter urutan produk dari Z ke A', async ({ page }) => {
    const filterDropdown = page.locator('[data-test="product-sort-container"]');
    await filterDropdown.selectOption('za');

    // Validasi produk pertama berubah menjadi "Test.allTheThings() T-Shirt (Red)"
    const firstItemName = page.locator('.inventory_item_name').first();
    await expect(firstItemName).toHaveText('Test.allTheThings() T-Shirt (Red)');
  });

});
