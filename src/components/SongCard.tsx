import { fmtTime } from '../format'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { selectIsLiked, toggleLike } from '../store/likedSlice'
import type { Song } from '../types'

export default function SongCard({ song }: { song: Song }) {
  const dispatch = useAppDispatch()
  const liked = useAppSelector(selectIsLiked(song.id))

  return (
    <li className="card">
      <div className="card__cover">
        <img src={song.album.cover_medium} alt="" loading="lazy" />
      </div>
      <div className="card__body">
        <p className="card__title" title={song.title}>{song.title}</p>
        <p className="card__artist">{song.artist.name}</p>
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
