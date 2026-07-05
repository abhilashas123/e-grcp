import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getRisks } from "../../services/riskService";

export const fetchRisks = createAsyncThunk(
  "risk/fetchRisks",
  async (_, thunkAPI) => {
    try {
      return await getRisks();
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

const initialState = {
  risks: [],
  loading: false,
  error: null,
};

const riskSlice = createSlice({
  name: "risk",

  initialState,

  reducers: {
    setRisks(state, action) {
      state.risks = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder

      .addCase(fetchRisks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchRisks.fulfilled, (state, action) => {
        state.loading = false;
        state.risks = action.payload.products || action.payload;
      })

      .addCase(fetchRisks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setRisks } = riskSlice.actions;

export default riskSlice.reducer;