const units = [
  ['year', 365 * 24 * 60],
  ['month', 30 * 24 * 60],
  ['day', 24 * 60],
  ['hour', 60],
  ['minute', 1],
] as const

export function formatRelativeTime(dateString: string) {
  const minutes = (Date.now() - Date.parse(dateString)) / 60000
  if (!Number.isFinite(minutes)) return 'Unknown date'
  for (const [unit, length] of units) {
    if (minutes >= length) {
      const count = Math.floor(minutes / length)
      return `${count} ${unit}${count === 1 ? '' : 's'} ago`
    }
  }
  return 'Just now'
}
