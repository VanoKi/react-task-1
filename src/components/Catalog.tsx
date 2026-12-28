import { useEffect, useState } from 'react';
import type { Product } from '../types/types';
import { fetchProducts } from '../api/products';
import { ProductCard } from './ProductCard';

export const Catalog = () => {
  const [load, setLoad] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    async function loadProducts() {
      setLoad(true);
      setError(null);
      try {
        const data = await fetchProducts();
        setProducts(data);
      } catch {
        setError('Failed to fetch products');
      } finally {
        setLoad(false);
      }
    }
    loadProducts();
  }, []);

  return (
    <section>
      <h2>Catalog</h2>
      {load && <p>Loading products...</p>}
      {!load && error && <p role="alert">{error}</p>}
      {!load && !error && (
        <ul className="catalog-list">
          {products.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};
