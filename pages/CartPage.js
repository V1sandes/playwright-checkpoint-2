export class CartPage {
  constructor(page) {
    this.page = page;
  }

  async addProduct(name) {
    // BEGIN
    await this.page.getByRole('link', { name }).first().click();
    await this.page.getByRole('button', { name: 'Add to cart' }).click();
    // END
  }

  async open() {
    // BEGIN
    await this.page.getByRole('link', { name: 'Cart' }).click();
    // END
  }

  async removeProduct(name) {
    // BEGIN
    const itemRow = this.page
      .locator('tr, li, article, div')
      .filter({ hasText: name })
      .filter({ has: this.page.getByRole('button', { name: 'Delete' }) })
      .last();

    await itemRow.getByRole('button', { name: 'Delete' }).click();

    // END
  }

  async clear() {
    // BEGIN
    await this.page.getByRole('button', { name: 'Clear cart' }).click();
    // END
  }
}

