import { createSlice } from "@reduxjs/toolkit";
import { clearAuthData, getStoredAdmin, getStoredToken, setAuthData } from "../utils/storage";

const initialState = {
  token: getStoredToken(),
  admin: getStoredAdmin(),
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      state.token = action.payload.token;
      state.admin = action.payload.admin;
      setAuthData(action.payload);
    },
    logout: (state) => {
      state.token = null;
      state.admin = null;
      clearAuthData();
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;
