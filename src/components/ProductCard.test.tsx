import { fireEvent, render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { ProductCard } from './ProductCard';
import { store } from '../store/store';

const product = {
  id: 1,
  title: 'Backpack',
  price: 29.99,
  description: 'A practical backpack',
  category: 'bags',
  image: '/backpack.png',
  rating: { rate: 4.5, count: 10 },
};

it('shows product details and adds the product to the cart', () => {
  render(
    <Provider store={store}>
      <ProductCard product={product} />
    </Provider>,
  );

  expect(screen.getByRole('heading', { name: 'Backpack' })).toBeInTheDocument();
  expect(screen.getByText('$29.99')).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Add to cart' }));

  expect(store.getState().cart).toContainEqual({ ...product, quantity: 1 });
});
