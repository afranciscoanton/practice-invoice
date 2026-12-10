import { useId } from 'react'
import arrowLeft from '../assets/icons/arrow-left.svg'
import type { BillingGroup } from '../domain/types'
import { Icon } from './Icon'
import styles from './BillingGroupFilter.module.css'

export const ALL_BILLING_GROUPS = 'all'

interface BillingGroupFilterProps {
  groups: BillingGroup[]
  value: string
  onChange: (groupId: string) => void
}

/** Filters employee rows only; the invoice total never changes. */
export function BillingGroupFilter({ groups, value, onChange }: BillingGroupFilterProps) {
  const id = useId()
  return (
    <div className={styles.filter}>
      <label htmlFor={id} className={`type-small-bold ${styles.label}`}>
        View by billing group
      </label>
      <span className={styles.selectWrap}>
        <select
          id={id}
          className={`type-body ${styles.select}`}
          value={value}
          onChange={(event) => onChange(event.target.value)}
        >
          <option value={ALL_BILLING_GROUPS}>All billing groups</option>
          {groups.map((group) => (
            <option key={group.id} value={group.id}>
              {group.name}
            </option>
          ))}
        </select>
        <Icon src={arrowLeft} rotate={270} className={styles.arrow} />
      </span>
    </div>
  )
}
