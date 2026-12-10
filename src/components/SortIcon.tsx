import arrowLeft from '../assets/icons/arrow-left.svg'
import { Icon } from './Icon'
import styles from './SortIcon.module.css'

/** Static up/down sort indicator. Sorting is out of scope for v1. */
export function SortIcon() {
  return (
    <span className={styles.sort} aria-hidden="true">
      <Icon src={arrowLeft} rotate={90} className={styles.up} />
      <Icon src={arrowLeft} rotate={270} className={styles.down} />
    </span>
  )
}
