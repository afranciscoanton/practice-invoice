import { useState } from 'react'
import arrowLeft from '../assets/icons/arrow-left.svg'
import arrowRight from '../assets/icons/arrow-right.svg'
import { employeeAmount } from '../domain/invoice'
import { formatMoney } from '../domain/money'
import type { EmployeeLine } from '../domain/types'
import { EmployeeDetailsPanel } from './EmployeeDetailsPanel'
import { Icon } from './Icon'
import { PartialCoverageFlag } from './PartialCoverageFlag'
import { SearchField } from './SearchField'
import { SortIcon } from './SortIcon'
import styles from './EmployeeDetails.module.css'

interface EmployeeDetailsProps {
  employees: EmployeeLine[]
}

export function EmployeeDetails({ employees }: EmployeeDetailsProps) {
  const [query, setQuery] = useState('')
  // One row open at a time; every row starts collapsed.
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const normalizedQuery = query.trim().toLowerCase()
  const visible = normalizedQuery
    ? employees.filter((employee) => employee.name.toLowerCase().includes(normalizedQuery))
    : employees

  return (
    <section className={styles.section} aria-labelledby="employee-details-title">
      <div className={styles.heading}>
        <h2 id="employee-details-title" className={`type-h3 ${styles.title}`}>
          Employee details
        </h2>
        <p className={`type-small ${styles.help}`}>
          Details look incorrect? Reach out to{' '}
          <a href="#concierge" className={`type-small-bold ${styles.link}`}>
            Brella Concierge
          </a>
        </p>
      </div>

      <SearchField
        label="Filter by employee name"
        placeholder="Filter by employee name..."
        value={query}
        onChange={setQuery}
      />

      <div className={styles.table} role="table" aria-label="Employees">
        <div className={styles.headerRow} role="row">
          <span className={`type-body-bold ${styles.headerCell}`} role="columnheader">
            Name
            <SortIcon />
          </span>
          <span className={`type-body-bold ${styles.headerCell} ${styles.amountHeader}`} role="columnheader">
            Amount
            <SortIcon />
          </span>
          <span className="sr-only" role="columnheader">
            Details
          </span>
        </div>

        <div className={styles.rows} role="rowgroup">
          {visible.length === 0 && (
            <p className={`type-body ${styles.empty}`} role="row">
              <span role="cell">No employees match your filters.</span>
            </p>
          )}
          {visible.map((employee) => {
            const expanded = expandedId === employee.id
            const panelId = `employee-panel-${employee.id}`
            const partial = employee.premiumLines.find((line) => line.partialCoverage)
            return (
              <div key={employee.id} className={styles.rowGroup}>
                <div className={styles.row} role="row">
                  <span className={`type-body-bold ${styles.name}`} role="cell">
                    {employee.name}
                  </span>
                  <span role="cell" className={styles.amountCell}>
                    <span className={`type-body ${partial ? styles.amountFlagged : styles.amount}`}>
                      {formatMoney(employeeAmount(employee))}
                      {partial?.partialCoverage && (
                        <PartialCoverageFlag coverageStart={partial.partialCoverage.coverageStart} />
                      )}
                    </span>
                  </span>
                  <span role="cell" className={styles.toggleCell}>
                    <button
                      type="button"
                      className={`type-body-bold ${styles.toggle}`}
                      aria-expanded={expanded}
                      aria-controls={panelId}
                      aria-label={`${expanded ? 'Collapse' : 'Expand'} details for ${employee.name}`}
                      onClick={() => setExpandedId(expanded ? null : employee.id)}
                    >
                      <span aria-hidden="true">{expanded ? 'Collapse' : 'Expand'}</span>
                      <Icon src={expanded ? arrowLeft : arrowRight} rotate={90} />
                    </button>
                  </span>
                </div>
                {expanded && <EmployeeDetailsPanel id={panelId} employee={employee} />}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
