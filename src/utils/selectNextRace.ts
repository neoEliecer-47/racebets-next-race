import type { Currency, Race, RaceType } from '@/types/race'

// Predefined exchange rates to EUR (the brief allows a fixed GBP/EUR rate)
export const EUR_RATES: Record<Currency, number> = {
  EUR: 1,
  GBP: 1.15,
}

/** Converts an amount in the given currency to EUR. */
export function toEur(amount: number, currency: Currency): number {
  return amount * EUR_RATES[currency]
}

/**
 * Returns the race with the highest purse (in EUR) among the active race types,
 * or null if none match. On equal purses, the first race wins.
 */
export function selectNextRace(races: Race[], activeTypes: RaceType[]): Race | null {
  let best: Race | null = null
  let bestPurse = -Infinity

  for (const race of races) {
    if (!activeTypes.includes(race.race_type)) continue

    const purse = toEur(race.purse.amount, race.purse.currency)
    // Strict > keeps the first race when purses are equal
    if (purse > bestPurse) {
      best = race
      bestPurse = purse
    }
  }

  return best
}