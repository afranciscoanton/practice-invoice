import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { getPaymentState } from '../domain/invoice'
import type { PaymentAccount } from '../domain/types'
import { READ_ONLY_NOTE } from './messages'
import { PaymentAuthorization } from './PaymentAuthorization'

const account: PaymentAccount = { bankName: 'United Bank of America', last4: '7281', isDefault: true }

function renderCard(total: number, role: 'hr-benefits-admin' | 'viewer') {
  return render(
    <PaymentAuthorization
      state={getPaymentState(total, role)}
      account={account}
      paymentDate="2021-05-20"
      dateGenerated="2021-05-10"
    />,
  )
}

describe('PaymentAuthorization', () => {
  it('payable: an HR/Benefits Admin can make a payment', () => {
    renderCard(4999, 'hr-benefits-admin')

    expect(screen.getByRole('button', { name: 'Make a payment' })).toBeEnabled()
    expect(screen.getByRole('combobox')).toBeEnabled()
    expect(screen.getByText('Total amount due:')).toHaveTextContent('Total amount due: $49.99')
    expect(screen.getByText('May 20, 2021')).toBeInTheDocument()
    expect(screen.queryByText(READ_ONLY_NOTE)).not.toBeInTheDocument()
    expect(screen.getByText('Total amount may not reflect pending payments:')).toBeInTheDocument()
  })

  it('read-only: a Viewer sees the card with every control disabled and a note', () => {
    renderCard(4999, 'viewer')

    const button = screen.getByRole('button', { name: 'Make a payment' })
    expect(button).toBeDisabled()
    expect(button).toHaveAccessibleDescription(READ_ONLY_NOTE)
    expect(screen.getByRole('combobox')).toBeDisabled()
    for (const radio of screen.getAllByRole('radio')) expect(radio).toBeDisabled()
    expect(screen.getByText(READ_ONLY_NOTE)).toBeInTheDocument()
    expect(screen.getByText('Total amount due:')).toHaveTextContent('$49.99')
  })

  it('credit: a negative total replaces the card contents with the credit message', () => {
    renderCard(-1200, 'hr-benefits-admin')

    expect(screen.queryByRole('button', { name: 'Make a payment' })).not.toBeInTheDocument()
    expect(screen.queryByRole('combobox')).not.toBeInTheDocument()
    const card = screen.getByRole('region', { name: 'Payment authorization' })
    expect(within(card).getByRole('status')).toHaveTextContent(
      'No payment due — $12.00 credit will apply to your next invoice.',
    )
  })

  it('credit: a $0 total also blocks payment, for a Viewer too', () => {
    renderCard(0, 'viewer')

    expect(screen.queryByRole('button', { name: 'Make a payment' })).not.toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent('No payment due.')
    expect(screen.queryByText(READ_ONLY_NOTE)).not.toBeInTheDocument()
  })
})
