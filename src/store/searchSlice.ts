import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { fetchSongs } from '../api/deezer'
import type { Song, Status } from '../types'

export const searchSongs = createAsyncThunk<Song[], string, { rejectValue: string }>(
  'search/searchSongs',
  async (q, { signal, rejectWithValue }) => {
    try {
      return await fetchSongs(q, 30, signal)
    } catch (e) {
      return rejectWithValue(e instanceof Error ? e.message : 'Errore di rete')
    }
  },
)

interface SearchState {
  query: string
  status: Status
  results: Song[]
  error: string | null
}

const initialState: SearchState = { query: '', status: 'idle', results: [], error: null }

const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(searchSongs.pending, (state, action) => {
        state.query = action.meta.arg
        state.status = 'loading'
        state.results = []
        state.error = null
      })
      .addCase(searchSongs.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.results = action.payload
      })
      .addCase(searchSongs.rejected, (state, action) => {
        if (action.meta.aborted) return // ricerca annullata: ne è già partita un'altra
        state.status = 'failed'
        state.error = action.payload ?? action.error.message ?? 'Errore'
      })
  },
})

export default searchSlice.reducer
