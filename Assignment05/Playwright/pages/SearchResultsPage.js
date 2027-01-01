const { expect } = require('@playwright/test');

class SearchResultsPage {
  constructor(page) {
    this.page = page;
    this.products = page.locator('[data-qa-locator="product-item"]');
    this.itemsFound = page.getByText(/items found for/i);
    this.minPrice = page.getByPlaceholder('Min');
    this.maxPrice = page.getByPlaceholder('Max');
    this.brandOptions = page.locator('label.ant-checkbox-wrapper');
  }
  async applyBrand(name) {
    const before = await this.itemsFound.innerText();
    await this.brandOptions.filter({ hasText: name }).first().click();
    await expect(this.itemsFound).not.toHaveText(before);
  }
  async applyPrice(min, max) {
    await this.minPrice.fill(String(min));
    await this.maxPrice.fill(String(max));
    await this.maxPrice.locator('xpath=following-sibling::button[1]').click();
    await expect(this.page).toHaveURL(new RegExp(`price=${min}-${max}`));
    // wait until every product shown is inside the price range
    await expect.poll(async () => {
      const cards = await this.products.allInnerTexts();
      if (cards.length === 0) return -1;
      return cards.filter(text => {
        const price = Number((text.match(/Rs\.\s*([\d,]+)/)?.[1] || '0').replace(/,/g, ''));
        return price < min || price > max;
      }).length;
    }).toBe(0);
  }
  async countProducts() {
    await expect(this.products.first()).toBeVisible();
    return this.products.count();
  }
  async openFirstProduct() {
    const link = this.products.first().locator('a[href*="/products/"]').first();
    await link.evaluate(a => a.removeAttribute('target'));
    await link.click();
  }
}
module.exports = { SearchResultsPage };