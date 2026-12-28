import { test, expect } from '@playwright/test';

// Smoke test — proves the Playwright setup works end-to-end against the built app.
// Replace / expand with real user-journey specs as you build the app (see docs/TASK.md, Feature 9):
// add to cart, change quantity, the cart persists across navigation and reload, toggle the theme.
test('app loads and shows the starting heading', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /mini-shop/iu })).toBeVisible();
});
test('add product to cart', async ({ page }) => {
  await page.goto('/');
  const card = page.getByRole('article').first();
  await expect(card).toBeVisible();

  const title = await card.getByRole('heading', { level: 4 }).innerText();
  await card.getByRole('button', { name: 'Add to cart' }).click();

  await expect(page.getByText('Total items in the cart: 1')).toBeVisible();
  await expect(page.locator('.cart-panel').getByText(title, { exact: true })).toBeVisible();
});
test('change the amount of the items in the cart', async ({ page }) => {
  await page.goto('/');

  const card = page.getByRole('article').first();
  await card.getByRole('button', { name: 'Add to cart' }).click();

  const cartItem = page.locator('.cart-row').first();
  await expect(cartItem.getByText('quantity: 1')).toBeVisible();

  await cartItem.getByRole('button', { name: '+' }).click();

  await expect(cartItem.getByText('quantity: 2')).toBeVisible();
  await expect(page.getByText('Total items in the cart: 2')).toBeVisible();
});
test('cart persists after page reload', async ({ page }) => {
  await page.goto('/');

  const card = page.getByRole('article').first();
  const title = await card.getByRole('heading', { level: 4 }).innerText();

  await card.getByRole('button', { name: 'Add to cart' }).click();
  await expect(page.getByText('Total items in the cart: 1')).toBeVisible();

  await page.reload();

  await expect(page.getByText('Total items in the cart: 1')).toBeVisible();
  await expect(page.locator('.cart-panel').getByText(title, { exact: true })).toBeVisible();
});
test('theme switch toggles between light and dark', async ({ page }) => {
  await page.goto('/');

  const themeSwitch = page.getByRole('switch');

  await expect(themeSwitch).not.toBeChecked();
  await themeSwitch.click();
  await expect(themeSwitch).toBeChecked();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

  await themeSwitch.click();
  await expect(themeSwitch).not.toBeChecked();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});
