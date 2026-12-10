# practice-invoice

Invoice details screen with adjustments ("Bill Preview"), built from the
Figma file *Bill-payment* (frames 118:17071 and 118:17166) with React,
Vite and TypeScript.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # unit + component tests
npm run build    # type-check and production build
npm run build:review  # production build with the scenario switcher
```

## Scenarios

In development and in the review build (`npm run build:review`), a
switcher in the bottom-right corner selects the mock scenario and the role.
The selection is kept in the URL hash as `#<scenario>--<role>`, so a state
can be linked directly, for example `#credit--viewer`.

| Scenario           | Total    | Source                    |
| ------------------ | -------- | ------------------------- |
| `full-coverage`    | $49.99   | Figma frame 118:17071     |
| `partial-coverage` | $49.99   | Figma frame 118:17166     |
| `credit`           | –$12.00  | Mock only (not in Figma)  |
| `zero-total`       | $0.00    | Mock only (not in Figma)  |

Roles: `hr-benefits-admin` (can authorize payment) and `viewer` (read-only).

## Business rules

Code is in `src/domain/invoice.ts`.

- Invoice total = base premium (sum of employee amounts) + adjustments.
  Adjustments can be negative credits. Money is held in integer cents.
- The billing-group filter only hides rows. The total never changes.
- A total of $0 or less can't be paid. The payment card shows the credit
  instead, for every role.
- Only HR/Benefits Admins can authorize payment. Viewers see the card
  with its controls disabled.

## Fonts

Raleway is bundled through `@fontsource/raleway`. Euclid Circular A is a
commercial font with no files in this repo, so headings fall back to the
system sans-serif stack in `src/styles/tokens.css`.
