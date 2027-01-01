export function OpenArrow({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox='0 0 24 24'
      fill='none'
      aria-hidden='true'
      focusable='false'
    >
      <path
        d='M4 20 20 4M5 4H20V19'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.6'
      />
    </svg>
  );
}
