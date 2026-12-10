import { formatMonthDay } from '../domain/dates'
import { formatMoney } from '../domain/money'
import type { Cents, IsoDate } from '../domain/types'

export const READ_ONLY_NOTE = 'Only HR/Benefits Admins can authorize payments.'

export function creditMessage(credit: Cents): string {
  return credit > 0
    ? `No payment due — ${formatMoney(credit)} credit will apply to your next invoice.`
    : 'No payment due.'
}

export function partialCoverageMessage(coverageStart: IsoDate): string {
  return `Coverage starts ${formatMonthDay(coverageStart)}. Amount is prorated.`
}
