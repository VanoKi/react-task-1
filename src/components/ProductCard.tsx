import type { Product } from '../types/types';
import type { AppDispatch } from '../store/store';
import { useDispatch } from 'react-redux';
import '../styles.css';
import { addProduct } from '../store/cartSlice';

type ProductCardProps = {
  product: Product;
};
export const ProductCard = ({ product }: ProductCardProps) => {
  const dispatch = useDispatch<AppDispatch>();
  return (
    <article className="product-card">
      <img src={product.image} alt={product.title} />
      <div className="product-card-heading">
        <h5>Category: {product.category}</h5>
        <h4>{product.title}</h4>
      </div>
      <p>${product.price}</p>
      <button type="button" onClick={() => dispatch(addProduct(product))}>
        Add to cart
      </button>
    </article>
  );
};
