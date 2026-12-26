# Playwright TypeScript Automation Portfolio

Proyek otomatisasi pengujian End-to-End (E2E) pada aplikasi [SauceDemo](https://www.saucedemo.com/) menggunakan **Playwright** dan **TypeScript** dengan arsitektur Page Object Model (POM).

## Fitur & Konsep Utama
- **Page Object Model (POM)**: Pemisahan *locator* dan aksi halaman ke dalam `pages/` (`LoginPage`, `InventoryPage`, `CartPage`, `CheckoutPage`).
- **Custom Fixtures**: Menghilangkan boilerplate `beforeEach` melalui `fixtures/base.ts`.
- **Data-Driven Testing**: Memisahkan variasi skenario login (positif & negatif) di `test-data/users.json`.
- **Test Tagging**: Pengelompokan skenario (`@smoke`, `@e2e`) untuk eksekusi terarah.
- **HTML Reporting & Evidence**: Laporan interaktif lengkap dengan *screenshot*, *video*, dan *trace* otomatis saat tes gagal.

## Struktur Proyek
```text
playwright-portfolio/
├── fixtures/            # Custom fixtures (base.ts)
├── pages/               # Page Objects (Login, Inventory, Cart, Checkout)
├── test-data/           # Data pengujian JSON (users.json)
├── tests/               # Skenario pengujian (.spec.ts)
├── playwright.config.ts # Konfigurasi Playwright & auto-evidence
└── tsconfig.json        # Konfigurasi TypeScript
