import styles from './LoadMoreButton.module.css'

/** "Ghost/Default" button. Load more behavior is out of scope for v1. */
export function LoadMoreButton() {
  return (
    <button type="button" className={`type-small-bold ${styles.button}`}>
      Load more
    </button>
  )
}
