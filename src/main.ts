import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import { useRacesStore } from './stores/races'
import type { NextRacesResponse } from './types/race'
import './assets/main.css'

const pinia = createPinia()
const app = createApp(App)
app.use(pinia)
app.mount('#app')

// Public hook: the host page can push fresh data at any time
const store = useRacesStore(pinia)

/**
 * Public hook so the host page can push updated JSON at any time (per spec):
 * window.updateNextRaces(json)
 */
window.updateNextRaces = (response: NextRacesResponse) => store.setRaces(response)

declare global {
  interface Window {
    updateNextRaces: (response: NextRacesResponse) => void
  }
}
