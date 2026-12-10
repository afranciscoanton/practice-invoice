import { useState } from 'react'
import { AdjustmentsTable } from '../components/AdjustmentsTable'
import { ALL_BILLING_GROUPS, BillingGroupFilter } from '../components/BillingGroupFilter'
import { EmployeeDetails } from '../components/EmployeeDetails'
import { Footer } from '../components/Footer'
import { InvoiceHeader } from '../components/InvoiceHeader'
import { LoadMoreButton } from '../components/LoadMoreButton'
import { PaymentAuthorization } from '../components/PaymentAuthorization'
import { TopBar } from '../components/TopBar'
import { calculateTotal, getPaymentState } from '../domain/invoice'
import type { Invoice, Role } from '../domain/types'
import styles from './InvoiceDetailsPage.module.css'

interface InvoiceDetailsPageProps {
  invoice: Invoice
  role: Role
}

export function InvoiceDetailsPage({ invoice, role }: InvoiceDetailsPageProps) {
  const [billingGroup, setBillingGroup] = useState(ALL_BILLING_GROUPS)

  // The total always covers every employee; the billing-group filter only hides rows.
  const total = calculateTotal(invoice)
  const paymentState = getPaymentState(total, role)
  const visibleEmployees =
    billingGroup === ALL_BILLING_GROUPS
      ? invoice.employees
      : invoice.employees.filter((employee) => employee.billingGroupId === billingGroup)

  return (
    <div className={styles.page}>
      <TopBar />
      <main className={styles.main}>
        <PaymentAuthorization
          state={paymentState}
          account={invoice.paymentAccount}
          paymentDate={invoice.paymentDate}
          dateGenerated={invoice.dateGenerated}
        />
        <div className={styles.content}>
          <InvoiceHeader invoice={invoice} total={total} />
          <BillingGroupFilter
            groups={invoice.billingGroups}
            value={billingGroup}
            onChange={setBillingGroup}
          />
          <EmployeeDetails employees={visibleEmployees} />
          <AdjustmentsTable adjustments={invoice.adjustments} />
          <LoadMoreButton />
        </div>
      </main>
      <Footer />
    </div>
  )
}
