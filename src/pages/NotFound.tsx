import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <>
      <h1>404</h1>
      <p className="msg">Questa pagina non esiste. <Link to="/">Torna alla Home</Link></p>
    </>
  )
}
