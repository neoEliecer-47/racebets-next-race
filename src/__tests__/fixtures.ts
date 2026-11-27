import type { NextRacesResponse, Race } from '@/types/race'

/** Builds a race with sensible defaults; override only what a test cares about. */
export function makeRace(overrides: Partial<Race> = {}): Race {
  return {
    id_race: 1,
    event: { title: 'Test Park', country: 'GB' },
    race_type: 'G',
    post_time: 0,
    num_runners: 3,
    distance: 1000,
    purse: { amount: 1000, currency: 'EUR' },
    runners: [],
    ...overrides,
  }
}

export const sampleResponse: NextRacesResponse = {
  status: 'success',
  data: {
    races: [
      makeRace({
        id_race: 1647215,
        event: { title: 'Redcliffe', country: 'IE' },
        race_type: 'T',
        purse: { amount: 250, currency: 'GBP' },
        runners: [{ id_runner: 1, name: 'Triumphant Knight', odds: 4.7, silk: '' }],
      }),
      makeRace({
        id_race: 1647142,
        event: { title: 'Belmont', country: 'GB' },
        race_type: 'G',
        purse: { amount: 20000, currency: 'EUR' },
        runners: [{ id_runner: 2, name: 'Alvares', odds: 5, silk: '1.png' }],
      }),
      makeRace({
        id_race: 1647320,
        event: { title: 'Worcester', country: 'GB' },
        race_type: 'J',
        purse: { amount: 3800, currency: 'GBP' },
        runners: [{ id_runner: 3, name: 'The Purchaser', odds: 2, silk: '4.png' }],
      }),
    ],
  },
}