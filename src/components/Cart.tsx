import { useSelector } from 'react-redux';
import type { RootState } from '../store/store';
import { CartItemCard } from './CartItem';

export const Cart = () => {
  const cart = useSelector((state: RootState) => state.cart);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.quantity * item.price, 0);

  return (
    <section className="cart-panel">
      <h2>The Cart</h2>
      <h4>Total items in the cart: {totalItems}</h4>
      <h4>Total price $: {totalPrice}</h4>
      <ul className="cart-list">
        {cart.map((item) => (
          <li key={item.id} className="cart-row">
            <CartItemCard item={item} />
          </li>
        ))}
      </ul>
    </section>
  );
};
