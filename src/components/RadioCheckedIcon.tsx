/**
 * "radio_button_checked_24px" from the design, inlined so its fill can
 * follow `currentColor`. Colored with Primary/Eucalyptus (see
 * PaymentAuthorization.module.css). Figma still uses UI/Focus blue here
 * until the design is updated.
 */
export function RadioCheckedIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="12" cy="12" r="10" fill="currentColor" />
      <path
        d="M2 12C2 6.48 6.48 2 12 2C17.52 2 22 6.48 22 12C22 17.52 17.52 22 12 22C6.48 22 2 17.52 2 12ZM4 12C4 16.42 7.58 20 12 20C16.42 20 20 16.42 20 12C20 7.58 16.42 4 12 4C7.58 4 4 7.58 4 12Z"
        fillRule="evenodd"
        clipRule="evenodd"
        style={{ fill: 'var(--color-neutral-700)' }}
      />
      <circle cx="12" cy="12" r="3" style={{ fill: 'var(--color-white)' }} />
    </svg>
  )
}
