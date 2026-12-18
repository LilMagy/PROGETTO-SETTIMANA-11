import type { Song } from '../types'

export const BASE_URL = 'https://striveschool-api.herokuapp.com/api/deezer/'

// La chiave RapidAPI di norma non serve: si aggiunge solo se il proxy risponde 401/403.
const rapidApiKey = import.meta.env.VITE_RAPIDAPI_KEY as string | undefined
export const apiHeaders = (): Record<string, string> =>
  rapidApiKey
    ? { 'X-RapidAPI-Host': 'deezerdevs-deezer.p.rapidapi.com', 'X-RapidAPI-Key': rapidApiKey }
    : {}

interface SearchResponse {
  data?: Song[]
}

export const searchUrl = (q: string, limit: number) =>
  `${BASE_URL}search?q=${encodeURIComponent(q)}&limit=${limit}`

export async function fetchSongs(q: string, limit: number, signal?: AbortSignal): Promise<Song[]> {
  const res = await fetch(searchUrl(q, limit), { signal, headers: apiHeaders() })
  if (!res.ok) throw new Error(`Errore ${res.status}: la ricerca non è andata a buon fine`)
  const json = (await res.json()) as SearchResponse
  return json.data ?? []
}
