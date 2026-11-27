import type { RaceType } from '@/types/race'

export const RACE_TYPE_LABELS: Record<RaceType, string> = {
  G: 'Gallop',
  J: 'Jumping',
  T: 'Trot',
  D: 'Dogs',
}

// The widget design shows the top 3 runners; cap it in case updated data contains more.
export const MAX_RUNNERS_SHOWN = 3