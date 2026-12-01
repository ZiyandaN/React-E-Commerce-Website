import { createSlice } from '@reduxjs/toolkit'

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [] },   
  reducers: {

    
    addItem: (state, action) => {
      const existing = state.items.find((i) => i.id === action.payload.id)
      if (existing) existing.quantity += 1
      else state.items.push({ ...action.payload, quantity: 1 })
    },

  
    removeItem: (state, action) => {
      state.items = state.items.filter((i) => i.id !== action.payload)
    },

    
    increaseQty: (state, action) => {
      const item = state.items.find((i) => i.id === action.payload)
      if (item) item.quantity += 1
    },

  
    decreaseQty: (state, action) => {
      const item = state.items.find((i) => i.id === action.payload)
      if (item && item.quantity > 1) item.quantity -= 1
    },

    
    clearCart: (state) => {
      state.items = []
    },
  },
})

export const { addItem, removeItem, increaseQty, decreaseQty, clearCart } = cartSlice.actions
export default cartSlice.reducer

// SELECTORS: small functions that read or calculate from the cart.
export const selectCartItems = (state) => state.cart.items

export const selectCartTotalQty = (state) =>
  state.cart.items.reduce((sum, i) => sum + i.quantity, 0)

export const selectCartTotalPrice = (state) =>
  state.cart.items.reduce((sum, i) => sum + i.price * i.quantity, 0)