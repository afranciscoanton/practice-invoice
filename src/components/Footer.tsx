import styles from './Footer.module.css'

/** "Footer/Mini/Default w Greenhouse". Links are static in v1. */
export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`type-smaller ${styles.legal}`}>
        <p>© Brella Insurance Inc. All Rights Reserved</p>
        <p>
          Brella is underwritten by Fidelity Security Life Insurance Company ® Kansas City, MO 64111
          on Policy No. LB-100, Form No. M-6020/ Policy No. LB-102, Form No. M-6022/ Policy No.
          LB-103, Form No. M-6023
        </p>
      </div>
      <nav className={`type-smaller-bold ${styles.links}`} aria-label="Legal">
        <a href="#terms">Terms</a>
        <a href="#privacy">Privacy</a>
      </nav>
    </footer>
  )
}
