import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it } from 'vitest'
import App from './App'
import { READ_ONLY_NOTE } from './components/messages'

function openApp(hash = '') {
  window.history.replaceState(null, '', `/${hash}`)
  return render(<App showSwitcher />)
}

afterEach(() => window.history.replaceState(null, '', '/'))

describe('Invoice details page', () => {
  it('shows the design invoice to an admin by default', () => {
    openApp()
    expect(screen.getByTestId('invoice-total')).toHaveTextContent('$49.99total due')
    expect(screen.getByRole('button', { name: 'Make a payment' })).toBeEnabled()
    expect(screen.getByText('Acme Flooring Co.')).toBeInTheDocument()
  })

  it('opens the scenario and role named in the URL', () => {
    openApp('#credit--viewer')
    expect(screen.getByTestId('invoice-total')).toHaveTextContent('–$12.00Credit')
    expect(screen.getByRole('status')).toHaveTextContent(
      'No payment due — $12.00 credit will apply to your next invoice.',
    )
  })

  it('switches role and scenario from the switcher', async () => {
    const user = userEvent.setup()
    openApp()
    const switcher = screen.getByRole('complementary', { name: 'Scenario switcher' })

    await user.selectOptions(within(switcher).getByLabelText('Role'), 'viewer')
    expect(screen.getByRole('button', { name: 'Make a payment' })).toBeDisabled()
    expect(screen.getByText(READ_ONLY_NOTE)).toBeInTheDocument()

    await user.selectOptions(within(switcher).getByLabelText('Scenario'), 'zero-total')
    expect(screen.getByTestId('invoice-total')).toHaveTextContent('$0.00total due')
    expect(screen.getByRole('status')).toHaveTextContent('No payment due.')
    expect(window.location.hash).toBe('#zero-total--viewer')
  })

  it('shows negative adjustments with an en dash', () => {
    openApp('#credit')
    const adjustments = screen.getByRole('table', { name: 'Non employee related adjustments' })
    expect(within(adjustments).getByText('–$53.34')).toBeInTheDocument()
  })

  it('shows an empty state when no adjustment matches the filter', async () => {
    const user = userEvent.setup()
    openApp()
    await user.type(screen.getByLabelText('Filter by adjustment type'), 'refund')

    expect(screen.getByText('No adjustments match your filters.')).toBeInTheDocument()
    expect(screen.getByTestId('invoice-total')).toHaveTextContent('$49.99')
  })

  it('filters rows by billing group without changing the total', async () => {
    const user = userEvent.setup()
    openApp()
    await user.selectOptions(screen.getByLabelText('View by billing group'), 'salaried')

    expect(screen.getByText('Jason Jefferson')).toBeInTheDocument()
    expect(screen.queryByText('Jane Johnson')).not.toBeInTheDocument()
    expect(screen.getByTestId('invoice-total')).toHaveTextContent('$49.99')
  })

  it('starts collapsed and keeps one row open at a time', async () => {
    const user = userEvent.setup()
    openApp()
    expect(screen.queryByText('Premium details')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Expand details for Jason Jefferson' }))
    expect(screen.getByRole('region', { name: 'Details for Jason Jefferson' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Expand details for Jane Johnson' }))
    expect(screen.queryByRole('region', { name: 'Details for Jason Jefferson' })).not.toBeInTheDocument()
    expect(screen.getByRole('region', { name: 'Details for Jane Johnson' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Collapse details for Jane Johnson' }))
    expect(screen.queryByText('Premium details')).not.toBeInTheDocument()
  })

  it('flags partial coverage with the proration tooltip', async () => {
    const user = userEvent.setup()
    openApp('#partial-coverage')
    const [flag] = screen.getAllByRole('img', { name: 'Partial coverage' })
    expect(flag).toHaveAccessibleDescription('Coverage starts May 17. Amount is prorated.')

    await user.click(screen.getByRole('button', { name: 'Expand details for Jonathan Jackson' }))
    const panel = screen.getByRole('region', { name: 'Details for Jonathan Jackson' })
    expect(within(panel).getByText('May 17th, 2021')).toBeInTheDocument()
    expect(within(panel).getByRole('img', { name: 'Partial coverage' })).toBeInTheDocument()
  })
})
