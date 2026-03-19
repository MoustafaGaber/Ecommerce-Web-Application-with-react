import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "../services/api";

const savedCart = JSON.parse(localStorage.getItem("ecom_cart") || "null");

export const fetchUserCart = createAsyncThunk(
  "cart/fetchUserCart",
  async (userId, thunkAPI) => {
    try {
      const { data } = await API.get(`/carts/user/${userId}`);
      return data;
    } catch {
      return thunkAPI.rejectWithValue("Cannot fetch cart.");
    }
  },
);

export const createCart = createAsyncThunk(
  "cart/createCart",
  async ({ userId, products }, thunkAPI) => {
    try {
      const { data } = await API.post("/carts", { userId, products });
      return data;
    } catch {
      return thunkAPI.rejectWithValue("Cannot create cart.");
    }
  },
);

export const deleteCart = createAsyncThunk(
  "cart/deleteCart",
  async (id, thunkAPI) => {
    try {
      await API.delete(`/carts/${id}`);
      return id;
    } catch {
      return thunkAPI.rejectWithValue("Cannot delete cart.");
    }
  },
);

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: savedCart?.items || [],
    cartId: savedCart?.cartId || null,
    loading: false,
    error: null,
    lastFetched: null,
  },
  reducers: {
    addItem(state, action) {
      const existing = state.items.find(
        (i) => i.productId === action.payload.productId,
      );
      if (existing) existing.quantity += action.payload.quantity;
      else state.items.push(action.payload);
      localStorage.setItem(
        "ecom_cart",
        JSON.stringify({ items: state.items, cartId: state.cartId }),
      );
    },
    removeItem(state, action) {
      state.items = state.items.filter(
        (item) => item.productId !== action.payload,
      );
      localStorage.setItem(
        "ecom_cart",
        JSON.stringify({ items: state.items, cartId: state.cartId }),
      );
    },
    clearCart(state) {
      state.items = [];
      state.cartId = null;
      localStorage.removeItem("ecom_cart");
    },
    setCartId(state, action) {
      state.cartId = action.payload;
      localStorage.setItem(
        "ecom_cart",
        JSON.stringify({ items: state.items, cartId: action.payload }),
      );
    },
  },
  extraReducers(builder) {
    builder
      .addCase(fetchUserCart.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUserCart.fulfilled, (state, action) => {
        state.loading = false;
        const first = action.payload?.[0];
        if (first) {
          state.items = first.products || [];
          state.cartId = first.id;
        }
        state.lastFetched = Date.now();
      })
      .addCase(fetchUserCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createCart.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createCart.fulfilled, (state, action) => {
        state.loading = false;
        state.cartId = action.payload.id;
        localStorage.setItem(
          "ecom_cart",
          JSON.stringify({ items: state.items, cartId: action.payload.id }),
        );
      })
      .addCase(createCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(deleteCart.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteCart.fulfilled, (state) => {
        state.loading = false;
        state.items = [];
        state.cartId = null;
        localStorage.removeItem("ecom_cart");
      })
      .addCase(deleteCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { addItem, removeItem, clearCart, setCartId } = cartSlice.actions;
export default cartSlice.reducer;
