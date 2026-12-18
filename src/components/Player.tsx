import { useEffect, useRef, useState } from 'react'
import { fmtTime } from '../format'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import {
  playNext, playPrev, selectCurrentSong, setPlaying, setVolume, toggleRepeat,
} from '../store/playerSlice'

export default function Player() {
  const dispatch = useAppDispatch()
  const audioRef = useRef<HTMLAudioElement>(null)
  const song = useAppSelector(selectCurrentSong)
  const { queue, index, isPlaying, repeat, volume } = useAppSelector((s) => s.player)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(30)

  // nuovo brano (o stesso brano ripremuto): cambia sorgente e riparte
  useEffect(() => {
    const audio = audioRef.current
    if (!audio || !song) return
    audio.src = song.preview
    audio.play().catch(() => dispatch(setPlaying(false)))
  }, [queue, index, song, dispatch])

  // play/pausa dallo stato Redux verso l'elemento <audio>
  useEffect(() => {
    const audio = audioRef.current
    if (!audio || !song) return
    if (isPlaying) audio.play().catch(() => dispatch(setPlaying(false)))
    else audio.pause()
  }, [isPlaying, song, dispatch])

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume
  }, [volume])

  const handleEnded = () => {
    const audio = audioRef.current
    if (repeat && audio) {
      audio.currentTime = 0
      audio.play().catch(() => dispatch(setPlaying(false)))
    } else {
      dispatch(playNext()) // passa da solo al brano dopo
    }
  }

  return (
    <footer className="player">
      <audio
        ref={audioRef}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onEnded={handleEnded}
      />
      {song ? (
        <div className="player__now">
          <img src={song.album.cover_medium} alt="" />
          <div>
            <p className="player__title">{song.title}</p>
            <p className="player__artist">{song.artist.name} · {fmtTime(song.duration)}</p>
          </div>
        </div>
      ) : (
        <p className="player__empty">Scegli un brano per iniziare</p>
      )}

      <div className="player__controls">
        <button onClick={() => dispatch(playPrev())} disabled={!song || index === 0} aria-label="Precedente">⏮</button>
        <button
          className="player__play"
          onClick={() => dispatch(setPlaying(!isPlaying))}
          disabled={!song}
          aria-label={isPlaying ? 'Pausa' : 'Riproduci'}
        >
          {isPlaying ? '⏸' : '▶'}
        </button>
        <button onClick={() => dispatch(playNext())} disabled={!song || index >= queue.length - 1} aria-label="Successivo">⏭</button>
        <button className={repeat ? 'is-on' : ''} onClick={() => dispatch(toggleRepeat())} aria-pressed={repeat} aria-label="Ripeti">🔁</button>
      </div>

      <div className="player__bar">
        <span>{fmtTime(time)}</span>
        <input
          type="range"
          min={0}
          max={duration}
          step={0.1}
          value={Math.min(time, duration)}
          disabled={!song}
          aria-label="Avanzamento"
          onChange={(e) => {
            if (audioRef.current) audioRef.current.currentTime = Number(e.target.value)
          }}
        />
        <span>{fmtTime(duration)}</span>
      </div>

      <label className="player__volume">
        Volume
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={volume}
          onChange={(e) => dispatch(setVolume(Number(e.target.value)))}
        />
      </label>
    </footer>
  )
}
