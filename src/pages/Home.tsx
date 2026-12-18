import { useEffect } from 'react'
import SongList from '../components/SongList'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { CATEGORIES, fetchSection } from '../store/homeSlice'

export default function Home() {
  const dispatch = useAppDispatch()
  const home = useAppSelector((s) => s.home)

  useEffect(() => {
    CATEGORIES.forEach(({ key, query }) => {
      if (home[key].status === 'idle') dispatch(fetchSection({ key, query }))
    })
  }, [dispatch, home])

  return (
    <>
      <h1>Home</h1>
      {CATEGORIES.map(({ key, title }) => (
        <section key={key}>
          <h2>{title}</h2>
          {home[key].status === 'failed' && <p className="msg">Non riesco a caricare questa sezione.</p>}
          {home[key].status === 'loading' && <p className="msg">Carico…</p>}
          <SongList songs={home[key].songs} />
        </section>
      ))}
    </>
  )
}
