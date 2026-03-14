import { configureStore } from "@reduxjs/toolkit";
import productsSlice from './productSlice'
import cartReducer from './cartSlice'

export const store = configureStore({
    reducer: {
        products: productsSlice,
        cart: cartReducer
    }
})