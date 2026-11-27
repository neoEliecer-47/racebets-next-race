import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { NextRacesResponse, Race, RaceType } from '@/types/race'
import { selectNextRace } from '@/utils/selectNextRace'

export const useRacesStore = defineStore('races', () => {
  // state
  const races = ref<Race[]>([])
  const activeTypes = ref<RaceType[]>(['G', 'J', 'T']) // Dogs off by default
  const loading = ref(true)
  const error = ref<string | null>(null)

  // derived: recalculates automatically when races OR filters change
  const nextRace = computed(() => selectNextRace(races.value, activeTypes.value))

  /** Replaces the races with fresh data. Used on first load and for live updates. */
  function setRaces(response: NextRacesResponse) {
    races.value = response.data.races
  }

  async function loadRaces(url = '/next_races.json') {
    loading.value = true
    error.value = null
    try {
      const res = await fetch(url)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      setRaces(await res.json())
    } catch {
      error.value = 'Could not load the next races.'
    } finally {
      loading.value = false
    }
  }

  return { races, activeTypes, loading, error, nextRace, setRaces, loadRaces }
})