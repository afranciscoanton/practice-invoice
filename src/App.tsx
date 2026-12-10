import { fullCoverageInvoice } from './mocks/invoices'
import { InvoiceDetailsPage } from './pages/InvoiceDetailsPage'

export default function App() {
  return <InvoiceDetailsPage invoice={fullCoverageInvoice} role="hr-benefits-admin" />
}
