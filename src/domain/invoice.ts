import type { Adjustment, Cents, EmployeeLine, Role } from './types'

/** Amount billed for one employee: the sum of their premium lines. */
export function employeeAmount(employee: EmployeeLine): Cents {
  return employee.premiumLines.reduce((sum, line) => sum + line.amount, 0)
}

/** Base premium: the sum of every employee's amount. */
export function calculateBasePremium(employees: EmployeeLine[]): Cents {
  return employees.reduce((sum, employee) => sum + employeeAmount(employee), 0)
}

/** Sum of adjustments; credits are negative. */
export function calculateAdjustments(adjustments: Adjustment[]): Cents {
  return adjustments.reduce((sum, adjustment) => sum + adjustment.amount, 0)
}

/**
 * Invoice total = base premium + adjustments.
 *
 * Always computed from every employee on the invoice: the billing-group
 * filter only changes which rows are shown, never the total.
 */
export function calculateTotal(invoice: {
  employees: EmployeeLine[]
  adjustments: Adjustment[]
}): Cents {
  return calculateBasePremium(invoice.employees) + calculateAdjustments(invoice.adjustments)
}

export function canAuthorizePayment(role: Role): boolean {
  return role === 'hr-benefits-admin'
}

export type PaymentState =
  /** Total is positive and the role may authorize payment. */
  | { kind: 'payable'; amount: Cents }
  /** Total is positive but the role may only view it. */
  | { kind: 'read-only'; amount: Cents }
  /** Total is $0 or negative: nothing to pay. `credit` is 0 or positive. */
  | { kind: 'credit'; credit: Cents }

/**
 * Decides what the payment card shows.
 *
 * A $0 or negative total never allows payment, whatever the role, so the
 * credit state takes precedence over the read-only state.
 */
export function getPaymentState(total: Cents, role: Role): PaymentState {
  if (total <= 0) return { kind: 'credit', credit: Math.abs(total) }
  if (!canAuthorizePayment(role)) return { kind: 'read-only', amount: total }
  return { kind: 'payable', amount: total }
}
