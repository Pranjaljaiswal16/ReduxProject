import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  carts: [],
};

export const cartsSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    loadcart: (state, action) => {
      state.carts = action.payload;
    },
  },
});

export const { loadcart } = cartsSlice.actions;

export default cartsSlice.reducer;
