import type { RaceType } from '@/types/race'

export const RACE_TYPE_LABELS: Record<RaceType, string> = {
  G: 'Gallop',
  J: 'Jumping',
  T: 'Trot',
  D: 'Dogs',
}

// The widget design shows the top 3 runners; in case updated data contains more.
export const MAX_RUNNERS_SHOWN = 3

export const BET_BASE_URL = 'http://www.racebets.com/bet'

export const betUrl = (raceId: number) => `${BET_BASE_URL}/${raceId}`