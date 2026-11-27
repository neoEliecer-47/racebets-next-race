import { describe, expect, it } from 'vitest'
import { selectNextRace, toEur } from '../selectNextRace'
import { makeRace, sampleResponse } from '@/__tests__/fixtures'

const races = sampleResponse.data.races

describe('toEur', () => {
  it('converts GBP and keeps EUR unchanged', () => {
    expect(toEur(100, 'GBP')).toBeCloseTo(115)
    expect(toEur(100, 'EUR')).toBe(100)
  })
})

describe('selectNextRace', () => {
  it('picks the highest purse among the active types', () => {
    expect(selectNextRace(races, ['G', 'J', 'T'])?.event.title).toBe('Belmont')
  })

  it('ignores inactive types', () => {
    expect(selectNextRace(races, ['J', 'T'])?.event.title).toBe('Worcester')
  })

  it('converts GBP to EUR before comparing', () => {
    const mixed = [
      makeRace({ id_race: 1, purse: { amount: 4000, currency: 'EUR' } }),
      makeRace({ id_race: 2, purse: { amount: 3800, currency: 'GBP' } }), // ≈ 4370 EUR
    ]
    expect(selectNextRace(mixed, ['G'])?.id_race).toBe(2)
  })

  it('keeps the first race when purses are equal', () => {
    const tied = [makeRace({ id_race: 1 }), makeRace({ id_race: 2 })]
    expect(selectNextRace(tied, ['G'])?.id_race).toBe(1)
  })

  it('returns null when no race matches', () => {
    expect(selectNextRace(races, ['D'])).toBeNull()
  })
})
