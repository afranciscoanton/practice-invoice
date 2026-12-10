import { describe, expect, it } from 'vitest'
import { parseHash, toHash } from './selection'

describe('selection hash', () => {
  it('round-trips scenario and role', () => {
    expect(toHash({ scenario: 'credit', role: 'viewer' })).toBe('#credit--viewer')
    expect(parseHash('#credit--viewer')).toEqual({ scenario: 'credit', role: 'viewer' })
  })

  it('falls back to the defaults for a missing or unknown hash', () => {
    const defaults = { scenario: 'full-coverage', role: 'hr-benefits-admin' }
    expect(parseHash('')).toEqual(defaults)
    expect(parseHash('#nope--admin')).toEqual(defaults)
  })

  it('accepts a scenario without a role', () => {
    expect(parseHash('#zero-total')).toEqual({ scenario: 'zero-total', role: 'hr-benefits-admin' })
  })
})
