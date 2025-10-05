import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "../api";
import { fetchCart } from "./cartSlice";

export const fetchOrders = createAsyncThunk('orders/fetchAll', async (_, { rejectWithValue }) => {
  try {
    const data = await api.getOrders();
    return data;
  } catch (err) {
    return rejectWithValue(err.message || 'Failed to fetch orders');
  }
});

export const deleteOrder = createAsyncThunk('orders/delete', async (id, { rejectWithValue, dispatch }) => {
  try {
    await api.deleteOrder(id);
    return id;
  } catch (err) {
    return rejectWithValue(err.message || 'Failed to delete order');
  }
});

export const placeOrder = createAsyncThunk('orders/placeOrder', async ({ cartId='default', firstName, lastName, address }, { rejectWithValue, dispatch }) => {
  try {
    const res = await api.placeOrder({ cartId, firstName, lastName, address });
    dispatch(fetchCart(cartId));
    dispatch(fetchOrders());
    return res;
  } catch (err) {
    return rejectWithValue(err.message || 'Failed to place order');
  }
});

const ordersSlice = createSlice({
  name: "orders",
  initialState: { orders: [], loading: false },
  reducers: {},
  extraReducers: (builder) => {
    builder
       .addCase(fetchOrders.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchOrders.fulfilled, (state, action) => { state.orders = action.payload; state.loading = false; })
      .addCase(fetchOrders.rejected, (state, action) => { state.loading = false; state.error = action.payload; })

      .addCase(deleteOrder.fulfilled, (state, action) => {
        state.orders = state.orders.filter((o) => o.id !== action.payload);
      })
      .addCase(deleteOrder.rejected, (state, action) => {
        state.error = action.payload;
      })

      .addCase(placeOrder.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(placeOrder.fulfilled, (state, action) => {
        state.loading = false;
        state.lastOrder = action.payload;
      })
      .addCase(placeOrder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default ordersSlice.reducer;
