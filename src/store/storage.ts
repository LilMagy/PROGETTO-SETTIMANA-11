import type { RootState } from './index'
import type { Song } from '../types'

const readList = (key: string): Song[] | undefined => {
  try {
    const raw = localStorage.getItem(key)
    const parsed: unknown = raw ? JSON.parse(raw) : undefined
    return Array.isArray(parsed) ? (parsed as Song[]) : undefined
  } catch {
    return undefined // JSON rotto o localStorage non disponibile
  }
}

// letto una volta all'avvio e passato allo store come preloadedState
export function loadState(): Partial<RootState> {
  const liked = readList('liked')
  return liked ? { liked: { items: liked } } : {}
}

// chiamato in store.subscribe: riscrive solo ciò che è cambiato
let lastLiked: Song[] | undefined
export function saveState(state: RootState) {
  try {
    if (state.liked.items !== lastLiked) {
      localStorage.setItem('liked', JSON.stringify(state.liked.items))
      lastLiked = state.liked.items
    }
  } catch {
    // quota piena o storage bloccato: l'app continua, senza persistenza
  }
}
