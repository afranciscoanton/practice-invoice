/**
 * "flag-24px" from the design, inlined so its fill can follow `currentColor`.
 * Color it with the Secondary/Peach token (see PartialCoverageFlag.module.css).
 */
export function FlagIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M12 5L11.6667 3.33333H4.16667V17.5H5.83333V11.6667H10.5L10.8333 13.3333H16.6667V5H12Z"
        fill="currentColor"
      />
    </svg>
  )
}
