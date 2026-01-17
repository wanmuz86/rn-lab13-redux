import { createSlice } from "@reduxjs/toolkit"

const initialState = {
  items: [], // each item: { id, name, price }
}

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem(state, action) {
      // action.payload: { id, name, price }
      state.items.push(action.payload)
    },
    removeItem(state, action) {
      const id = action.payload
      state.items = state.items.filter((item) => item.id !== id)
    },
    clearCart(state) {
      state.items = []
    },
  },
})

export const { addItem, removeItem, clearCart } = cartSlice.actions
export default cartSlice.reducer
