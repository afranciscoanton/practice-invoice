import { ROLE_LABELS, type Role } from './domain/types'
import { isScenarioId, type ScenarioId } from './mocks/invoices'

export interface Selection {
  scenario: ScenarioId
  role: Role
}

const DEFAULT_SELECTION: Selection = { scenario: 'full-coverage', role: 'hr-benefits-admin' }

function isRole(value: string | undefined): value is Role {
  return value !== undefined && value in ROLE_LABELS
}

/**
 * The selection lives in the URL hash as "#<scenario>--<role>", for example
 * "#credit--viewer", so a review link can open a given state. A plain hash
 * is used (not a query string) because the published artifact only passes
 * the hash through.
 */
export function parseHash(hash: string): Selection {
  const [scenario, role] = hash.replace(/^#/, '').split('--')
  return {
    scenario: isScenarioId(scenario) ? scenario : DEFAULT_SELECTION.scenario,
    role: isRole(role) ? role : DEFAULT_SELECTION.role,
  }
}

export function toHash({ scenario, role }: Selection): string {
  return `#${scenario}--${role}`
}
