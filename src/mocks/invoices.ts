import { dollars } from '../domain/money'
import type { Adjustment, EmployeeLine, Invoice } from '../domain/types'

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

/**
 * Frame 118:17166 — "This month partial coverage". Jonathan Jackson's
 * coverage starts May 17; his $8.23 is already prorated. Total $49.99.
 */
export const partialCoverageInvoice: Invoice = {
  ...BASE_INVOICE,
  employees: [
    {
      id: 'jonathan',
      name: 'Jonathan Jackson',
      billingGroupId: 'hourly',
      premiumLines: [
        {
          id: 'jonathan-may',
          label: 'This month',
          period: { start: '2021-05-17', end: '2021-05-31' },
          amount: dollars(8.23),
          partialCoverage: { coverageStart: '2021-05-17' },
        },
      ],
      coverage: {
        effective: { start: '2021-05-17', end: '2021-05-31' },
        benefits: STANDARD_BENEFITS,
        tier: 'Family',
      },
    },
    fullMonth('jason', 'Jason Jefferson', 12.23, 'salaried'),
    fullMonth('jane', 'Jane Johnson', 12.23, 'hourly'),
  ],
  adjustments: DESIGN_ADJUSTMENTS,
}

const ADMIN_FEE: Adjustment = DESIGN_ADJUSTMENTS[1]

/** Not in Figma. Credits exceed the premium: $32.69 + $8.65 – $53.34 = –$12.00. */
export const creditInvoice: Invoice = {
  ...fullCoverageInvoice,
  adjustments: [
    {
      id: 'april-refund',
      type: 'Adjustment',
      memo: 'Prior-period credit — April premium refund after plan change.',
      amount: dollars(-53.34),
    },
    ADMIN_FEE,
  ],
}

/** Not in Figma. Credits exactly cancel the premium: $32.69 + $8.65 – $41.34 = $0.00. */
export const zeroTotalInvoice: Invoice = {
  ...fullCoverageInvoice,
  adjustments: [
    {
      id: 'april-overpayment',
      type: 'Adjustment',
      memo: 'Prior-period credit — April overpayment.',
      amount: dollars(-41.34),
    },
    ADMIN_FEE,
  ],
}

export const SCENARIOS = {
  'full-coverage': { label: 'Full coverage', invoice: fullCoverageInvoice },
  'partial-coverage': { label: 'Partial coverage', invoice: partialCoverageInvoice },
  credit: { label: 'Credit (–$12.00)', invoice: creditInvoice },
  'zero-total': { label: 'Zero total ($0.00)', invoice: zeroTotalInvoice },
} as const satisfies Record<string, { label: string; invoice: Invoice }>

export type ScenarioId = keyof typeof SCENARIOS

export function isScenarioId(value: string | null): value is ScenarioId {
  return value !== null && value in SCENARIOS
}
