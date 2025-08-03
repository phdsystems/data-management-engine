import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import { datasetApi } from "../services/datasetApi"

// Async thunks
export const fetchDatasets = createAsyncThunk(
  "datasets/fetchDatasets",
  async (_, { rejectWithValue }) => {
    try {
      return await datasetApi.getAll()
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

export const createDataset = createAsyncThunk(
  "datasets/createDataset",
  async (datasetData, { rejectWithValue }) => {
    try {
      return await datasetApi.create(datasetData)
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

const initialState = {
  items: [],
  loading: false,
  error: null,
  filters: {
    search: "",
    type: "all",
    interval: "all",
  },
  pagination: {
    currentPage: 1,
    itemsPerPage: 10,
  },
  sorting: {
    field: "name",
    direction: "asc",
  },
}

export const datasetSlice = createSlice({
  name: "datasets",
  initialState,
  reducers: {
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload }
      state.pagination.currentPage = 1 // Reset page when filters change
    },
    setPagination: (state, action) => {
      state.pagination = { ...state.pagination, ...action.payload }
    },
    setSorting: (state, action) => {
      state.sorting = action.payload
    },
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch datasets
      .addCase(fetchDatasets.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchDatasets.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload
      })
      .addCase(fetchDatasets.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      // Create dataset
      .addCase(createDataset.fulfilled, (state, action) => {
        state.items.push(action.payload)
      })
  },
})

export const { setFilters, setPagination, setSorting, clearError } = datasetSlice.actions

