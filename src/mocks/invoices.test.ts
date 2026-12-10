import { describe, expect, it } from 'vitest'
import { calculateTotal } from '../domain/invoice'
import { SCENARIOS } from './invoices'

describe('mock scenarios', () => {
  it.each([
    ['full-coverage', 4999],
    ['partial-coverage', 4999],
    ['credit', -1200],
    ['zero-total', 0],
  ] as const)('%s totals %i cents', (id, expected) => {
    expect(calculateTotal(SCENARIOS[id].invoice)).toBe(expected)
  })
})
