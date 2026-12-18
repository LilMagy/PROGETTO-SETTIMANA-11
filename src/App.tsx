import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Artist from './pages/Artist'
import Home from './pages/Home'
import Liked from './pages/Liked'
import NotFound from './pages/NotFound'
import SearchResults from './pages/SearchResults'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<SearchResults />} />
        <Route path="/preferiti" element={<Liked />} />
        <Route path="/artista/:nome" element={<Artist />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
