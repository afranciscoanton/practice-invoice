import { useState } from 'react'
import { formatMoney } from '../domain/money'
import type { Adjustment } from '../domain/types'
import { SearchField } from './SearchField'
import { SortIcon } from './SortIcon'
import styles from './AdjustmentsTable.module.css'

interface AdjustmentsTableProps {
  adjustments: Adjustment[]
}

/** "Non employee related adjustments". Negative amounts are credits: "–$X.XX". */
export function AdjustmentsTable({ adjustments }: AdjustmentsTableProps) {
  const [query, setQuery] = useState('')
  const normalizedQuery = query.trim().toLowerCase()
  const visible = normalizedQuery
    ? adjustments.filter((adjustment) => adjustment.type.toLowerCase().includes(normalizedQuery))
    : adjustments

  return (
    <section className={styles.section} aria-labelledby="adjustments-title">
      <h2 id="adjustments-title" className={`type-h3 ${styles.title}`}>
        Non employee related adjustments
      </h2>

      <SearchField
        label="Filter by adjustment type"
        placeholder="Filter by adjustment type..."
        value={query}
        onChange={setQuery}
      />

      <table className={styles.table} aria-labelledby="adjustments-title">
        <thead>
          <tr className={styles.headerRow}>
            <th scope="col" className="type-body-bold">
              <span className={styles.headerCell}>
                Type
                <SortIcon />
              </span>
            </th>
            <th scope="col" className="type-body-bold">
              Memo
            </th>
            <th scope="col" className="type-body-bold">
              <span className={`${styles.headerCell} ${styles.amountHeader}`}>
                Amount
                <SortIcon />
              </span>
            </th>
          </tr>
        </thead>
        <tbody>
          {visible.length === 0 && (
            <tr className={styles.row}>
              <td colSpan={3} className={`type-body ${styles.empty}`}>
                No adjustments match your filters.
              </td>
            </tr>
          )}
          {visible.map((adjustment) => (
            <tr key={adjustment.id} className={styles.row}>
              <td className={`type-body-bold ${styles.type}`}>{adjustment.type}</td>
              <td className={`type-body ${styles.memo}`}>{adjustment.memo}</td>
              <td className={`type-body ${styles.amount}`}>{formatMoney(adjustment.amount)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
