import { test, expect } from '@playwright/test';
import { CartPage } from '../pages/CartPage.js';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('Задание 1', async ({ page }) => {
  const model = new CartPage(page);
  // BEGIN
  await model.addProduct('Red Lipstick');
  await page.getByRole('link', { name: 'Cart' }).click();

  const redLipstickRow = page
    .locator('tr, li, article, div')
    .filter({ hasText: 'Red Lipstick' })
    .filter({ has: page.getByRole('button', { name: 'Delete' }) })
    .last();

  await expect(redLipstickRow).toBeVisible();
  // END
});

test('Задание 2', async ({ page }) => {
  const model = new CartPage(page);
  // BEGIN
  await model.open();

  await expect(page).toHaveURL(/\/cart$/);
  await expect(page.getByRole('link', { name: 'Continue shopping' })).toBeVisible();

  // END
});

test('Задание 3', async ({ page }) => {
  const model = new CartPage(page);
  // BEGIN
  const addFromCatalog = async (productName) => {
    const card = page
      .locator('article, li, div')
      .filter({ hasText: productName })
      .filter({ has: page.getByRole('button', { name: 'Add to cart' }) })
      .last();
    await card.getByRole('button', { name: 'Add to cart' }).click();
  };

  await addFromCatalog('Red Lipstick');
  await addFromCatalog('Apple');

  await page.getByRole('link', { name: 'Cart' }).click();

  const redLipstickRow = page
    .locator('tr, li, article, div')
    .filter({ hasText: 'Red Lipstick' })
    .filter({ has: page.getByRole('button', { name: 'Delete' }) })
    .last();

  const appleRow = page
    .locator('tr, li, article, div')
    .filter({ hasText: 'Apple' })
    .filter({ has: page.getByRole('button', { name: 'Delete' }) })
    .last();

  await expect(redLipstickRow).toBeVisible();
  await expect(appleRow).toBeVisible();

  await model.removeProduct('Red Lipstick');

  await expect(redLipstickRow).toBeHidden();
  await expect(appleRow).toBeVisible();

  // END
});

test('Задание 4', async ({ page }) => {
  const model = new CartPage(page);
  // BEGIN
  const addFromCatalog = async (productName) => {
    const card = page
      .locator('article, li, div')
      .filter({ hasText: productName })
      .filter({ has: page.getByRole('button', { name: 'Add to cart' }) })
      .last();
    await card.getByRole('button', { name: 'Add to cart' }).click();
  };

  await addFromCatalog('Red Lipstick');
  await addFromCatalog('Apple');

  await page.getByRole('link', { name: 'Cart' }).click();

  const redLipstickRow = page
    .locator('tr, li, article, div')
    .filter({ hasText: 'Red Lipstick' })
    .filter({ has: page.getByRole('button', { name: 'Delete' }) })
    .last();

  const appleRow = page
    .locator('tr, li, article, div')
    .filter({ hasText: 'Apple' })
    .filter({ has: page.getByRole('button', { name: 'Delete' }) })
    .last();

  await expect(redLipstickRow).toBeVisible();
  await expect(appleRow).toBeVisible();

  await model.clear();

  await expect(redLipstickRow).toBeHidden();
  await expect(appleRow).toBeHidden();

  // END
});

