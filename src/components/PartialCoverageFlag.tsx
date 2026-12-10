import { useId } from 'react'
import type { IsoDate } from '../domain/types'
import { FlagIcon } from './FlagIcon'
import { partialCoverageMessage } from './messages'
import styles from './PartialCoverageFlag.module.css'

/** Flag icon with a tooltip, shown on hover and keyboard focus. */
export function PartialCoverageFlag({ coverageStart }: { coverageStart: IsoDate }) {
  const tooltipId = useId()
  return (
    <span className={styles.wrap}>
      <span
        className={styles.trigger}
        tabIndex={0}
        role="img"
        aria-label="Partial coverage"
        aria-describedby={tooltipId}
      >
        <FlagIcon className={styles.flag} />
      </span>
      <span id={tooltipId} role="tooltip" className={`type-smaller ${styles.tooltip}`}>
        {partialCoverageMessage(coverageStart)}
      </span>
    </span>
  )
}
