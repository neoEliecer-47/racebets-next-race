export type RaceType = 'T' | 'G' | 'D' | 'J'
export type Currency = 'EUR' | 'GBP'

export interface Runner {
  id_runner: number
  name: string
  odds: number
  silk: string // "" when there is no silk
}

export interface Race {
  id_race: number
  event: { title: string; country: string }
  race_type: RaceType
  post_time: number // Unix timestamp, in seconds
  num_runners: number
  distance: number // meters
  purse: { amount: number; currency: Currency }
  runners: Runner[]
}

export interface NextRacesResponse {
  status: string
  data: { races: Race[] }
}