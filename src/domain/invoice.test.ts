import { describe, expect, it } from 'vitest'
import { dollars } from './money'
import { calculateTotal, getPaymentState } from './invoice'
import type { Adjustment, EmployeeLine } from './types'

function employee(id: string, ...amounts: number[]): EmployeeLine {
  return {
    id,
    name: id,
    billingGroupId: 'group',
    premiumLines: amounts.map((amount, index) => ({
      id: `${id}-${index}`,
      label: 'This month',
      period: { start: '2021-05-01', end: '2021-05-31' },
      amount: dollars(amount),
    })),
    coverage: {
      effective: { start: '2021-05-01', end: '2021-05-31' },
      benefits: { moderate: 0, severe: 0, catastrophic: 0, chronic: 0, mental: 0 },
      tier: 'Family',
    },
  }
}

function adjustment(id: string, amount: number): Adjustment {
  return { id, type: 'Adjustment', memo: id, amount: dollars(amount) }
}

describe('calculateTotal', () => {
  it('adds base premium and adjustments (the design invoice: $49.99)', () => {
    const total = calculateTotal({
      employees: [employee('jason', 12.23), employee('jonathan', 8.23), employee('jane', 12.23)],
      adjustments: [adjustment('prior-period', 8.65), adjustment('admin-fee', 8.65)],
    })
    expect(total).toBe(4999)
  })

  it('returns the base premium when there are no adjustments', () => {
    expect(calculateTotal({ employees: [employee('a', 10), employee('b', 5.5)], adjustments: [] })).toBe(
      1550,
    )
  })

  it('sums every premium line of an employee', () => {
    expect(calculateTotal({ employees: [employee('a', 10, 2.5)], adjustments: [] })).toBe(1250)
  })

  it('subtracts negative adjustments (credits)', () => {
    const total = calculateTotal({
      employees: [employee('a', 20)],
      adjustments: [adjustment('fee', 5), adjustment('credit', -7.25)],
    })
    expect(total).toBe(1775)
  })

  it('can go to exactly $0', () => {
    const total = calculateTotal({
      employees: [employee('a', 12.23)],
      adjustments: [adjustment('credit', -12.23)],
    })
    expect(total).toBe(0)
  })

  it('can go negative when credits exceed the premium', () => {
    const total = calculateTotal({
      employees: [employee('a', 8.23)],
      adjustments: [adjustment('credit', -20.23)],
    })
    expect(total).toBe(-1200)
  })

  it('returns $0 for an empty invoice', () => {
    expect(calculateTotal({ employees: [], adjustments: [] })).toBe(0)
  })

  it('has no floating-point drift', () => {
    // 0.1 + 0.2 !== 0.3 in floating point; cents keep it exact.
    const total = calculateTotal({
      employees: [employee('a', 0.1), employee('b', 0.2)],
      adjustments: [],
    })
    expect(total).toBe(30)
  })
})

describe('getPaymentState', () => {
  it('lets an HR/Benefits Admin pay a positive total', () => {
    expect(getPaymentState(4999, 'hr-benefits-admin')).toEqual({ kind: 'payable', amount: 4999 })
  })

  it('makes a positive total read-only for a Viewer', () => {
    expect(getPaymentState(4999, 'viewer')).toEqual({ kind: 'read-only', amount: 4999 })
  })

  it('blocks payment at exactly $0, for every role', () => {
    expect(getPaymentState(0, 'hr-benefits-admin')).toEqual({ kind: 'credit', credit: 0 })
    expect(getPaymentState(0, 'viewer')).toEqual({ kind: 'credit', credit: 0 })
  })

  it('shows a negative total as a positive credit, for every role', () => {
    expect(getPaymentState(-1200, 'hr-benefits-admin')).toEqual({ kind: 'credit', credit: 1200 })
    expect(getPaymentState(-1200, 'viewer')).toEqual({ kind: 'credit', credit: 1200 })
  })

  it('treats a 1-cent total as payable', () => {
    expect(getPaymentState(1, 'hr-benefits-admin')).toEqual({ kind: 'payable', amount: 1 })
  })
})
