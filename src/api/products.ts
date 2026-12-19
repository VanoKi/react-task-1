import type { ProductsResponse } from '../types/products.ts';

const PRODUCTS_URL = 'https://dummyjson.com/products';

export async function fetchProducts(
  limit: number,
  skip: number,
  signal?: AbortSignal,
): Promise<ProductsResponse> {
  const params = new URLSearchParams({
    limit: String(limit),
    skip: String(skip),
  });

  const response = await fetch(`${PRODUCTS_URL}?${params}`, { signal });

  if (!response.ok) {
    throw new Error('Failed to load products');
  }

  return (await response.json()) as ProductsResponse;
}
