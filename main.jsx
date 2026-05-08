import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import store from '@store/index'
import AppRouter from '@/router/index'
import ErrorBoundary from '@components/common/ErrorBoundary'
import '@/styles/index.css'

// Apply persisted theme immediately to avoid FOUC
const savedTheme = (() => {
  try { return localStorage.getItem('gymos_theme') || 'light' } catch { return 'light' }
})()
document.documentElement.classList.toggle('dark', savedTheme === 'dark')

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <ErrorBoundary>
        <AppRouter />
      </ErrorBoundary>
    </Provider>
  </StrictMode>
)
