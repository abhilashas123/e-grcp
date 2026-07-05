import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getCompliance } from "../../services/complianceService";

export const fetchCompliance = createAsyncThunk(
  "compliance/fetchCompliance",
  async (_, thunkAPI) => {
    try {
      return await getCompliance();
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

const initialState = {
  records: [],
  loading: false,
  error: null,
};

const complianceSlice = createSlice({
  name: "compliance",

  initialState,

  reducers: {
    setCompliance(state, action) {
      state.records = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder

      .addCase(fetchCompliance.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchCompliance.fulfilled, (state, action) => {
        state.loading = false;
        state.records = action.payload.comments || action.payload;
      })

      .addCase(fetchCompliance.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setCompliance } = complianceSlice.actions;

export default complianceSlice.reducer;