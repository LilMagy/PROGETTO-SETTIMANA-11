import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import SongList from '../components/SongList'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { searchSongs } from '../store/searchSlice'

type Sort = 'relevance' | 'title' | 'duration'

export default function SearchResults() {
  const [params] = useSearchParams()
  const q = params.get('q')?.trim() ?? ''
  const dispatch = useAppDispatch()
  const { query, status, results, error } = useAppSelector((s) => s.search)
  const [sort, setSort] = useState<Sort>('relevance')

  useEffect(() => {
    if (!q) return
    const request = dispatch(searchSongs(q))
    return () => request.abort() // cleanup: annulla la ricerca precedente
  }, [q, dispatch])

  const sorted = useMemo(() => {
    if (sort === 'title') return results.toSorted((a, b) => a.title.localeCompare(b.title))
    if (sort === 'duration') return results.toSorted((a, b) => a.duration - b.duration)
    return results // ordine di rilevanza dato da Deezer
  }, [results, sort])

  if (!q) return <p className="msg">Scrivi il nome di un brano o di un artista nella ricerca.</p>

  const current = query === q // evita di mostrare i risultati della ricerca precedente

  return (
    <>
      <h1>Risultati per {q}</h1>
      {current && status === 'failed' && <p className="msg msg--error">{error}</p>}
      {(!current || status === 'loading') && <p className="msg">Cerco…</p>}
      {current && status === 'succeeded' && results.length === 0 && (
        <p className="msg">Nessun brano trovato per «{q}». Prova con un altro titolo o artista.</p>
      )}
      {current && results.length > 0 && (
        <>
          <label className="sort">
            Ordina per
            <select value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
              <option value="relevance">Rilevanza</option>
              <option value="title">Titolo</option>
              <option value="duration">Durata</option>
            </select>
          </label>
          <SongList songs={sorted} />
        </>
      )}
    </>
  )
}
