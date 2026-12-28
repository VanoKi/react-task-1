import { useSelector } from 'react-redux';
import type { RootState } from '../store/store';
import type { AppDispatch } from '../store/store';
import { useDispatch } from 'react-redux';
import { addProduct, decreaseQuantity, removeProduct } from '../store/cartSlice';

export const Cart = () => {
  const cart = useSelector((state: RootState) => state.cart);
  const dispatch = useDispatch<AppDispatch>();

  return (
    <section className="cart-panel">
      <h2>The Cart</h2>
      <ul className="cart-list">
        {cart.map((item) => (
          <li key={item.id} className="cart-row">
            <div className="cart-item-info">
              {item.title} — quantity: {item.quantity} - price: {item.price}
            </div>
            <div className="cart-controls">
              <button type="button" onClick={() => dispatch(addProduct(item))}>
                +
              </button>
              <button type="button" onClick={() => dispatch(decreaseQuantity(item.id))}>
                -
              </button>
              <button type="button" onClick={() => dispatch(removeProduct(item.id))}>
                remove
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};
