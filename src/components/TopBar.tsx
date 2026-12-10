import arrowBack from '../assets/icons/arrow-back.svg'
import { Icon } from './Icon'
import styles from './TopBar.module.css'

/** "Fullscreen modal/Stepper" bar. Back and Done are static in v1. */
export function TopBar() {
  return (
    <header className={styles.bar}>
      <button type="button" className={styles.back} aria-label="Back">
        <Icon src={arrowBack} />
      </button>
      <h1 className={`type-body-bold ${styles.title}`}>Bill Preview</h1>
      <button type="button" className={`type-body-bold ${styles.done}`}>
        Done
      </button>
    </header>
  )
}
