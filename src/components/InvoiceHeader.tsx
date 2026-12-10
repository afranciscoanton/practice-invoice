import download from '../assets/icons/download.svg'
import wordmark from '../assets/brella-wordmark.png'
import { formatDate } from '../domain/dates'
import { formatMoney } from '../domain/money'
import type { Cents, Invoice } from '../domain/types'
import { Icon } from './Icon'
import styles from './InvoiceHeader.module.css'

interface InvoiceHeaderProps {
  invoice: Invoice
  total: Cents
}

/** "Header and general details". Download is static in v1. */
export function InvoiceHeader({ invoice, total }: InvoiceHeaderProps) {
  const isCredit = total < 0

  return (
    <section className={styles.header} aria-label="Invoice summary">
      <div className={styles.top}>
        <img src={wordmark} alt="Brella" width={94} height={28} className={styles.wordmark} />
        <address className={`type-small ${styles.address}`}>
          <span>Brella Services, Inc.</span>
          <span>P.O. Box 735880</span>
          <span>Dallas, TX, 75373‒5880</span>
          <span className={`type-small-bold ${styles.email}`}>billing@joinbrella.com</span>
        </address>
      </div>

      <div className={styles.employer}>
        <p className={`type-body-bold ${styles.employerName}`}>{invoice.employerName}</p>
        <p className={`type-small-bold ${styles.policy}`}>Policy #{invoice.policyNumber}</p>
      </div>

      <div className={styles.totalRow}>
        <p className={styles.total} data-testid="invoice-total">
          <span className="type-h1">{formatMoney(total)}</span>
          <span className="type-h4">{isCredit ? 'Credit' : 'total due'}</span>
        </p>
        <button type="button" className={`type-small-bold ${styles.download}`}>
          <Icon src={download} />
          Download
        </button>
      </div>

      <hr className={styles.divider} />

      <dl className={styles.details}>
        <div>
          <dt className="type-small-bold">Due date</dt>
          <dd className="type-body-bold">{formatDate(invoice.dueDate)}</dd>
        </div>
        <div>
          <dt className="type-small-bold">Coverage period</dt>
          <dd className="type-body-bold">
            {formatDate(invoice.coveragePeriod.start)} - {formatDate(invoice.coveragePeriod.end)}
          </dd>
        </div>
        <div>
          <dt className="type-small-bold">Invoice number</dt>
          <dd className="type-body-bold">#{invoice.invoiceNumber}</dd>
        </div>
        <div>
          <dt className="type-small-bold">Date generated</dt>
          <dd className="type-body-bold">{formatDate(invoice.dateGenerated)}</dd>
        </div>
      </dl>
    </section>
  )
}
