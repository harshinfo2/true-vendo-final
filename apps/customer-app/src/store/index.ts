import { configureStore, createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: { count: 0 },
  reducers: { addToCart: (state) => { state.count += 1; } }
});

export const { addToCart } = cartSlice.actions;
export const store = configureStore({ reducer: { cart: cartSlice.reducer } });
