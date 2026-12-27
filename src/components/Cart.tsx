import { useSelector } from 'react-redux';
import type { RootState } from '../store/store';

export const Cart = () => {
  const cart = useSelector((state: RootState) => state.cart);
  return (
    <section>
      <h2>Корзина</h2>
      <ul>
        {cart.map((item, index) => (
          <li key={`${item.id}-${index}`}>
            {item.title} — количество: {item.quantity}
          </li>
        ))}
      </ul>
    </section>
  );
};
