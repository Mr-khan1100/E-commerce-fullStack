import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '../api';

export const fetchCategories = createAsyncThunk('categories/fetch', async (_, { rejectWithValue }) => {
  try{
    const data = await api.getCategories();
    return data;
  }catch(err){
    return rejectWithValue(err.message || 'Failed to fetch categories');
  }
});

const categoriesSlice = createSlice({
  name: 'categories',
  initialState: { items: [], loading: false, error: null, selected: null },
  reducers: {
    selectCategory(state, action){ state.selected = action.payload; }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state)=>{ state.loading = true; state.error = null; })
      .addCase(fetchCategories.fulfilled, (state, action)=>{ state.loading = false; state.items = action.payload; })
      .addCase(fetchCategories.rejected, (state, action)=>{ state.loading = false; state.error = action.payload; });
  }
});

export const { selectCategory } = categoriesSlice.actions;
export default categoriesSlice.reducer;
