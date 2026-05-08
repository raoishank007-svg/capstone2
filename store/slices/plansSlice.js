import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { plansAPI } from '@api/mockApi'

export const fetchPlans = createAsyncThunk(
  'plans/fetchAll',
  async (_, { rejectWithValue }) => {
    try { return (await plansAPI.getAll()).data }
    catch (e) { return rejectWithValue(e.message) }
  }
)

const plansSlice = createSlice({
  name: 'plans',
  initialState: {
    list:    [],
    loading: false,
    error:   null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPlans.pending,   (state) => { state.loading = true })
      .addCase(fetchPlans.fulfilled, (state, { payload }) => { state.loading = false; state.list = payload })
      .addCase(fetchPlans.rejected,  (state, { payload }) => { state.loading = false; state.error = payload })
  },
})

export const selectPlans        = (s) => s.plans.list
export const selectPlansLoading = (s) => s.plans.loading

export default plansSlice.reducer
