import type { Product } from '../types/types';
import '../styles.css';

type ProductCardProps = {
  product: Product;
};
export const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <article className="product-card">
      <img src={product.image} alt={product.title} />
      <h4>{product.title}</h4>
      {/*<p>{product.description}</p>*/}
      <p>${product.price}</p>
    </article>
  );
};
