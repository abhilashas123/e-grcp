import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getReports } from "../../services/reportService";

export const fetchReports = createAsyncThunk(
  "reports/fetchReports",
  async (_, thunkAPI) => {
    try {
      return await getReports();
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

const initialState = {
  reports: [],
  loading: false,
  error: null,
};

const reportSlice = createSlice({
  name: "reports",

  initialState,

  reducers: {
    setReports(state, action) {
      state.reports = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder

      .addCase(fetchReports.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchReports.fulfilled, (state, action) => {
        state.loading = false;
        state.reports = action.payload.posts || action.payload;
      })

      .addCase(fetchReports.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setReports } = reportSlice.actions;

export default reportSlice.reducer;