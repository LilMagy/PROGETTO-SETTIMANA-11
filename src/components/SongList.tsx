import { useAppDispatch } from '../store/hooks'
import { playQueue } from '../store/playerSlice'
import type { Song } from '../types'
import SongCard from './SongCard'

export default function SongList({ songs }: { songs: Song[] }) {
  const dispatch = useAppDispatch()
  return (
    <ul className="grid">
      {songs.map((song, index) => (
        <SongCard key={song.id} song={song} onPlay={() => dispatch(playQueue({ queue: songs, index }))} />
      ))}
    </ul>
  )
}
