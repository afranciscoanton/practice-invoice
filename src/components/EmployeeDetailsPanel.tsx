import { formatOrdinalDate } from '../domain/dates'
import { formatMoney, formatWholeDollars } from '../domain/money'
import type { CoverageBenefits, EmployeeLine } from '../domain/types'
import { PartialCoverageFlag } from './PartialCoverageFlag'
import styles from './EmployeeDetailsPanel.module.css'

const BENEFITS: { key: keyof CoverageBenefits; label: string }[] = [
  { key: 'moderate', label: 'Moderate' },
  { key: 'severe', label: 'Severe' },
  { key: 'catastrophic', label: 'Catastrophic' },
  { key: 'chronic', label: 'Chronic' },
  { key: 'mental', label: 'Mental' },
]

interface EmployeeDetailsPanelProps {
  id: string
  employee: EmployeeLine
}

/**
 * Expanded row: "This month - Full coverage" / "This month - Partial coverage".
 * "Premium details" and "Coverage details" use the H4 token; Figma sets them
 * in Futura Bold 16, which is being fixed in the design.
 */
export function EmployeeDetailsPanel({ id, employee }: EmployeeDetailsPanelProps) {
  const { coverage } = employee
  return (
    <div id={id} className={styles.panel} role="region" aria-label={`Details for ${employee.name}`}>
      <div className={styles.group}>
        <h3 className={`type-h4 ${styles.subheading}`}>Premium details</h3>
        {employee.premiumLines.map((line) => (
          <div
            key={line.id}
            className={`type-body ${styles.premiumRow} ${line.partialCoverage ? styles.partial : ''}`}
          >
            <span className={`type-body-bold ${styles.premiumLabel}`}>{line.label}</span>
            <span className={styles.premiumDate}>{formatOrdinalDate(line.period.start)}</span>
            <span className={styles.premiumDate}>{formatOrdinalDate(line.period.end)}</span>
            <span className={styles.premiumAmount}>
              {formatMoney(line.amount)}
              {line.partialCoverage && (
                <PartialCoverageFlag coverageStart={line.partialCoverage.coverageStart} />
              )}
            </span>
          </div>
        ))}
      </div>

      <h3 className={`type-h4 ${styles.subheading}`}>Coverage details</h3>

      <div className={styles.coverage}>
        <p className={styles.effective}>
          <span className={`type-smaller ${styles.effectiveLabel}`}>Effective Date</span>
          <span className="type-smaller-bold">
            {formatOrdinalDate(coverage.effective.start)} - {formatOrdinalDate(coverage.effective.end)}
          </span>
        </p>
        <div className={styles.amounts}>
          <dl className={styles.benefits}>
            {BENEFITS.map(({ key, label }) => (
              <div key={key}>
                <dt className="type-smaller-bold">{label}</dt>
                <dd className="type-body-bold">{formatWholeDollars(coverage.benefits[key])}</dd>
              </div>
            ))}
          </dl>
          <dl className={styles.tier}>
            <div>
              <dt className="type-smaller-bold">Tier</dt>
              <dd className="type-body-bold">{coverage.tier}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  )
}
