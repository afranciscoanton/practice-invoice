import { dollars } from '../domain/money'
import type { EmployeeLine, Invoice } from '../domain/types'

const MAY: { start: string; end: string } = { start: '2021-05-01', end: '2021-05-31' }

const STANDARD_BENEFITS = {
  moderate: dollars(200),
  severe: dollars(400),
  catastrophic: dollars(400),
  chronic: dollars(400),
  mental: dollars(400),
}

function fullMonth(id: string, name: string, amount: number, billingGroupId: string): EmployeeLine {
  return {
    id,
    name,
    billingGroupId,
    premiumLines: [{ id: `${id}-may`, label: 'This month', period: MAY, amount: dollars(amount) }],
    coverage: { effective: MAY, benefits: STANDARD_BENEFITS, tier: 'Family' },
  }
}

/** Shared invoice fields, as shown in both Figma frames. */
const BASE_INVOICE: Omit<Invoice, 'employees' | 'adjustments'> = {
  invoiceNumber: '1233',
  employerName: 'Acme Flooring Co.',
  policyNumber: '7890',
  dueDate: '2021-06-15',
  coveragePeriod: MAY,
  dateGenerated: '2021-05-10',
  paymentDate: '2021-05-20',
  paymentAccount: { bankName: 'United Bank of America', last4: '7281', isDefault: true },
  billingGroups: [
    { id: 'hourly', name: 'Hourly staff' },
    { id: 'salaried', name: 'Salaried staff' },
  ],
}

const DESIGN_ADJUSTMENTS: Invoice['adjustments'] = [
  {
    id: 'prior-period',
    type: 'Adjustment',
    memo: 'Prior-period adjustment — April coverage change for Jane Johnson.',
    amount: dollars(8.65),
  },
  {
    id: 'admin-fee',
    type: 'Adjustment',
    memo: 'Policy administration fee — May 2021.',
    amount: dollars(8.65),
  },
]

/** Frame 118:17071 — "This month full coverage". Total $49.99. */
export const fullCoverageInvoice: Invoice = {
  ...BASE_INVOICE,
  employees: [
    fullMonth('jason', 'Jason Jefferson', 12.23, 'salaried'),
    fullMonth('jonathan', 'Jonathan Jackson', 8.23, 'hourly'),
    fullMonth('jane', 'Jane Johnson', 12.23, 'hourly'),
  ],
  adjustments: DESIGN_ADJUSTMENTS,
}
