const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');
const { SearchResultsPage } = require('../pages/SearchResultsPage');
const { ProductPage } = require('../pages/ProductPage');
const { saveShot } = require('../utils/helpers');

test.describe('Daraz.pk', () => {
  test('homepage loads', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();
    await expect(page).toHaveTitle(/daraz/i);
    await expect(home.searchBox).toBeVisible();
    await saveShot(page, '01-homepage');
  });

  test('search, filter and open a product', async ({ page }) => {
    const home = new HomePage(page);
    const results = new SearchResultsPage(page);
    const product = new ProductPage(page);

    await test.step('Search electronics', async () => {
      await home.open();
      await home.search('electronics');
      await expect(page).toHaveURL(/q=electronics/);
      await expect(results.products.first()).toBeVisible();
      await saveShot(page, '02-search');
    });

      await test.step('Apply brand filter', async () => {
      await results.applyBrand('No Brand');
      await saveShot(page, '03-brand');
    });

    await test.step('Apply price filter', async () => {
      await results.applyPrice(500, 5000);
      await saveShot(page, '04-price');
    });

    await test.step('Count products', async () => {
      const count = await results.countProducts();
      console.log('Products found:', count);
      expect(count).toBeGreaterThan(0);
    });

    await test.step('Open product details', async () => {
      await results.openFirstProduct();
      await expect(page).toHaveURL(/\/products\//);
      await expect(product.title).toBeVisible();
      await saveShot(page, '05-product');
    });

    await test.step('Check free shipping', async () => {
      const available = await product.hasFreeShipping();
      console.log('Free shipping available:', available);
      if (available) await expect(product.freeShipping).toBeVisible();
      await saveShot(page, '06-shipping');
    });
  });
});