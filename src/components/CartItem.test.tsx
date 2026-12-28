import { fireEvent, render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { cartSlice } from '../store/cartSlice';
import { CartItemCard } from './CartItem';

const item = {
  id: 1,
  title: 'Backpack',
  price: 10,
  description: 'Bag',
  category: 'bags',
  image: '/bag.png',
  rating: { rate: 4, count: 2 },
  quantity: 2,
};

it('shows item data and dispatches quantity controls', () => {
  const testStore = configureStore({
    reducer: { cart: cartSlice.reducer },
    preloadedState: { cart: [item] },
  });

  render(
    <Provider store={testStore}>
      <CartItemCard item={item} />
    </Provider>,
  );

  expect(screen.getByText('quantity: 2')).toBeInTheDocument();
  expect(screen.getByText('price: 20')).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: '+' }));
  expect(testStore.getState().cart[0].quantity).toBe(3);

  fireEvent.click(screen.getByRole('button', { name: '-' }));
  expect(testStore.getState().cart[0].quantity).toBe(2);

  fireEvent.click(screen.getByRole('button', { name: 'remove' }));
  expect(testStore.getState().cart).toHaveLength(0);
});
