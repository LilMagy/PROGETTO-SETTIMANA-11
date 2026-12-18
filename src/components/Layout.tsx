import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Player from './Player'

export default function Layout() {
  return (
    <div className="app">
      <Navbar />
      <main className="main">
        <Outlet />
      </main>
      <Player />
    </div>
  )
}
