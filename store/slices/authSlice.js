import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { authAPI } from '@api/mockApi'

// ─── Persist helpers ──────────────────────────────────────────────────────────
const loadAuth = () => {
  try {
    const raw = sessionStorage.getItem('gymos_auth')
    return raw ? JSON.parse(raw) : { user: null, token: null }
  } catch { return { user: null, token: null } }
}
const saveAuth = (user, token) => {
  try { sessionStorage.setItem('gymos_auth', JSON.stringify({ user, token })) } catch {}
}
const clearAuth = () => {
  try { sessionStorage.removeItem('gymos_auth') } catch {}
}

// ─── Thunks ───────────────────────────────────────────────────────────────────
export const loginThunk = createAsyncThunk(
  'auth/login',
  async (credentials, { rejectWithValue }) => {
    try {
      const res = await authAPI.login(credentials)
      return res.data
    } catch (err) {
      return rejectWithValue(err.message || 'Login failed')
    }
  }
)

export const logoutThunk = createAsyncThunk('auth/logout', async () => {
  await authAPI.logout()
})

// ─── Slice ────────────────────────────────────────────────────────────────────
const persisted = loadAuth()

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user:    persisted.user,
    token:   persisted.token,
    loading: false,
    error:   null,
  },
  reducers: {
    clearError: (state) => { state.error = null },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginThunk.pending, (state) => {
        state.loading = true
        state.error   = null
      })
      .addCase(loginThunk.fulfilled, (state, { payload }) => {
        state.loading = false
        state.user    = payload.user
        state.token   = payload.token
        saveAuth(payload.user, payload.token)
      })
      .addCase(loginThunk.rejected, (state, { payload }) => {
        state.loading = false
        state.error   = payload
      })
      .addCase(logoutThunk.fulfilled, (state) => {
        state.user  = null
        state.token = null
        clearAuth()
      })
  },
})

export const { clearError } = authSlice.actions

// ─── Selectors ────────────────────────────────────────────────────────────────
export const selectAuth    = (s) => s.auth
export const selectUser    = (s) => s.auth.user
export const selectIsAdmin = (s) => s.auth.user?.role === 'admin'
export const selectIsAuthenticated = (s) => !!s.auth.token

export default authSlice.reducer
