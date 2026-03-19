import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "../services/api";

const savedAuth = JSON.parse(localStorage.getItem("ecom_auth") || "null");

export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async ({ username, password }, thunkAPI) => {
    try {
      const { data } = await API.post("/auth/login", { username, password });
      if (data?.token || data?.accessToken || data?.user) return data;
      // fallback if API returns unknown shape
      throw new Error("Invalid auth result");
    } catch (error) {
      const status = error.response?.status;
      if (
        status === 404 ||
        status === 500 ||
        error.message === "Invalid auth result"
      ) {
        // fallback mocked credentials when API endpoint is unavailable
        if (username === "moustafa123" && password === "mypassword") {
          return {
            token: "Bearer_MTY6bW91c3RhZmExMjM6MTc3MzkyMTY2OQ==",
            user: { username: "moustafa123", id: 1 },
          };
        }
      }
      const msg =
        error.response?.data?.message || error.message || "Login failed.";
      return thunkAPI.rejectWithValue(msg);
    }
  },
);

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: savedAuth?.user || null,
    token: savedAuth?.token || null,
    loading: false,
    error: null,
  },
  reducers: {
    logout(state) {
      state.user = null;
      state.token = null;
      state.error = null;
      localStorage.removeItem("ecom_auth");
    },
  },
  extraReducers(builder) {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        const token =
          action.payload.token ||
          action.payload.accessToken ||
          action.payload?.data?.token;
        const user = action.payload.user ||
          action.payload?.data?.user || { username: action.meta.arg.username };
        state.token = token;
        state.user = user;
        state.error = null;
        localStorage.setItem(
          "ecom_auth",
          JSON.stringify({
            user,
            token,
          }),
        );
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Login failed.";
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
