import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getVendors } from "../../services/vendorService";

// Async Thunk
export const fetchVendors = createAsyncThunk(
  "vendors/fetchVendors",
  async (_, thunkAPI) => {
    try {
      return await getVendors();
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

const initialState = {
  vendors: [],
  loading: false,
  error: null,
};

const vendorSlice = createSlice({
  name: "vendors",
  initialState,

  reducers: {
    setVendors(state, action) {
      state.vendors = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder

      .addCase(fetchVendors.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchVendors.fulfilled, (state, action) => {
        state.loading = false;
        state.vendors = action.payload.users || action.payload;
      })

      .addCase(fetchVendors.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setVendors } = vendorSlice.actions;

export default vendorSlice.reducer;