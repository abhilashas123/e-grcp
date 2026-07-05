import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getAudits } from "../../services/auditService";

export const fetchAudits = createAsyncThunk(
  "audit/fetchAudits",
  async (_, thunkAPI) => {
    try {
      return await getAudits();
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

const initialState = {
  audits: [],
  loading: false,
  error: null,
};

const auditSlice = createSlice({
  name: "audit",

  initialState,

  reducers: {
    setAudits(state, action) {
      state.audits = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder

      .addCase(fetchAudits.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchAudits.fulfilled, (state, action) => {
        state.loading = false;
        state.audits = action.payload.todos || action.payload;
      })

      .addCase(fetchAudits.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setAudits } = auditSlice.actions;

export default auditSlice.reducer;