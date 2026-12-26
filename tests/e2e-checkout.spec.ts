import { test, expect } from '../fixtures/base';

test.describe('End-to-End Checkout Flow', () => {
  test('Pembelian produk sampai selesai @e2e @smoke', async ({
    page,
    loginPage,
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    // 1. Login
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

    // 2. Pilih produk & masuk keranjang
    await inventoryPage.tambahProduk('Sauce Labs Backpack');
    await inventoryPage.bukaKeranjang();
    await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');

    // 3. Checkout & isi data pembeli
    await cartPage.klikCheckout();
    await checkoutPage.isiDataPembeli('Yogi', 'Laksono', '17610');
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html');

    // 4. Selesaikan pesanan & validasi
    await checkoutPage.selesaikanPesanan();
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-complete.html');
    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
  });
});
