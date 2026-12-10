import { useState } from 'react'
import { DevSwitcher } from './components/DevSwitcher'
import { ROLE_LABELS, type Role } from './domain/types'
import { isScenarioId, SCENARIOS, type ScenarioId } from './mocks/invoices'
import { InvoiceDetailsPage } from './pages/InvoiceDetailsPage'

function isRole(value: string | null): value is Role {
  return value !== null && value in ROLE_LABELS
}

/** Reads ?scenario=…&role=… so a review link can open a given state. */
function readParams(): { scenario: ScenarioId; role: Role } {
  const params = new URLSearchParams(window.location.search)
  const scenario = params.get('scenario')
  const role = params.get('role')
  return {
    scenario: isScenarioId(scenario) ? scenario : 'full-coverage',
    role: isRole(role) ? role : 'hr-benefits-admin',
  }
}

function writeParams(scenario: ScenarioId, role: Role) {
  const params = new URLSearchParams({ scenario, role })
  window.history.replaceState(null, '', `?${params}`)
}

interface AppProps {
  /** Shows the scenario/role switcher. Defaults to on in development builds only. */
  showSwitcher?: boolean
}

export default function App({ showSwitcher = import.meta.env.DEV }: AppProps) {
  const [{ scenario, role }, setSelection] = useState(readParams)

  function select(next: { scenario: ScenarioId; role: Role }) {
    setSelection(next)
    writeParams(next.scenario, next.role)
  }

  return (
    <>
      {/* Keyed by scenario so filters and expanded rows reset on switch. */}
      <InvoiceDetailsPage key={scenario} invoice={SCENARIOS[scenario].invoice} role={role} />
      {showSwitcher && (
        <DevSwitcher
          scenario={scenario}
          role={role}
          onScenarioChange={(next) => select({ scenario: next, role })}
          onRoleChange={(next) => select({ scenario, role: next })}
        />
      )}
    </>
  )
}
