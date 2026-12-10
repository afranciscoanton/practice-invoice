import type { IsoDate } from './types'

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

function parts(date: IsoDate): { year: number; month: string; day: number } {
  const [year, month, day] = date.split('-').map(Number)
  return { year, month: MONTHS[month - 1], day }
}

function ordinal(day: number): string {
  const lastTwo = day % 100
  if (lastTwo >= 11 && lastTwo <= 13) return `${day}th`
  switch (day % 10) {
    case 1:
      return `${day}st`
    case 2:
      return `${day}nd`
    case 3:
      return `${day}rd`
    default:
      return `${day}th`
  }
}

/** "May 20, 2021" */
export function formatDate(date: IsoDate): string {
  const { year, month, day } = parts(date)
  return `${month} ${day}, ${year}`
}

/** "May 17th, 2021" (used in premium and coverage details) */
export function formatOrdinalDate(date: IsoDate): string {
  const { year, month, day } = parts(date)
  return `${month} ${ordinal(day)}, ${year}`
}

/** "May 17" */
export function formatMonthDay(date: IsoDate): string {
  const { month, day } = parts(date)
  return `${month} ${day}`
}
