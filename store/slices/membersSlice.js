import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { membersAPI } from '@api/mockApi'

// ─── Thunks ───────────────────────────────────────────────────────────────────
export const fetchMembers = createAsyncThunk(
  'members/fetchAll',
  async (_, { rejectWithValue }) => {
    try { return (await membersAPI.getAll()).data }
    catch (e) { return rejectWithValue(e.message) }
  }
)

export const fetchMemberById = createAsyncThunk(
  'members/fetchById',
  async (id, { rejectWithValue }) => {
    try { return (await membersAPI.getById(id)).data }
    catch (e) { return rejectWithValue(e.message) }
  }
)

export const createMember = createAsyncThunk(
  'members/create',
  async (data, { rejectWithValue }) => {
    try { return (await membersAPI.create(data)).data }
    catch (e) { return rejectWithValue(e.message) }
  }
)

export const updateMember = createAsyncThunk(
  'members/update',
  async ({ id, data }, { rejectWithValue }) => {
    try { return (await membersAPI.update(id, data)).data }
    catch (e) { return rejectWithValue(e.message) }
  }
)

export const deleteMember = createAsyncThunk(
  'members/delete',
  async (id, { rejectWithValue }) => {
    try { await membersAPI.delete(id); return id }
    catch (e) { return rejectWithValue(e.message) }
  }
)

export const extendMembership = createAsyncThunk(
  'members/extend',
  async ({ id, days = 30 }, { rejectWithValue }) => {
    try { return (await membersAPI.extendMembership(id, days)).data }
    catch (e) { return rejectWithValue(e.message) }
  }
)

export const checkInMember = createAsyncThunk(
  'members/checkIn',
  async (id, { rejectWithValue }) => {
    try { return (await membersAPI.checkIn(id)).data }
    catch (e) { return rejectWithValue(e.message) }
  }
)

// ─── Slice ────────────────────────────────────────────────────────────────────
const membersSlice = createSlice({
  name: 'members',
  initialState: {
    list:           [],
    selectedMember: null,
    loading:        false,
    actionLoading:  {},   // keyed by memberId for per-row loading states
    error:          null,
    searchQuery:    '',
    filterStatus:   'all',
    filterPlan:     'all',
  },
  reducers: {
    setSearchQuery:  (state, { payload }) => { state.searchQuery  = payload },
    setFilterStatus: (state, { payload }) => { state.filterStatus = payload },
    setFilterPlan:   (state, { payload }) => { state.filterPlan   = payload },
    clearSelected:   (state) => { state.selectedMember = null },
    clearError:      (state) => { state.error = null },
  },
  extraReducers: (builder) => {
    // ── fetchMembers ──
    builder
      .addCase(fetchMembers.pending,   (state) => { state.loading = true;  state.error = null })
      .addCase(fetchMembers.fulfilled, (state, { payload }) => { state.loading = false; state.list = payload })
      .addCase(fetchMembers.rejected,  (state, { payload }) => { state.loading = false; state.error = payload })

    // ── fetchMemberById ──
      .addCase(fetchMemberById.pending,   (state) => { state.loading = true })
      .addCase(fetchMemberById.fulfilled, (state, { payload }) => { state.loading = false; state.selectedMember = payload })
      .addCase(fetchMemberById.rejected,  (state, { payload }) => { state.loading = false; state.error = payload })

    // ── createMember ──
      .addCase(createMember.pending,   (state) => { state.loading = true })
      .addCase(createMember.fulfilled, (state, { payload }) => { state.loading = false; state.list.unshift(payload) })
      .addCase(createMember.rejected,  (state, { payload }) => { state.loading = false; state.error = payload })

    // ── updateMember ──
      .addCase(updateMember.pending,   (state) => { state.loading = true })
      .addCase(updateMember.fulfilled, (state, { payload }) => {
        state.loading = false
        const idx = state.list.findIndex(m => m.id === payload.id)
        if (idx !== -1) state.list[idx] = payload
        if (state.selectedMember?.id === payload.id) state.selectedMember = payload
      })
      .addCase(updateMember.rejected,  (state, { payload }) => { state.loading = false; state.error = payload })

    // ── deleteMember ──
      .addCase(deleteMember.pending,   (state) => { state.loading = true })
      .addCase(deleteMember.fulfilled, (state, { payload: id }) => {
        state.loading = false
        state.list = state.list.filter(m => m.id !== id)
      })
      .addCase(deleteMember.rejected,  (state, { payload }) => { state.loading = false; state.error = payload })

    // ── extendMembership ── (per-row loading key)
      .addCase(extendMembership.pending, (state, { meta }) => {
        state.actionLoading[meta.arg.id] = true
      })
      .addCase(extendMembership.fulfilled, (state, { payload }) => {
        delete state.actionLoading[payload.id]
        const idx = state.list.findIndex(m => m.id === payload.id)
        if (idx !== -1) state.list[idx] = payload
        if (state.selectedMember?.id === payload.id) state.selectedMember = payload
      })
      .addCase(extendMembership.rejected, (state, { payload, meta }) => {
        delete state.actionLoading[meta.arg.id]
        state.error = payload
      })

    // ── checkIn ──
      .addCase(checkInMember.fulfilled, (state, { payload }) => {
        const idx = state.list.findIndex(m => m.id === payload.id)
        if (idx !== -1) state.list[idx] = payload
      })
  },
})

export const { setSearchQuery, setFilterStatus, setFilterPlan, clearSelected, clearError } = membersSlice.actions

// ─── Selectors ────────────────────────────────────────────────────────────────
export const selectAllMembers    = (s) => s.members.list
export const selectMembersLoading= (s) => s.members.loading
export const selectMembersError  = (s) => s.members.error
export const selectSelectedMember= (s) => s.members.selectedMember
export const selectActionLoading = (id) => (s) => !!s.members.actionLoading[id]
export const selectSearchQuery   = (s) => s.members.searchQuery
export const selectFilterStatus  = (s) => s.members.filterStatus
export const selectFilterPlan    = (s) => s.members.filterPlan

export const selectFilteredMembers = (s) => {
  const { list, searchQuery, filterStatus, filterPlan } = s.members
  return list.filter(m => {
    const q = searchQuery.toLowerCase()
    const matchesSearch = !q ||
      m.name.toLowerCase().includes(q)  ||
      m.email.toLowerCase().includes(q) ||
      m.plan.toLowerCase().includes(q)
    const matchesStatus = filterStatus === 'all' || m.status === filterStatus
    const matchesPlan   = filterPlan   === 'all' || m.plan.toLowerCase() === filterPlan.toLowerCase()
    return matchesSearch && matchesStatus && matchesPlan
  })
}

export default membersSlice.reducer
