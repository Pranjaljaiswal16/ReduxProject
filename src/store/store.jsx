import { configureStore } from "@reduxjs/toolkit";
import usersSlice from "./Reducers/usersSlice";
import productsSlice from "./Reducers/productsSlice";
import cartsSlice from "./Reducers/cartsSlice";

export const store = configureStore({
  reducer: {
    userReducer: usersSlice,
    productReducer: productsSlice,
    cartReducer: cartsSlice,
  },
});
