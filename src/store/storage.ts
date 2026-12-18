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
  const recent = readList('recent')
  return {
    ...(liked && { liked: { items: liked } }),
    ...(recent && { recent: { items: recent } }),
  }
}

// chiamato in store.subscribe: riscrive solo ciò che è cambiato
let last: { liked?: Song[]; recent?: Song[] } = {}
export function saveState(state: RootState) {
  try {
    if (state.liked.items !== last.liked) localStorage.setItem('liked', JSON.stringify(state.liked.items))
    if (state.recent.items !== last.recent) localStorage.setItem('recent', JSON.stringify(state.recent.items))
    last = { liked: state.liked.items, recent: state.recent.items }
  } catch {
    // quota piena o storage bloccato: l'app continua a funzionare, senza persistenza
  }
}
