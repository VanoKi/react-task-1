import { test, expect } from '@playwright/test';

// End-to-end user journeys for the product catalog.
test('app loads and shows the starting heading', async ({ page }) => {
  await page.goto('/');
  await expect(
    page.getByRole('heading', {
      name: 'Каталог товаров',
    }),
  ).toBeVisible();
});

test('pagination moves to the next page', async ({ page }) => {
  await page.goto('/?page=1');

  await page.getByRole('button', { name: 'Next' }).click();

  await expect(page).toHaveURL(/page=2/);
  await expect(page.getByText(/Page 2 of/iu)).toBeVisible();
});

test('search filters products and updates the URL', async ({ page }) => {
  await page.goto('/?page=1');

  await page.getByPlaceholder('Search products...').fill('phone');
  await page.getByRole('button', { name: 'Search' }).click();

  await expect(page).toHaveURL(/search=phone/);
  await expect(page.getByRole('listitem').first()).toBeVisible();
});

test('opens and closes product details while preserving the catalog URL', async ({ page }) => {
  await page.goto('/?page=1&search=phone');

  const firstProduct = page.getByRole('listitem').first();
  await expect(firstProduct).toBeVisible();
  await firstProduct.getByRole('link').click();

  await expect(page).toHaveURL(/\/products\/\d+\?page=1&search=phone/);
  await expect(page.getByRole('link', { name: 'Close details' })).toBeVisible();

  await page.getByRole('link', { name: 'Close details' }).click();
  await expect(page).toHaveURL(/\/\?page=1&search=phone/);
});

test('shows 404 page for an unknown route', async ({ page }) => {
  await page.goto('react-task-1/this-route-does-not-exist');

  await expect(page.getByRole('heading', { name: 'Page Not Found' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Go to Catalog' })).toHaveAttribute(
    'href',
    '/react-task-1/',
  );
});

test('keeps search results when a previous page request resolves late', async ({ page }) => {
  const makeResponse = (id: number, title: string, skip: number, total: number) => ({
    products: [{ id, title, description: 'Test product', price: 10, thumbnail: '' }],
    total,
    skip,
    limit: 10,
  });

  await page.route(
    (url) => url.hostname === 'dummyjson.com' && url.pathname.startsWith('/products'),
    async (route) => {
      const url = new URL(route.request().url());

      if (url.pathname === '/products/search' && url.searchParams.get('q') === 'phone') {
        await route.fulfill({ json: makeResponse(99, 'Phone search result', 0, 1) });
        return;
      }

      if (url.pathname === '/products' && url.searchParams.get('skip') === '10') {
        await page.waitForTimeout(1000);
        await route
          .fulfill({ json: makeResponse(11, 'Late page two result', 10, 20) })
          .catch(() => undefined);
        return;
      }

      await route.fulfill({ json: makeResponse(1, 'First page product', 0, 20) });
    },
  );

  await page.goto('/?page=1');

  const pageTwoRequest = page.waitForRequest((request) => {
    const url = new URL(request.url());
    return url.pathname === '/products' && url.searchParams.get('skip') === '10';
  });

  await page.getByRole('button', { name: 'Next' }).click();
  await pageTwoRequest;

  await page.getByPlaceholder('Search products...').fill('phone');
  await page.getByRole('button', { name: 'Search' }).click();

  await expect(page).toHaveURL(/page=1&search=phone/u);
  await expect(page.getByText('Phone search result')).toBeVisible();

  await page.waitForTimeout(1100);

  await expect(page.getByText('Phone search result')).toBeVisible();
  await expect(page.getByText('Late page two result')).not.toBeVisible();
});

test('closes product details when moving to the next page', async ({ page }) => {
  await page.goto('/?page=1');

  const firstProduct = page.getByRole('listitem').first();
  await expect(firstProduct).toBeVisible();
  await firstProduct.getByRole('link').click();
  await expect(page.getByRole('link', { name: 'Close details' })).toBeVisible();
  await page.getByRole('button', { name: 'Next' }).click();

  await expect(page).toHaveURL(/page=2/u);
  await expect(page.getByRole('link', { name: 'Close details' })).toHaveCount(0);
});
