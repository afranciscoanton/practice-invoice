import { describe, expect, it } from 'vitest'
import { formatDate, formatMonthDay, formatOrdinalDate } from './dates'
import { formatMoney, formatWholeDollars } from './money'

describe('formatMoney', () => {
  it('formats positive amounts', () => {
    expect(formatMoney(4999)).toBe('$49.99')
    expect(formatMoney(865)).toBe('$8.65')
  })

  it('formats negative amounts with an en dash', () => {
    expect(formatMoney(-1200)).toBe('–$12.00')
  })

  it('formats zero and thousands', () => {
    expect(formatMoney(0)).toBe('$0.00')
    expect(formatMoney(123456)).toBe('$1,234.56')
  })
})

describe('formatWholeDollars', () => {
  it('drops cents for benefit amounts', () => {
    expect(formatWholeDollars(20000)).toBe('$200')
  })
})

describe('dates', () => {
  it('formats dates as shown in the design', () => {
    expect(formatDate('2021-05-20')).toBe('May 20, 2021')
    expect(formatOrdinalDate('2021-05-17')).toBe('May 17th, 2021')
    expect(formatOrdinalDate('2021-05-01')).toBe('May 1st, 2021')
    expect(formatOrdinalDate('2021-05-31')).toBe('May 31st, 2021')
    expect(formatOrdinalDate('2021-05-12')).toBe('May 12th, 2021')
    expect(formatMonthDay('2021-05-17')).toBe('May 17')
  })
})
