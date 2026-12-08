/**
 * Minimal architectural brand mark for Mentneo Gahana wordmark pairing.
 */
export function BrandMark({ className = "h-4 w-4" }) {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="1.5"
        y="1.5"
        width="15"
        height="15"
        rx="2.5"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M5 10.5V7.5L9 4.75L13 7.5V12.5H8.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <rect x="6" y="11" width="2.5" height="2.5" fill="currentColor" />
    </svg>
  );
}
