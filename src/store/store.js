import { configureStore } from '@reduxjs/toolkit'
import cartReducer from '../features/cart/cartSlice'


const loadCart = () => {
  try {
    const saved = localStorage.getItem('cart')
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}


export const store = configureStore({
  reducer: { cart: cartReducer },
  preloadedState: { cart: { items: loadCart() } },
})


store.subscribe(() => {
  try {
    localStorage.setItem('cart', JSON.stringify(store.getState().cart.items))
  } catch {
   
  }
})

export default store