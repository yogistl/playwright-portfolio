    import { test, expect } from '@playwright/test';

test('E2E Checkout: Sauce Labs Backpack hingga selesai', async ({ page }) => {
  // 1. Login
  await page.goto('https://www.saucedemo.com/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  // 2. Validasi jumlah produk di katalog (harus ada 6 produk)
  await expect(page.locator('.inventory_item')).toHaveCount(6);

  // 3. Tambahkan Sauce Labs Backpack ($29.99) ke keranjang
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');

  // 4. Klik ikon keranjang belanja
  await page.locator('[data-test="shopping-cart-link"]').click();
  await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');

  // 5. Validasi tombol Checkout aktif lalu klik
  const checkoutButton = page.getByRole('button', { name: 'Checkout' });
  await expect(checkoutButton).toBeEnabled();
  await checkoutButton.click();

  // 6. Isi form data pengiriman & validasi nilai input dengan toHaveValue
  const firstName = page.getByPlaceholder('First Name');
  const lastName = page.getByPlaceholder('Last Name');
  const postalCode = page.getByPlaceholder('Zip/Postal Code');

  await firstName.fill('Yogi');
  await lastName.fill('Tester');
  await postalCode.fill('17330');

  await expect(firstName).toHaveValue('Yogi');
  await expect(postalCode).toHaveValue('17330');

  // 7. Klik Continue ke halaman ringkasan (Overview)
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html');

  // 8. Gunakan Soft Assertion untuk mengecek banyak detail harga sekaligus
  await expect.soft(page.locator('.inventory_item_name')).toHaveText('Sauce Labs Backpack');
  await expect.soft(page.locator('.summary_subtotal_label')).toContainText('$29.99');
  await expect.soft(page.locator('.summary_tax_label')).toContainText('$2.40');
  await expect.soft(page.locator('.summary_total_label')).toContainText('$999.99');

  // 9. Klik Finish & validasi pesanan berhasil
  await page.getByRole('button', { name: 'Finish' }).click();
  await expect(page).toHaveURL('https://www.saucedemo.com/checkout-complete.html');
  await expect(page.getByText('Thank you for your order!')).toBeVisible();
});
