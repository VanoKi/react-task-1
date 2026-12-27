import { createSlice } from '@reduxjs/toolkit';
import type { CartItem } from '../types/types';

const initialState: CartItem[] = [];

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {},
});
