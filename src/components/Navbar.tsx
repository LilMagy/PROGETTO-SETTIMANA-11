import { NavLink } from 'react-router-dom'
import { useAppSelector } from '../store/hooks'
import { selectLikedCount } from '../store/likedSlice'
import SearchForm from './SearchForm'

// Una sola navigazione: sidebar sopra i 936 px, barra in alto sotto (la differenza è nel CSS)
export default function Navbar() {
  const count = useAppSelector(selectLikedCount)
  const lastQuery = useAppSelector((s) => s.search.query)
  const resultsLink = lastQuery ? `/search?q=${encodeURIComponent(lastQuery)}` : '/search'

  return (
    <nav className="nav" aria-label="Principale">
      <NavLink to="/" className="nav__logo">Ritmo</NavLink>
      <div className="nav__links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/preferiti">
          Preferiti {count > 0 && <span className="badge" aria-label={`${count} preferiti`}>{count}</span>}
        </NavLink>
        <NavLink to={resultsLink} className="nav__results">Risultati di ricerca</NavLink>
      </div>
      <SearchForm />
    </nav>
  )
}
