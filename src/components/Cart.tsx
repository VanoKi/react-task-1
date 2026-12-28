import { useSelector } from 'react-redux';
import type { RootState } from '../store/store';
import type { AppDispatch } from '../store/store';
import { useDispatch } from 'react-redux';
import { addProduct, decreaseQuantity, removeProduct } from '../store/cartSlice';

export const Cart = () => {
  const cart = useSelector((state: RootState) => state.cart);
  const dispatch = useDispatch<AppDispatch>();

  return (
    <section>
      <h2>The Cart</h2>
      <ul>
        {cart.map((item) => (
          <li key={item.id}>
            <p>
              {item.title} — количество: {item.quantity}
            </p>
            <button type="button" onClick={() => dispatch(addProduct(item))}>
              +
            </button>
            <button type="button" onClick={() => dispatch(decreaseQuantity(item.id))}>
              -
            </button>
            <button type="button" onClick={() => dispatch(removeProduct(item.id))}>
              remove
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
};
