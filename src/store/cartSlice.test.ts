import type { Product } from '../types/types';
import { addProduct, cartSlice, decreaseQuantity } from './cartSlice';

const product: Product = {
  id: 1,
  title: 'Backpack',
  price: 29.99,
  description: 'A practical backpack',
  category: 'bags',
  image: '/backpack.png',
  rating: { rate: 4.5, count: 10 },
};

it('removes an item when its quantity is decreased from one', () => {
  const cart = [{ ...product, quantity: 1 }];

  const result = cartSlice.reducer(cart, decreaseQuantity(product.id));

  expect(result).toEqual([]);
});

it('increases quantity when an existing product is added again', () => {
  const cart = [{ ...product, quantity: 1 }];

  const result = cartSlice.reducer(cart, addProduct(product));

  expect(result).toEqual([{ ...product, quantity: 2 }]);
});

it('restores the cart from localStorage', async () => {
  const savedCart = [{ ...product, quantity: 2 }];
  localStorage.setItem('cart', JSON.stringify(savedCart));

  vi.resetModules();
  const { cartSlice: freshCartSlice } = await import('./cartSlice');

  const initialState = freshCartSlice.reducer(undefined, { type: 'test/init' });

  expect(initialState).toEqual(savedCart);
  localStorage.removeItem('cart');
});
