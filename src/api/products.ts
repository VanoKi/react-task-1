import type { ProductsResponse } from '../types/products.ts';
export async function fetchProducts(
  limit: number,
  skip: number,
  query?: string,
  signal?: AbortSignal,
): Promise<ProductsResponse> {
  const url = query ? 'https://dummyjson.com/products/search' : 'https://dummyjson.com/products';

  const params = new URLSearchParams({
    limit: String(limit),
    skip: String(skip),
  });

  if (query) {
    params.set('q', query);
  }

  const response = await fetch(`${url}?${params}`, { signal });

  if (!response.ok) {
    throw new Error('Failed to load products');
  }

  return (await response.json()) as ProductsResponse;
}
