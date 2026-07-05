import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchDashboard = createAsyncThunk(
  "dashboard/fetchDashboard",
  async () => {
    return {
      totalRequests: 125,
      pending: 18,
      approved: 94,
      rejected: 13,
      vendors: 48,
      risks: 12,
      complianceIssues: 6,
    };
  }
);

const dashboardSlice = createSlice({
  name: "dashboard",

  initialState: {
    totalRequests: 0,
    pending: 0,
    approved: 0,
    rejected: 0,
    vendors: 0,
    risks: 0,
    complianceIssues: 0,
    loading: false,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchDashboard.pending, (state) => {
        state.loading = true;
      })

      .addCase(fetchDashboard.fulfilled, (state, action) => {
        state.loading = false;

        Object.assign(state, action.payload);
      });
  },
});

export default dashboardSlice.reducer;