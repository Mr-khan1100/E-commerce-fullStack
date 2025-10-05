import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '../api';

export const fetchCart = createAsyncThunk('cart/fetch', async (cartId='default', { rejectWithValue }) => {
  try{
    const data = await api.getCart(cartId);
    return data;
  }catch(err){ return rejectWithValue(err.message || 'Failed to fetch cart'); }
});

export const addToCart = createAsyncThunk('cart/add', async ({ productId, quantity=1, cartId='default' }, { dispatch, rejectWithValue }) => {
  try{
    await api.addToCart(productId, quantity, cartId);
    const data = await api.getCart(cartId);
    return data;
  }catch(err){ return rejectWithValue(err.message || 'Failed to add to cart'); }
});

export const updateCartQuantity = createAsyncThunk('cart/update', async ({ productId, quantity, cartId='default' }, { rejectWithValue }) => {
  try{
    await api.updateCart(productId, quantity, cartId);
    const data = await api.getCart(cartId);
    return data;
  }catch(err){ return rejectWithValue(err.message || 'Failed to update cart'); }
});

export const removeFromCart = createAsyncThunk('cart/remove', async ({ productId, cartId='default' }, { rejectWithValue }) => {
  try{
    await api.removeFromCart(productId, cartId);
    const data = await api.getCart(cartId);
    return data;
  }catch(err){ return rejectWithValue(err.message || 'Failed to remove from cart'); }
});

// export const placeOrder = createAsyncThunk('cart/placeOrder', async ({ cartId='default', firstName, lastName, address }, { rejectWithValue }) => {
//   try{
//     const res = await api.placeOrder({ cartId, firstName, lastName, address });
//     return res;
//   }catch(err){ return rejectWithValue(err.message || 'Failed to place order'); }
// });

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [], loading: false, error: null, lastOrder: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCart.pending, (state)=>{ state.loading = true; state.error = null; })
      .addCase(fetchCart.fulfilled, (state, action)=>{ state.loading = false; state.items = action.payload; })
      .addCase(fetchCart.rejected, (state, action)=>{ state.loading = false; state.error = action.payload; })

      .addCase(addToCart.pending, (state)=>{ state.loading = true; state.error = null; })
      .addCase(addToCart.fulfilled, (state, action)=>{ state.loading = false; state.items = action.payload; })
      .addCase(addToCart.rejected, (state, action)=>{ state.loading = false; state.error = action.payload; })

      .addCase(updateCartQuantity.fulfilled, (state, action)=>{ state.items = action.payload; })
      .addCase(removeFromCart.fulfilled, (state, action)=>{ state.items = action.payload; })
  }
});

export default cartSlice.reducer;
