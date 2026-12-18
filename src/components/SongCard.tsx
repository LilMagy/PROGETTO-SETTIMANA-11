import { Link } from 'react-router-dom'
import { fmtTime } from '../format'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { selectIsLiked, toggleLike } from '../store/likedSlice'
import { selectCurrentSong } from '../store/playerSlice'
import type { Song } from '../types'

interface Props {
  song: Song
  onPlay: () => void
}

export default function SongCard({ song, onPlay }: Props) {
  const dispatch = useAppDispatch()
  const liked = useAppSelector(selectIsLiked(song.id))
  const isCurrent = useAppSelector(selectCurrentSong)?.id === song.id

  return (
    <li className={`card${isCurrent ? ' card--playing' : ''}`}>
      <button className="card__cover" onClick={onPlay} aria-label={`Riproduci ${song.title}`}>
        <img src={song.album.cover_medium} alt="" loading="lazy" />
      </button>
      <div className="card__body">
        <p className="card__title" title={song.title}>{song.title}</p>
        <Link className="card__artist" to={`/artista/${encodeURIComponent(song.artist.name)}`}>
          {song.artist.name}
        </Link>
        <p className="card__meta">{fmtTime(song.duration)}</p>
      </div>
      <button
        className={`heart${liked ? ' heart--on' : ''}`}
        onClick={() => dispatch(toggleLike(song))}
        aria-pressed={liked}
        aria-label={liked ? 'Togli dai preferiti' : 'Aggiungi ai preferiti'}
      >
        {liked ? '♥' : '♡'}
      </button>
    </li>
  )
}
