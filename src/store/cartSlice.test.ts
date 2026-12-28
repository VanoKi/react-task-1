import { addProduct, cartSlice } from './cartSlice';
import type { Product } from '../types/types';

const product: Product = {
  id: 1,
  title: 'Backpack',
  price: 29.99,
  description: 'A practical backpack',
  category: 'bags',
  image: '/backpack.png',
  rating: { rate: 4.5, count: 10 },
};

it('adds a product to an empty cart with quantity 1', () => {
  const result = cartSlice.reducer([], addProduct(product));

  expect(result).toEqual([{ ...product, quantity: 1 }]);
});
