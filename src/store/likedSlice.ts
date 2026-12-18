import { createSelector, createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from './index'
import type { Song } from '../types'

export interface LikedState {
  items: Song[] // il brano intero, non solo l'id
}

const initialState: LikedState = { items: [] }

const likedSlice = createSlice({
  name: 'liked',
  initialState,
  reducers: {
    toggleLike(state, action: PayloadAction<Song>) {
      const i = state.items.findIndex((s) => s.id === action.payload.id)
      if (i >= 0) state.items.splice(i, 1)
      else state.items.push(action.payload)
    },
    clearLiked(state) {
      state.items = []
    },
  },
})

export const { toggleLike, clearLiked } = likedSlice.actions
export default likedSlice.reducer

export const selectLiked = (state: RootState) => state.liked.items
export const selectLikedCount = (state: RootState) => state.liked.items.length
export const selectIsLiked = (id: number) => (state: RootState) =>
  state.liked.items.some((s) => s.id === id)
// valore derivato: non si salva nello store, si calcola
export const selectLikedDuration = createSelector(selectLiked, (items) =>
  items.reduce((sum, s) => sum + s.duration, 0),
)
