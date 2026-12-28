import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { cartSlice } from '../store/cartSlice';
import { Cart } from './Cart';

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

it('shows cart totals', () => {
  const testStore = configureStore({
    reducer: { cart: cartSlice.reducer },
    preloadedState: { cart: [item] },
  });

  render(
    <Provider store={testStore}>
      <Cart />
    </Provider>,
  );

  expect(screen.getByText('Total items in the cart: 2')).toBeInTheDocument();
  expect(screen.getByText('Total price $: 20')).toBeInTheDocument();
});
