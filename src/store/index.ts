import { combineReducers, configureStore } from '@reduxjs/toolkit'
import homeReducer from './homeSlice'
import likedReducer from './likedSlice'
import searchReducer from './searchSlice'

const rootReducer = combineReducers({
  search: searchReducer,
  home: homeReducer,
  liked: likedReducer,
})

export const setupStore = (preloadedState?: Partial<RootState>) =>
  configureStore({ reducer: rootReducer, preloadedState })

export type RootState = ReturnType<typeof rootReducer>
export type AppStore = ReturnType<typeof setupStore>
export type AppDispatch = AppStore['dispatch']
