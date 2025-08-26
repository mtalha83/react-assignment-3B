import { configureStore, type Action, type ThunkAction } from '@reduxjs/toolkit'
import studentReducer from '../features/student/studentSlice'

export const store = configureStore({
  reducer: {
    students: studentReducer,
  },
})


export type AppStore = typeof store

export type AppDispatch = typeof store.dispatch

export type RootState = ReturnType<typeof store.getState>

export type AppThunk = ThunkAction<void, RootState, unknown, Action>
