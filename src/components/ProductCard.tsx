import { Link } from 'react-router';
import type { Product } from '../types/products.ts';

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="product-card">
      <Link to={`/products/${product.id}`}>
        <img src={product.thumbnail} alt={product.title} />
        <h3>{product.title}</h3>
      </Link>
      <p>{product.description}</p>
      <p>${product.price.toFixed(2)}</p>
    </article>
  );
}
