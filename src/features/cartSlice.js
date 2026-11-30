import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  value: [],
};

export const cartSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: { 
    //1. add to cart 
    add_to_cart: (state) => {
      
      state.value += 1;
    },
    //decrease quantitiy
    decrease_quantity: (state) => {
      state.value -= 1;
    },
    //delete from cart
    delete_from_cart: (state, action) => {
      state.value += action.payload;
    },
  },
});

// Action creators are generated for each case reducer function
export const { add_to_cart, decrease_quantity, delete_from_cart} = cartSlice .actions;

export default cartSlice.reducer;