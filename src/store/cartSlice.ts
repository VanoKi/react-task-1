import { createSlice, nanoid } from '@reduxjs/toolkit';
import type { CartItem, Product } from '../types/types';
import type { PayloadAction } from '@reduxjs/toolkit';

const initialState: CartItem[] = [];

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addProduct: {
      reducer: (state, action: PayloadAction<CartItem>) => {
        state.unshift(action.payload);
      },
      prepare: (product: Product) => ({
        payload: {
          ...product,
          cartItemId: nanoid(),
          quantity: 1,
        },
      }),
    },
    removeProduct: (state, action: PayloadAction<string>) =>
      state.filter((elem) => elem.cartItemId !== action.payload),
  },
});

export const { addProduct, removeProduct } = cartSlice.actions;
