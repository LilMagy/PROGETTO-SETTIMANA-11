import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { AppThunk, RootState } from './index'
import type { Song } from '../types'

export interface PlayerState {
  queue: Song[] // la lista da cui è partito il brano
  index: number // -1 = niente in riproduzione
  isPlaying: boolean
  repeat: boolean
  volume: number // 0..1
}

const initialState: PlayerState = { queue: [], index: -1, isPlaying: false, repeat: false, volume: 0.8 }

const playerSlice = createSlice({
  name: 'player',
  initialState,
  reducers: {
    // la stessa action è ascoltata anche da recentSlice (extraReducers)
    playQueue(state, action: PayloadAction<{ queue: Song[]; index: number }>) {
      state.queue = action.payload.queue
      state.index = action.payload.index
      state.isPlaying = true
    },
    setPlaying(state, action: PayloadAction<boolean>) {
      state.isPlaying = action.payload
    },
    toggleRepeat(state) {
      state.repeat = !state.repeat
    },
    setVolume(state, action: PayloadAction<number>) {
      state.volume = action.payload
    },
  },
})

export const { playQueue, setPlaying, toggleRepeat, setVolume } = playerSlice.actions
export default playerSlice.reducer

export const selectCurrentSong = (state: RootState): Song | undefined =>
  state.player.queue[state.player.index]

// Successivo/Precedente sono thunk: ripassano da playQueue, così anche questi brani finiscono nei "recenti"
export const playNext = (): AppThunk => (dispatch, getState) => {
  const { queue, index } = getState().player
  if (index < queue.length - 1) dispatch(playQueue({ queue, index: index + 1 }))
  else dispatch(setPlaying(false)) // fine della coda
}

export const playPrev = (): AppThunk => (dispatch, getState) => {
  const { queue, index } = getState().player
  if (index > 0) dispatch(playQueue({ queue, index: index - 1 }))
}
