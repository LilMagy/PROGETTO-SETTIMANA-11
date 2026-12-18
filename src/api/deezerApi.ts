import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { apiHeaders, BASE_URL } from './deezer'
import type { Song } from '../types'

interface SearchResponse {
  data?: Song[]
}

export const deezerApi = createApi({
  reducerPath: 'deezerApi',
  baseQuery: fetchBaseQuery({
    baseUrl: BASE_URL,
    prepareHeaders: (headers) => {
      Object.entries(apiHeaders()).forEach(([k, v]) => headers.set(k, v))
      return headers
    },
  }),
  endpoints: (build) => ({
    // brani di un artista, cercato per nome: /artista/:nome
    getArtistSongs: build.query<Song[], string>({
      query: (name) => `search?q=${encodeURIComponent(`artist:"${name}"`)}&limit=30`,
      transformResponse: (res: SearchResponse, _meta, name) =>
        (res.data ?? []).filter((s) => s.artist.name.toLowerCase() === name.toLowerCase()),
    }),
  }),
})

export const { useGetArtistSongsQuery } = deezerApi
