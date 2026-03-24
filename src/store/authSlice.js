import { createSlice } from "@reduxjs/toolkit";

export const authSlice = createSlice({
  name: "auth",
  initialState: () => {
    try {
      const jwtToken = localStorage.getItem("jwtToken");
      const user = JSON.parse(localStorage.getItem("user"));
      return {
        isAuthenticated: jwtToken !== null && user !== null,
        user: user,
        jwtToken: jwtToken,
      };
    } catch (error) {
      console.error("Error parsing auth state from localStorage", error);
      return {
        isAuthenticated: false,
        user: null,
        jwtToken: null,
      };
    }
  },
  reducers: {
    loginSuccess: (state, action) => {
      state.isAuthenticated = true;
      state.user = action.payload.user;
      state.jwtToken = action.payload.jwtToken;
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      state.jwtToken = null;
    },
  },
});

export const { loginSuccess, logout } = authSlice.actions;

export default authSlice.reducer;

export const getIsAuthenticated = (state) => state.auth.isAuthenticated;

export const getAuthenticatedUser = (state) => state.auth.user;
