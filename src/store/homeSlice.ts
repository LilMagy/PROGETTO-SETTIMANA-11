import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { fetchSongs } from '../api/deezer'
import type { Song, Status } from '../types'

export const CATEGORIES = [
  { key: 'rock', title: 'Rock classico', query: 'classic rock' },
  { key: 'pop', title: 'Pop', query: 'pop hits' },
  { key: 'jazz', title: 'Jazz', query: 'jazz' },
]

export const fetchSection = createAsyncThunk<
  { key: string; songs: Song[] },
  { key: string; query: string },
  { rejectValue: string }
>('home/fetchSection', async ({ key, query }, { rejectWithValue }) => {
  try {
    return { key, songs: await fetchSongs(query, 12) }
  } catch (e) {
    return rejectWithValue(e instanceof Error ? e.message : 'Errore di rete')
  }
})

interface Section {
  status: Status
  songs: Song[]
}

const initialState: Record<string, Section> = Object.fromEntries(
  CATEGORIES.map((c) => [c.key, { status: 'idle', songs: [] } as Section]),
)

const homeSlice = createSlice({
  name: 'home',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchSection.pending, (state, { meta }) => {
        state[meta.arg.key].status = 'loading'
      })
      .addCase(fetchSection.fulfilled, (state, { payload }) => {
        state[payload.key] = { status: 'succeeded', songs: payload.songs }
      })
      .addCase(fetchSection.rejected, (state, { meta }) => {
        state[meta.arg.key].status = 'failed'
      })
  },
})

export default homeSlice.reducer
