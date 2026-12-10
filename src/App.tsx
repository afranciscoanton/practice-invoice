import { useEffect, useState } from 'react'
import { DevSwitcher } from './components/DevSwitcher'
import { SCENARIOS } from './mocks/invoices'
import { InvoiceDetailsPage } from './pages/InvoiceDetailsPage'
import { parseHash, type Selection, toHash } from './selection'

function writeHash(selection: Selection) {
  try {
    window.history.replaceState(null, '', toHash(selection))
  } catch {
    // Some sandboxed frames refuse history changes; the page works without it.
  }
}

interface AppProps {
  /** Shows the scenario/role switcher. On in development and in review builds. */
  showSwitcher?: boolean
}

const SWITCHER_DEFAULT = import.meta.env.DEV || import.meta.env.VITE_SHOW_SWITCHER === 'true'

export default function App({ showSwitcher = SWITCHER_DEFAULT }: AppProps) {
  const [selection, setSelection] = useState(() => parseHash(window.location.hash))
  const { scenario, role } = selection

  useEffect(() => {
    const onHashChange = () => setSelection(parseHash(window.location.hash))
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  function select(next: Selection) {
    setSelection(next)
    writeHash(next)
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
