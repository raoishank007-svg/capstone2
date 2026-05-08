import { configureStore } from '@reduxjs/toolkit'
import authReducer     from './slices/authSlice'
import membersReducer  from './slices/membersSlice'
import uiReducer       from './slices/uiSlice'
import analyticsReducer from './slices/analyticsSlice'
import plansReducer    from './slices/plansSlice'

export const store = configureStore({
  reducer: {
    auth:      authReducer,
    members:   membersReducer,
    ui:        uiReducer,
    analytics: analyticsReducer,
    plans:     plansReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: false }),
})

export default store
