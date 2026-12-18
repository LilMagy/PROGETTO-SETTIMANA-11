import SongList from '../components/SongList'
import { fmtTotal } from '../format'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { clearLiked, selectLiked, selectLikedDuration } from '../store/likedSlice'
import { playQueue } from '../store/playerSlice'

export default function Liked() {
  const dispatch = useAppDispatch()
  const liked = useAppSelector(selectLiked)
  const total = useAppSelector(selectLikedDuration)

  return (
    <>
      <h1>Preferiti</h1>
      {liked.length === 0 ? (
        <p className="msg">Nessun preferito. Tocca il cuore su un brano per aggiungerlo qui.</p>
      ) : (
        <>
          <p className="msg">{liked.length} brani · {fmtTotal(total)}</p>
          <div className="actions">
            <button onClick={() => dispatch(playQueue({ queue: liked, index: 0 }))}>Riproduci tutti</button>
            <button className="ghost" onClick={() => dispatch(clearLiked())}>Svuota</button>
          </div>
          <SongList songs={liked} />
        </>
      )}
    </>
  )
}
