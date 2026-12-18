export interface Artist {
  id: number
  name: string
}

export interface Album {
  id: number
  title: string
  cover_medium: string
}

export interface Song {
  id: number
  title: string
  duration: number // secondi
  preview: string // anteprima audio di 30 secondi
  artist: Artist
  album: Album
}

export type Status = 'idle' | 'loading' | 'succeeded' | 'failed'
