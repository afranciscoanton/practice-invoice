import { useId } from 'react'
import arrowLeft from '../assets/icons/arrow-left.svg'
import info from '../assets/icons/info.svg'
import radioUnchecked from '../assets/icons/radio-unchecked.svg'
import { formatDate } from '../domain/dates'
import type { PaymentState } from '../domain/invoice'
import { formatMoney } from '../domain/money'
import type { IsoDate, PaymentAccount } from '../domain/types'
import { Icon } from './Icon'
import { creditMessage, READ_ONLY_NOTE } from './messages'
import { RadioCheckedIcon } from './RadioCheckedIcon'
import styles from './PaymentAuthorization.module.css'

interface PaymentAuthorizationProps {
  state: PaymentState
  account: PaymentAccount
  paymentDate: IsoDate
  dateGenerated: IsoDate
}

/** "Payment auth horizontal": payable, read-only and credit states. */
export function PaymentAuthorization({
  state,
  account,
  paymentDate,
  dateGenerated,
}: PaymentAuthorizationProps) {
  const titleId = useId()

  if (state.kind === 'credit') {
    return (
      <section className={styles.card} aria-labelledby={titleId}>
        <h2 id={titleId} className={`type-h4 ${styles.title}`}>
          Payment authorization
        </h2>
        <p className={`type-body ${styles.creditMessage}`} role="status">
          {creditMessage(state.credit)}
        </p>
      </section>
    )
  }

  const disabled = state.kind === 'read-only'
  const total = formatMoney(state.amount)

  return (
    <section className={styles.card} aria-labelledby={titleId}>
      <h2 id={titleId} className={`type-h4 ${styles.title}`}>
        Payment authorization
      </h2>

      <div className={styles.body}>
        <div className={styles.form}>
          <label className={styles.field}>
            <span className={`type-small-bold ${styles.label}`}>Paying from</span>
            <span className={styles.selectWrap}>
              <select className={`type-body ${styles.select}`} disabled={disabled}>
                <option>
                  {account.bankName} (*******{account.last4})
                </option>
              </select>
              {account.isDefault && (
                <span className={`type-smaller-bold ${styles.defaultTag}`}>Default</span>
              )}
              <Icon src={arrowLeft} rotate={270} className={styles.selectArrow} />
            </span>
          </label>

          <div className={styles.amountRow}>
            <fieldset className={styles.fieldset} disabled={disabled}>
              <legend className={`type-small-bold ${styles.label}`}>Amount</legend>
              <div className={styles.radios}>
                <label className={styles.radio}>
                  <input type="radio" name="amount" value="total" defaultChecked className="sr-only" />
                  <RadioCheckedIcon className={styles.radioChecked} />
                  <span className="type-body">
                    Total amount due: <strong className="type-body-bold">{total}</strong>
                  </span>
                </label>
                {/* "Other" amount input is out of scope for v1: shown, not selectable. */}
                <label className={styles.radio}>
                  <input type="radio" name="amount" value="other" disabled className="sr-only" />
                  <Icon src={radioUnchecked} />
                  <span className="type-body">Other</span>
                </label>
              </div>
            </fieldset>

            <div className={styles.dateBlock}>
              <span className={`type-small-bold ${styles.label}`}>Date</span>
              <span className="type-body">{formatDate(paymentDate)}</span>
            </div>
          </div>
        </div>

        <div className={styles.divider} aria-hidden="true" />

        <div className={styles.actions}>
          <button
            type="button"
            className={`type-small-bold ${styles.payButton}`}
            disabled={disabled}
            aria-describedby={disabled ? `${titleId}-note` : undefined}
          >
            Make a payment
          </button>
          {disabled && (
            <p id={`${titleId}-note`} className={`type-small ${styles.note}`}>
              {READ_ONLY_NOTE}
            </p>
          )}
          <div className={styles.pending}>
            <Icon src={info} size={16} className={styles.pendingIcon} />
            <div className={styles.pendingText}>
              <p className={`type-smaller ${styles.italic}`}>
                Total amount may not reflect pending payments:
              </p>
              <p className="type-smaller">
                Issued on {formatDate(dateGenerated)}.{' '}
                <strong className="type-smaller-bold">Amount: {total}</strong>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
