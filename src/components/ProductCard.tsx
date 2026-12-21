import { Link, useSearchParams } from 'react-router';
import type { Product } from '../types/products.ts';

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const [searchParams] = useSearchParams();

  return (
    <article className="product-card">
      <Link to={`/products/${product.id}?${searchParams.toString()}`}>
        <img src={product.thumbnail} alt={product.title} />
        <h3>{product.title}</h3>
      </Link>
      <p>{product.description}</p>
      <p>${product.price.toFixed(2)}</p>
    </article>
  );
}
