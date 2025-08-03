import { combineReducers } from "@reduxjs/toolkit"
import { datasetSlice } from "@features/data-management/store"
import { authSlice } from "@features/user-management/store"
import { notificationSlice } from "@features/notifications/store"

export const rootReducer = combineReducers({
  datasets: datasetSlice.reducer,
  auth: authSlice.reducer,
  notifications: notificationSlice.reducer,
})

