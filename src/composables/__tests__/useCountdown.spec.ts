import { describe, expect, it } from 'vitest'
import { formatCountdown } from '../useCountdown'

describe('formatCountdown', () => {
  it('shows "Started" once the post time has passed', () => {
    expect(formatCountdown(0)).toBe('Started')
    expect(formatCountdown(-30)).toBe('Started')
  })

  it('formats minutes and hours', () => {
    expect(formatCountdown(30)).toBe('1min') // rounds up
    expect(formatCountdown(6 * 60)).toBe('6min')
    expect(formatCountdown(90 * 60)).toBe('1h 30min')
  })
})