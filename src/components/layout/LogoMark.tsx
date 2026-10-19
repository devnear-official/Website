// The DevNear "DN" mark. Used by the navbar and footer.
export function LogoMark({ width = 38, height = 22, className = 'shrink-0' }: { width?: number; height?: number; className?: string }) {
  return (
    <svg width={width} height={height} viewBox="0 0 48 28" fill="none" aria-hidden="true" className={className}>
      <path d="M3 3h9a11 11 0 0 1 0 22H3z" stroke="currentColor" strokeWidth="5" strokeLinejoin="round" />
      <path d="M28 25V3l16 22V3" stroke="#23894D" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx="44" cy="3" r="3.4" fill="#FFB627" />
    </svg>
  );
}
