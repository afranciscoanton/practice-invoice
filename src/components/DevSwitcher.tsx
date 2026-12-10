import { SCENARIOS, type ScenarioId } from '../mocks/invoices'
import { ROLE_LABELS, type Role } from '../domain/types'
import styles from './DevSwitcher.module.css'

interface DevSwitcherProps {
  scenario: ScenarioId
  role: Role
  onScenarioChange: (scenario: ScenarioId) => void
  onRoleChange: (role: Role) => void
}

/** Development-only panel to switch mock scenario and role. Not part of the design. */
export function DevSwitcher({ scenario, role, onScenarioChange, onRoleChange }: DevSwitcherProps) {
  return (
    <aside className={`type-smaller ${styles.panel}`} aria-label="Scenario switcher">
      <p className="type-smaller-bold">Dev: mock data</p>
      <label className={styles.field}>
        Scenario
        <select
          className="type-small"
          value={scenario}
          onChange={(event) => onScenarioChange(event.target.value as ScenarioId)}
        >
          {Object.entries(SCENARIOS).map(([id, { label }]) => (
            <option key={id} value={id}>
              {label}
            </option>
          ))}
        </select>
      </label>
      <label className={styles.field}>
        Role
        <select
          className="type-small"
          value={role}
          onChange={(event) => onRoleChange(event.target.value as Role)}
        >
          {Object.entries(ROLE_LABELS).map(([id, label]) => (
            <option key={id} value={id}>
              {label}
            </option>
          ))}
        </select>
      </label>
    </aside>
  )
}
