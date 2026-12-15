import { expect, it } from 'vitest'
import { formatRelativeTime } from './formatRelativeTime'

it.each([
  [359, '11 months ago'],
  [360, '12 months ago'],
  [364, '12 months ago'],
  [365, '1 year ago'],
  [730, '2 years ago'],
] as const)('formats a story from %i days ago', (days, expected) => {
  const date = new Date(Date.now() - days * 86400000)
  expect(formatRelativeTime(date.toISOString())).toBe(expected)
})
