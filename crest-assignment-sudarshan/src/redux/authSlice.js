import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "../utils/axiosInstance";

export const loginUser = createAsyncThunk("auth/login", async (payload) => {
  const res = await axios.post("/auth/login", payload);
  return res.data;
});

export const signupUser = createAsyncThunk("auth/signup", async (payload) => {
  const res = await axios.post("/auth/signup", payload);
  return res.data;
});

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    token: localStorage.getItem("token") || null,
    loading: false,
    error: null,
  },
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      localStorage.removeItem("token");
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.fulfilled, (state, action) => {
        state.user = action.payload.user;
        state.token = action.payload.token;
        localStorage.setItem("token", action.payload.token);
      })
      .addCase(signupUser.fulfilled, (state) => {
        // Redirect to login manually
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
