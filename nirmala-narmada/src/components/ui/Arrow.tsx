// Figma's up-right arrow, drawn in the surrounding text color.
export function Arrow({ className }: { className: string }) {
  return (
    <svg aria-hidden viewBox="0 0 27 27" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M1.5 25.5l24-24M6 1.5h19.5V21" />
    </svg>
  );
}
