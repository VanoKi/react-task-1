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
      <h4>{product.title}</h4>
      <p>${product.price}</p>
      <button type="button" onClick={() => dispatch(addProduct(product))}>
        Add to cart
      </button>
    </article>
  );
};
