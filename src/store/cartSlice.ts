import { createSlice } from '@reduxjs/toolkit';
import type { CartItem, Product } from '../types/types';
import type { PayloadAction } from '@reduxjs/toolkit';

const savedCart = localStorage.getItem('cart');
// const initialState: CartItem[] = [];
const localCart = () => {
  if (!savedCart) return [];
  return JSON.parse(savedCart) as CartItem[];
};

export const cartSlice = createSlice({
  name: 'cart',
  initialState: localCart(),
  reducers: {
    addProduct: (state, action: PayloadAction<Product>) => {
      const existingItem = state.find((item) => item.id === action.payload.id);
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.unshift({ ...action.payload, quantity: 1 });
      }
    },
    removeProduct: (state, action: PayloadAction<number>) =>
      state.filter((elem) => elem.id !== action.payload),
    decreaseQuantity: (state, action: PayloadAction<number>) => {
      const item = state.find((elem) => elem.id === action.payload);
      if (!item) return;
      if (item.quantity === 1) {
        return state.filter((elem) => elem.id !== action.payload);
      }
      item.quantity -= 1;
    },
  },
});

export const { addProduct, removeProduct, decreaseQuantity } = cartSlice.actions;
