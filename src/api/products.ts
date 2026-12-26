import type { Product } from '../types/types';

export async function fetchProducts(): Promise<Product[]> {
  const url = 'https://fakestoreapi.com/products';
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Failed to load products');
  }
  return (await response.json()) as Product[];
}
