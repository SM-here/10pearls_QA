class ProductPage {
  constructor(page) {
    this.page = page;
    this.title = page.locator('.pdp-mod-product-badge-title, h1').first();
    this.freeShipping = page.getByText(/free (shipping|delivery)/i).first();
  }
  async hasFreeShipping() {
    try {
      await this.freeShipping.waitFor({ state: 'visible', timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }
}
module.exports = { ProductPage };