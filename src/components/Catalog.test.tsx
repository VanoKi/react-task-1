import { render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import { fetchProducts } from '../api/products';
import { Catalog } from './Catalog';
import { Provider } from 'react-redux';
import { store } from '../store/store';

vi.mock('../api/products', () => ({
  fetchProducts: vi.fn(),
}));

it('renders products after loading', async () => {
  vi.mocked(fetchProducts).mockResolvedValue([
    {
      id: 1,
      title: 'Backpack',
      price: 29.99,
      description: 'A practical backpack',
      category: 'bags',
      image: '/backpack.png',
      rating: { rate: 4.5, count: 10 },
    },
  ]);

  render(
    <Provider store={store}>
      <Catalog />
    </Provider>,
  );

  expect(await screen.findByText('Backpack')).toBeInTheDocument();
});

it('shows an error when loading products fails', async () => {
  vi.mocked(fetchProducts).mockRejectedValue(new Error('Network error'));

  render(
    <Provider store={store}>
      <Catalog />
    </Provider>,
  );

  expect(await screen.findByRole('alert')).toHaveTextContent('Failed to fetch products');
});

it('shows a loading message while products are loading', () => {
  vi.mocked(fetchProducts).mockReturnValue(new Promise(() => {}));

  render(
    <Provider store={store}>
      <Catalog />
    </Provider>,
  );

  expect(screen.getByText('Loading products...')).toBeInTheDocument();
});
