import type { Song } from '../types'
import SongCard from './SongCard'

export default function SongList({ songs }: { songs: Song[] }) {
  return (
    <ul className="grid">
      {songs.map((song) => (
        <SongCard key={song.id} song={song} />
      ))}
    </ul>
  )
}
