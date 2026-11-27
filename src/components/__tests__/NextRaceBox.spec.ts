import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { enableAutoUnmount, flushPromises, mount } from '@vue/test-utils'
import { createPinia, setActivePinia, type Pinia } from 'pinia'
import { nextTick } from 'vue'
import NextRaceBox from '../NextRaceBox.vue'
import { useRacesStore } from '@/stores/races'
import { makeRace, sampleResponse } from '@/__tests__/fixtures'

// Unmount after each test so the countdown timer is cleaned up
enableAutoUnmount(afterEach)

describe('NextRaceBox', () => {
  let pinia: Pinia

  beforeEach(() => {
    pinia = createPinia()
    setActivePinia(pinia)
    // Fake fetch so the test doesn't depend on a server
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: () => Promise.resolve(sampleResponse) }))
  })

  afterEach(() => vi.unstubAllGlobals())

  async function mountWidget() {
    const wrapper = mount(NextRaceBox, { global: { plugins: [pinia] } })
    await flushPromises() // wait for the fetch in onMounted
    return wrapper
  }

  it('loads the JSON on init and shows the race with the highest purse', async () => {
    const wrapper = await mountWidget()

    expect(fetch).toHaveBeenCalledWith('/next_races.json')
    expect(wrapper.text()).toContain('Belmont')
    expect(wrapper.text()).toContain('20,000 EUR')
  })

  it('links the bet button to the race', async () => {
    const wrapper = await mountWidget()

    expect(wrapper.find('li a').attributes('href')).toBe('http://www.racebets.com/bet/1647142')
  })

  it('renders no silk image when the runner has none', async () => {
    const wrapper = await mountWidget()

    useRacesStore().activeTypes = ['T'] // Redcliffe: runner without silk
    await nextTick()

    expect(wrapper.text()).toContain('Redcliffe')
    expect(wrapper.findAll('li img')).toHaveLength(0)
  })

  it('updates when new JSON arrives', async () => {
    const wrapper = await mountWidget()

    useRacesStore().setRaces({
      status: 'success',
      data: { races: [makeRace({ event: { title: 'New Park', country: 'GB' } })] },
    })
    await nextTick()

    expect(wrapper.text()).toContain('New Park')
  })

  it('shows at most 3 runners', async () => {
    const wrapper = await mountWidget()
    const runners = Array.from({ length: 5 }, (_, i) => ({ id_runner: i, name: `Runner ${i}`, odds: 2, silk: '' }))

    useRacesStore().setRaces({ status: 'success', data: { races: [makeRace({ runners })] } })
    await nextTick()

    expect(wrapper.findAll('li')).toHaveLength(3)
  })

  it('shows an empty state when no race matches the filters', async () => {
    const wrapper = await mountWidget()

    useRacesStore().activeTypes = ['D']
    await nextTick()

    expect(wrapper.text()).toContain('No races match')
  })

  it('shows an error when the JSON fails to load', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 500 }))
    const wrapper = await mountWidget()

    expect(wrapper.text()).toContain('Could not load the next races.')
  })
})