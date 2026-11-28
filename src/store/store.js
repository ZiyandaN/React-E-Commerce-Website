import { configureStore } from '@reduxjs/toolkit'

export const store = configureStore({
  reducer: {}, // Add your reducers here
  middleware: [], // Optional middleware configuration
  devTools: process.env.NODE_ENV !== 'production', // Enable Redux DevTools
})
