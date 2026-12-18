import { render, screen } from '@testing-library/react'
import { Provider } from 'react-redux'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, describe, expect, it, vi } from 'vitest'
import Navbar from '../components/Navbar'
import { setupStore } from '../store'
import { clearLiked, selectLikedCount, selectLikedDuration, toggleLike } from '../store/likedSlice'
import { playQueue } from '../store/playerSlice'
import { searchSongs } from '../store/searchSlice'
import { loadState, saveState } from '../store/storage'
import type { Song } from '../types'

const song = (id: number, duration = 100): Song => ({
  id, title: `Brano ${id}`, duration, preview: `https://x/${id}.mp3`,
  artist: { id: 1, name: 'Artista' }, album: { id: 1, title: 'Album', cover_medium: 'https://x/c.jpg' },
})

afterEach(() => { vi.restoreAllMocks(); localStorage.clear() })

describe('preferiti', () => {
  it('un secondo clic toglie il brano, e durata e conteggio sono derivati', () => {
    const store = setupStore()
    store.dispatch(toggleLike(song(1, 100)))
    store.dispatch(toggleLike(song(2, 50)))
    expect(selectLikedCount(store.getState())).toBe(2)
    expect(selectLikedDuration(store.getState())).toBe(150)
    store.dispatch(toggleLike(song(1)))
    expect(selectLikedCount(store.getState())).toBe(1)
    store.dispatch(clearLiked())
    expect(selectLikedCount(store.getState())).toBe(0)
  })
})

describe('player e recenti', () => {
  it('playQueue aggiorna player e recent, senza duplicati', () => {
    const store = setupStore()
    const queue = [song(1), song(2), song(3)]
    store.dispatch(playQueue({ queue, index: 1 }))
    store.dispatch(playQueue({ queue, index: 0 }))
    store.dispatch(playQueue({ queue, index: 1 }))
    const { player, recent } = store.getState()
    expect(player).toMatchObject({ index: 1, isPlaying: true })
    expect(recent.items.map((s) => s.id)).toEqual([2, 1])
  })
})

describe('ricerca', () => {
  it('searchSongs salva i brani trovati', async () => {
    const spy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ data: [song(1), song(2)] })),
    )
    const store = setupStore()
    await store.dispatch(searchSongs('pink floyd'))
    expect(spy.mock.calls[0][0]).toContain('search?q=pink%20floyd')
    expect(store.getState().search).toMatchObject({ status: 'succeeded', query: 'pink floyd' })
    expect(store.getState().search.results).toHaveLength(2)
  })

  it('un errore del server porta lo stato a failed', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response('no', { status: 500 }))
    const store = setupStore()
    await store.dispatch(searchSongs('x'))
    expect(store.getState().search.status).toBe('failed')
  })
})

describe('persistenza', () => {
  it('saveState scrive liked e recent, loadState li rilegge', () => {
    const store = setupStore()
    store.dispatch(toggleLike(song(7)))
    store.dispatch(playQueue({ queue: [song(8)], index: 0 }))
    saveState(store.getState())
    const restored = setupStore(loadState())
    expect(restored.getState().liked.items[0].id).toBe(7)
    expect(restored.getState().recent.items[0].id).toBe(8)
  })

  it('un JSON rotto nel localStorage non fa crashare l’app', () => {
    localStorage.setItem('liked', '{rotto')
    expect(loadState()).toEqual({})
  })
})

describe('badge', () => {
  it('la sidebar mostra il numero dei preferiti', () => {
    const store = setupStore({ liked: { items: [song(1), song(2)] } })
    render(<Provider store={store}><MemoryRouter><Navbar /></MemoryRouter></Provider>)
    expect(screen.getByLabelText('2 preferiti')).toBeTruthy()
  })
})
