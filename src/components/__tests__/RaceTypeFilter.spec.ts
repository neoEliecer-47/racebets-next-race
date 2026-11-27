import { beforeEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia, type Pinia } from 'pinia'
import RaceTypeFilter from '../RaceTypeFilter.vue'
import { useRacesStore } from '@/stores/races'

describe('RaceTypeFilter', () => {
  let pinia: Pinia

  beforeEach(() => {
    pinia = createPinia()
    setActivePinia(pinia)
  })

  it('has Gallop, Jumping and Trot active by default, Dogs off', () => {
    const wrapper = mount(RaceTypeFilter, { global: { plugins: [pinia] } })
    const checked = wrapper
      .findAll('input')
      .map((input) => input.element as HTMLInputElement)
      .filter((input) => input.checked)
      .map((input) => input.value)

    expect(checked).toEqual(['G', 'J', 'T'])
  })

  it('updates the store when a filter is toggled', async () => {
    const wrapper = mount(RaceTypeFilter, { global: { plugins: [pinia] } })

    await wrapper.find('input[value="G"]').setValue(false)

    expect(useRacesStore().activeTypes).toEqual(['J', 'T'])
  })
})