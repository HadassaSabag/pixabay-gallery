import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API = 'http://localhost:5000/api/images';

export const fetchImages = createAsyncThunk(
  'images/fetchImages',
  async ({ category, page, sort = 'id' }) => {
    const response = await axios.get(API, {
      params: { category, page, sort },
    });
    return response.data;
  }
);

const imagesSlice = createSlice({
  name: 'images',
  initialState: {
    data: [],        
    category: 'sport',
    page: 1,
    total: 0,
    perPage: 9,
    loading: false,
    error: null,
    sort: 'id',    
  },
  reducers: {
    setCategory: (state, action) => {
      state.category = action.payload;
      state.page = 1; 
    },
    nextPage: (state) => {
      state.page += 1;
    },
    prevPage: (state) => {
      if (state.page > 1) state.page -= 1;
    },
    setSort: (state, action) => {
      state.sort = action.payload; 
      state.page = 1;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchImages.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchImages.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload.images || [];
        state.total = action.payload.total || 0;
        state.perPage = action.payload.perPage || 9;
        state.page = action.payload.page || state.page;
      })
      .addCase(fetchImages.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Request failed';
      });
  },
});

export const { setCategory, nextPage, prevPage, setSort } = imagesSlice.actions;
export default imagesSlice.reducer;
