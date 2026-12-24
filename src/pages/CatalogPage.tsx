import { Outlet, useSearchParams, useNavigate } from 'react-router';
import { useEffect, useState } from 'react';
import { fetchProducts } from '../api/products.ts';
import type { Product } from '../types/products.ts';
import { ProductCard } from '../components/ProductCard.tsx';
import { SearchBar } from '../components/SearchBar.tsx';

export function CatalogPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Number(searchParams.get('page') ?? `1`);
  const query = searchParams.get('search') ?? '';
  const limit = 10;
  const skip = (page - 1) * limit;
  const navigate = useNavigate();

  function changePage(nextPage: number) {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set('page', String(nextPage));
    navigate({
      pathname: '/',
      search: `?${nextParams.toString()}`,
    });
  }

  function handleSearch(query: string) {
    const nextParams = new URLSearchParams(searchParams);

    if (query) {
      nextParams.set('search', query);
    } else {
      nextParams.delete('search');
    }
    nextParams.set('page', '1');
    setSearchParams(nextParams);
  }

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      setIsLoading(true);
      setError(null);

      try {
        const data = await fetchProducts(limit, skip, query, controller.signal);

        if (controller.signal.aborted) return;

        setProducts(data.products);
        setTotal(data.total);
      } catch {
        if (!controller.signal.aborted) {
          setError('Failed to fetch products');
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadProducts();

    return () => controller.abort();
  }, [skip, query]);

  useEffect(() => {
    if (searchParams.has('page')) {
      return;
    }
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set('page', '1');
    setSearchParams(nextParams, { replace: true });
  }, [searchParams, setSearchParams]);

  return (
    <div className="catalog-layout">
      <section>
        <SearchBar onSearch={handleSearch} initialValue={query} key={query} />
        <h2>Каталог товаров</h2>
        {isLoading && <p>Loading products...</p>}

        {!isLoading && error && <p role="alert">{error}</p>}

        {!isLoading && !error && (
          <ul>
            {products.map((product) => (
              <li key={product.id}>
                <ProductCard product={product} />
              </li>
            ))}
          </ul>
        )}

        {!isLoading && !error && (
          <nav aria-label="Pagination">
            <button type="button" disabled={page <= 1} onClick={() => changePage(page - 1)}>
              Previous
            </button>

            <span>
              Page {page} of {Math.ceil(total / limit)}
            </span>

            <button
              type="button"
              disabled={skip + limit >= total}
              onClick={() => changePage(page + 1)}
            >
              Next
            </button>
          </nav>
        )}
      </section>

      <Outlet context={{ products, isLoading }} />
    </div>
  );
}
