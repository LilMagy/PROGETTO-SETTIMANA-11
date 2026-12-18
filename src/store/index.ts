import { combineReducers, configureStore, type ThunkAction, type UnknownAction } from '@reduxjs/toolkit'
import { deezerApi } from '../api/deezerApi'
import homeReducer from './homeSlice'
import likedReducer from './likedSlice'
import playerReducer from './playerSlice'
import recentReducer from './recentSlice'
import searchReducer from './searchSlice'

const rootReducer = combineReducers({
  search: searchReducer,
  home: homeReducer,
  liked: likedReducer,
  recent: recentReducer,
  player: playerReducer,
  [deezerApi.reducerPath]: deezerApi.reducer,
})

export const setupStore = (preloadedState?: Partial<RootState>) =>
  configureStore({
    reducer: rootReducer,
    preloadedState,
    middleware: (getDefault) => getDefault().concat(deezerApi.middleware),
  })

export type RootState = ReturnType<typeof rootReducer>
export type AppStore = ReturnType<typeof setupStore>
export type AppDispatch = AppStore['dispatch']
export type AppThunk = ThunkAction<void, RootState, unknown, UnknownAction>
