import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  users: null,
};

const usersSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    loaduser: (state, action) => {
      state.users = action.payload;
    },
    removeuser: (state, action) => {
      state.users = null;
    },
  },
});

export const { loaduser, removeuser } = usersSlice.actions;

export default usersSlice.reducer;
