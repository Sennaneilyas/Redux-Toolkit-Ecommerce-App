import { createSlice } from '@reduxjs/toolkit'

const cartSlice = createSlice({
    name: 'cartItems',

    initialState: {
        items: []
    },

    reducers: {

        addItem: (state, action) => {
            const isExists = state.items.find(item => item.id === action.payload.id)
            if (isExists) {
                isExists.quantity = action.payload.quantity
                return
            }
            state.items.push({ ...action.payload, quantity: 1, id: state.items.length + 1 })
        },

        removeItem: (state, action) => {
            state.items = state.items.filter(item => item.id !== action.payload)
        },

        updateQuantity: (state, action) => {
            const itemToUpdate = state.items.find(item => item.id === action.payload.id)
            itemToUpdate.quantity += action.payload.quantity
        }

    }
})

export const { addItem, removeItem, updateQuantity } = cartSlice.actions
export default cartSlice.reducer