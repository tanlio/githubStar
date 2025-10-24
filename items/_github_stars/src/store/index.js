import { configureStore } from '@reduxjs/toolkit'
import userInfoReducer from './slice/userInfo'
import tableStatusReducer from './slice/tableStatus'
import loadingReducer from './slice/loading'

export const store = configureStore({
  reducer: {
    userInfo: userInfoReducer,
    tableStatus: tableStatusReducer,
    loading: loadingReducer
  },
})