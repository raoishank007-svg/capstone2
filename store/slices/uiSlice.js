import { createSlice } from '@reduxjs/toolkit'

// ─── Dark mode persistence ────────────────────────────────────────────────────
const getInitialTheme = () => {
  try {
    const saved = localStorage.getItem('gymos_theme')
    if (saved) return saved
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  } catch { return 'light' }
}

const applyTheme = (theme) => {
  try {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('gymos_theme', theme)
  } catch {}
}

// ─── Slice ────────────────────────────────────────────────────────────────────
const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    theme:          getInitialTheme(),
    sidebarOpen:    true,
    mobileSidebar:  false,
    toasts:         [],          // [{ id, type, message, duration }]
    modal:          null,        // { type, props }
  },
  reducers: {
    toggleTheme: (state) => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark'
      applyTheme(state.theme)
    },
    setTheme: (state, { payload }) => {
      state.theme = payload
      applyTheme(payload)
    },
    toggleSidebar:  (state) => { state.sidebarOpen   = !state.sidebarOpen },
    setMobileSidebar:(state, { payload }) => { state.mobileSidebar = payload },

    addToast: (state, { payload }) => {
      state.toasts.push({
        id:       Date.now(),
        type:     payload.type || 'info',
        message:  payload.message,
        duration: payload.duration || 3500,
      })
    },
    removeToast: (state, { payload: id }) => {
      state.toasts = state.toasts.filter(t => t.id !== id)
    },

    openModal:  (state, { payload }) => { state.modal = payload },
    closeModal: (state) =>              { state.modal = null    },
  },
})

export const {
  toggleTheme, setTheme,
  toggleSidebar, setMobileSidebar,
  addToast, removeToast,
  openModal, closeModal,
} = uiSlice.actions

// ─── Selectors ────────────────────────────────────────────────────────────────
export const selectTheme         = (s) => s.ui.theme
export const selectIsDark        = (s) => s.ui.theme === 'dark'
export const selectSidebarOpen   = (s) => s.ui.sidebarOpen
export const selectMobileSidebar = (s) => s.ui.mobileSidebar
export const selectToasts        = (s) => s.ui.toasts
export const selectModal         = (s) => s.ui.modal

export default uiSlice.reducer
