import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '../api';

export const fetchProducts = createAsyncThunk('products/fetch', async (category, { rejectWithValue }) => {
  try{
    const data = await api.getProducts(category);
    return data;
  }catch(err){
    return rejectWithValue(err.message || 'Failed to fetch products');
  }
});

const productsSlice = createSlice({
  name: 'products',
  initialState: { items: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state)=>{ state.loading = true; state.error = null; })
      .addCase(fetchProducts.fulfilled, (state, action)=>{ state.loading = false; state.items = action.payload; })
      .addCase(fetchProducts.rejected, (state, action)=>{ state.loading = false; state.error = action.payload; });
  }
});

export default productsSlice.reducer;
