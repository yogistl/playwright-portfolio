import { Page, Locator } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly filterDropdown: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.filterDropdown = page.locator('[data-test="product-sort-container"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
  }

  async tambahProduk(namaProduk: string) {
    // Mencari kotak produk berdasarkan namanya lalu klik tombol Add to cart di dalamnya
    const kartuProduk = this.page.locator('.inventory_item').filter({ hasText: namaProduk });
    await kartuProduk.getByRole('button', { name: 'Add to cart' }).click();
  }

  async urutkanProduk(opsi: 'az' | 'za' | 'lohi' | 'hilo') {
    await this.filterDropdown.selectOption(opsi);
  }

  async bukaKeranjang() {
    await this.cartLink.click();
  }
}
