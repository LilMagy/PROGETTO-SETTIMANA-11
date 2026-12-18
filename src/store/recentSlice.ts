import { createSlice } from '@reduxjs/toolkit'
import { playQueue } from './playerSlice'
import type { Song } from '../types'

export interface RecentState {
  items: Song[]
}

const initialState: RecentState = { items: [] }
const MAX_RECENT = 10

const recentSlice = createSlice({
  name: 'recent',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(playQueue, (state, { payload }) => {
      const song = payload.queue[payload.index]
      if (!song) return
      state.items = [song, ...state.items.filter((s) => s.id !== song.id)].slice(0, MAX_RECENT)
    })
  },
})

export default recentSlice.reducer
