import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  value: [],
};

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    //1. add to cart
    add_to_cart: (state, action) => {
      const existing = state.value.find((item) => item.id === action.payload.id);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.value.push({ ...action.payload, quantity: 1 });
      }
    },
    //decrease quantity
    decrease_quantity: (state, action) => {
      const existing = state.value.find((item) => item.id === action.payload);
      if (existing && existing.quantity > 1) {
        existing.quantity -= 1;
      }
    },
    //delete from cart
    delete_from_cart: (state, action) => {
      state.value = state.value.filter((item) => item.id !== action.payload);
    },
  },
});

// Action creators are generated for each case reducer function
export const { add_to_cart, decrease_quantity, delete_from_cart } = cartSlice.actions;

export default cartSlice.reducer;