import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getProcurements } from "../../services/procurementService";

export const fetchProcurements = createAsyncThunk(
  "procurement/fetchProcurements",
  async (_, thunkAPI) => {
    try {
      return await getProcurements();
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

const initialState = {
  requests: [],
  loading: false,
  error: null,
};

const procurementSlice = createSlice({
  name: "procurement",
  initialState,

  reducers: {
    setRequests(state, action) {
      state.requests = action.payload;
    },

    addRequest(state, action) {
      state.requests.push(action.payload);
    },

    updateRequest(state, action) {
      const index = state.requests.findIndex(
        (item) => item.id === action.payload.id
      );

      if (index !== -1) {
        state.requests[index] = action.payload;
      }
    },

    deleteRequest(state, action) {
      state.requests = state.requests.filter(
        (item) => item.id !== action.payload
      );
    },
  },

  extraReducers: (builder) => {
    builder

      .addCase(fetchProcurements.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchProcurements.fulfilled, (state, action) => {
        state.loading = false;
        state.requests = action.payload.posts || action.payload;
      })

      .addCase(fetchProcurements.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const {
  setRequests,
  addRequest,
  updateRequest,
  deleteRequest,
} = procurementSlice.actions;

export default procurementSlice.reducer;