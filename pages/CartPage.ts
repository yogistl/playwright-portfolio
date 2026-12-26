import { Page, Locator } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly checkoutButton: Locator;
  readonly continueShoppingButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
  }

  async hapusProduk(namaProduk: string) {
    const itemKeranjang = this.page.locator('.cart_item').filter({ hasText: namaProduk });
    await itemKeranjang.getByRole('button', { name: 'Remove' }).click();
  }

  async klikCheckout() {
    await this.checkoutButton.click();
  }

  async kembaliBelanja() {
    await this.continueShoppingButton.click();
  }
}
