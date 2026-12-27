import { createSlice } from '@reduxjs/toolkit';
import type { CartItem, Product } from '../types/types';
import type { PayloadAction } from '@reduxjs/toolkit';

const initialState: CartItem[] = [];

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addProduct: (state, action: PayloadAction<Product>) => {
      state.unshift({ ...action.payload, quantity: 1 });
    },
  },
});

export const { addProduct } = cartSlice.actions;
