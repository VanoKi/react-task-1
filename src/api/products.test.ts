import { fetchProducts } from './products';

it('returns products from a successful response', async () => {
  const products = [{ id: 1, title: 'Backpack' }];

  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue({
      ok: true,
      json: vi.fn().mockResolvedValue(products),
    }),
  );

  await expect(fetchProducts()).resolves.toEqual(products);

  expect(fetch).toHaveBeenCalledWith('https://fakestoreapi.com/products');

  vi.unstubAllGlobals();
});

it('throws when the server response is not ok', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false }));

  try {
    await expect(fetchProducts()).rejects.toThrow('Failed to load products');
  } finally {
    vi.unstubAllGlobals();
  }
});
