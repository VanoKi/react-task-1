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
              <p>
                {item.title} — quantity: {item.quantity}
              </p>
              <p>price: {item.price}</p>
            </div>
            <div className="cart-controls">
              <button
                type="button"
                onClick={() => dispatch(addProduct(item))}
                className="cart-quantity-button"
              >
                +
              </button>
              <button
                type="button"
                onClick={() => dispatch(decreaseQuantity(item.id))}
                className="cart-quantity-button"
              >
                -
              </button>
              <button
                type="button"
                onClick={() => dispatch(removeProduct(item.id))}
                className="cart-remove-button"
              >
                remove
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};
