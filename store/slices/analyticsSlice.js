import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { analyticsAPI } from '@api/mockApi'

export const fetchAnalyticsSummary = createAsyncThunk(
  'analytics/fetchSummary',
  async (_, { rejectWithValue }) => {
    try { return (await analyticsAPI.getSummary()).data }
    catch (e) { return rejectWithValue(e.message) }
  }
)

export const fetchTrafficData = createAsyncThunk(
  'analytics/fetchTraffic',
  async (_, { rejectWithValue }) => {
    try { return (await analyticsAPI.getTraffic()).data }
    catch (e) { return rejectWithValue(e.message) }
  }
)

export const fetchMemberUsage = createAsyncThunk(
  'analytics/fetchUsage',
  async (_, { rejectWithValue }) => {
    try { return (await analyticsAPI.getMemberUsage()).data }
    catch (e) { return rejectWithValue(e.message) }
  }
)

const analyticsSlice = createSlice({
  name: 'analytics',
  initialState: {
    summary:     null,
    traffic:     [],
    memberUsage: [],
    loading:     false,
    error:       null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAnalyticsSummary.pending,   (state) => { state.loading = true })
      .addCase(fetchAnalyticsSummary.fulfilled, (state, { payload }) => { state.loading = false; state.summary = payload })
      .addCase(fetchAnalyticsSummary.rejected,  (state, { payload }) => { state.loading = false; state.error = payload })

      .addCase(fetchTrafficData.fulfilled, (state, { payload }) => { state.traffic = payload })
      .addCase(fetchMemberUsage.fulfilled, (state, { payload }) => { state.memberUsage = payload })
  },
})

export const selectSummary     = (s) => s.analytics.summary
export const selectTraffic     = (s) => s.analytics.traffic
export const selectMemberUsage = (s) => s.analytics.memberUsage
export const selectAnalyticsLoading = (s) => s.analytics.loading

export default analyticsSlice.reducer
