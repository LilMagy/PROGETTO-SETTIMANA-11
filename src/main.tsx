import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { setupStore } from './store'
import { loadState, saveState } from './store/storage'
import './index.css'

const store = setupStore(loadState()) // i dati salvati tornano subito, come preloadedState
store.subscribe(() => saveState(store.getState()))

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Provider>
  </StrictMode>,
)
