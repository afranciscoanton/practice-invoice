import type { Cents } from './types'

/** En dash, as specified for credits: "–$12.00". */
export const MINUS_SIGN = '–'

const usd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

/** Formats cents as "$12.23", or "–$12.00" for negative amounts. */
export function formatMoney(amount: Cents): string {
  const formatted = usd.format(Math.abs(amount) / 100)
  return amount < 0 ? `${MINUS_SIGN}${formatted}` : formatted
}

/** Formats whole-dollar benefit amounts as "$200" (as shown in coverage details). */
export function formatWholeDollars(amount: Cents): string {
  const dollars = Math.round(amount / 100)
  return `$${dollars.toLocaleString('en-US')}`
}

/** Converts a dollar amount written in mock data (e.g. 12.23) to cents. */
export function dollars(amount: number): Cents {
  return Math.round(amount * 100)
}
