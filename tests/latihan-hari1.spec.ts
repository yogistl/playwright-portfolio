import { test, expect } from '@playwright/test';

test('Skenario 1: Login berhasil dan urutkan harga produk', async ({ page }) => {
  // 1. Buka halaman login
  await page.goto('https://www.saucedemo.com/');

  // 2. Isi Username & Password menggunakan getByPlaceholder
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');

  // 3. Klik tombol Login menggunakan getByRole
  await page.getByRole('button', { name: 'Login' }).click();

  // 4. Validasi berhasil masuk ke halaman katalog (URL berubah & tulisan 'Products' muncul)
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
  await expect(page.getByText('Products')).toBeVisible();

  // 5. Interaksi Dropdown: Urutkan produk dari harga termurah (lohi = Low to High)
  const filterDropdown = page.locator('[data-test="product-sort-container"]');
  await filterDropdown.selectOption('lohi');

  // 6. Klik tombol 'Add to cart' pada produk pertama yang muncul
  await page.locator('.btn_inventory').first().click();

  // 7. Validasi angka keranjang belanja berubah menjadi '1'
  const cartBadge = page.locator('[data-test="shopping-cart-badge"]');
  await expect(cartBadge).toHaveText('1');
});

test('Skenario 2: Login gagal jika password salah', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('password_ngasal');
  await page.getByRole('button', { name: 'Login' }).click();

  // Validasi muncul pesan error merah di layar
  const errorMessage = page.locator('[data-test="error"]');
  await expect(errorMessage).toBeVisible();
  await expect(errorMessage).toContainText('Username and password do not match');
});

test('Skenario 3: Login Berhasil dan memilih barang', async({ page }) => {
  //1. Ke halaman web
await page.goto('https://www.saucedemo.com');

//Login valid
await page.getByPlaceholder('username').fill('standard_user');
await page.getByPlaceholder('password').fill('secret_sauce');

//Klik tombol login
await page.getByRole('button', { name:'Login'}).click();

//Validasi berhasil login
await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
await expect(page.getByText('Swag Labs')).toBeVisible();

//menambah produk ke cartpage
await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();

//validasi angka keranjang
const cartBadge = page.locator('[data-test="shopping-cart-badge"]');
await expect(cartBadge).toHaveText('1');
});