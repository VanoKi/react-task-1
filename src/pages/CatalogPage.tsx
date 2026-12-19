import { Outlet } from 'react-router';
import { useEffect, useState } from 'react';
import { fetchProducts } from '../api/products.ts';
import type { Product } from '../types/products.ts';

export function CatalogPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadProducts() {
      setIsLoading(true);
      setError(null);
      try {
        const data = await fetchProducts(10, 0);
        setProducts(data.products);
      } catch {
        setError('Failed to fetch products');
      } finally {
        setIsLoading(false);
      }
    }
    loadProducts();
  }, []);
  return (
    <>
      <h2>Каталог товаров</h2>
      {isLoading && <p>Loading products...</p>}

      {!isLoading && error && <p role="alert">{error}</p>}

      {!isLoading && !error && (
        <ul>
          {products.map((product) => (
            <li key={product.id}>
              <h3>{product.title}</h3>
              <p>{product.description}</p>
              <p>${product.price}</p>
              <img src={product.thumbnail} alt={product.title} />
            </li>
          ))}
        </ul>
      )}

      <Outlet />
    </>
  );
}
