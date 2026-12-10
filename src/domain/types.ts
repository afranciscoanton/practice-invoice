/** Money is stored as integer cents so sums never pick up float rounding errors. */
export type Cents = number

/** Calendar date as an ISO string, e.g. "2021-05-17". */
export type IsoDate = string

export type Role = 'hr-benefits-admin' | 'viewer'

export const ROLE_LABELS: Record<Role, string> = {
  'hr-benefits-admin': 'HR/Benefits Admin',
  viewer: 'Viewer',
}

export interface DateRange {
  start: IsoDate
  end: IsoDate
}

export interface PremiumLine {
  id: string
  /** Row label shown in "Premium details", e.g. "This month". */
  label: string
  period: DateRange
  /** Amount billed for this line. For partial coverage it is already prorated. */
  amount: Cents
  /** Set when coverage started after the billing period began. */
  partialCoverage?: {
    coverageStart: IsoDate
  }
}

export interface CoverageBenefits {
  moderate: Cents
  severe: Cents
  catastrophic: Cents
  chronic: Cents
  mental: Cents
}

export interface EmployeeLine {
  id: string
  name: string
  billingGroupId: string
  premiumLines: PremiumLine[]
  coverage: {
    effective: DateRange
    benefits: CoverageBenefits
    tier: string
  }
}

export interface Adjustment {
  id: string
  type: string
  memo: string
  /** Signed: negative values are credits. */
  amount: Cents
}

export interface BillingGroup {
  id: string
  name: string
}

export interface PaymentAccount {
  bankName: string
  last4: string
  isDefault: boolean
}

export interface Invoice {
  invoiceNumber: string
  employerName: string
  policyNumber: string
  dueDate: IsoDate
  coveragePeriod: DateRange
  dateGenerated: IsoDate
  paymentDate: IsoDate
  paymentAccount: PaymentAccount
  billingGroups: BillingGroup[]
  employees: EmployeeLine[]
  adjustments: Adjustment[]
}
