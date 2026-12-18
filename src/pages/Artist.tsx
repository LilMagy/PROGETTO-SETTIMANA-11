import { useParams } from 'react-router-dom'
import SongList from '../components/SongList'
import { useGetArtistSongsQuery } from '../api/deezerApi'

export default function Artist() {
  const { nome = '' } = useParams() // la rotta è /artista/:nome
  const { data, isLoading, isError } = useGetArtistSongsQuery(nome, { skip: !nome })

  return (
    <>
      <h1>{nome}</h1>
      {isLoading && <p className="msg">Carico i brani…</p>}
      {isError && <p className="msg msg--error">Non riesco a caricare questo artista.</p>}
      {data && data.length === 0 && <p className="msg">Nessun brano trovato per questo artista.</p>}
      {data && data.length > 0 && <SongList songs={data} />}
    </>
  )
}
