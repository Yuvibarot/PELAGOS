import { Link } from 'react-router-dom';

export function Brand({ compact = false }: { compact?: boolean }) {
  return <Link className={`brand-lockup ${compact ? 'brand-lockup-compact' : ''}`} to="/" aria-label="PELAGOS home">
    <svg className="wordmark-symbol" viewBox="0 0 48 48" role="img" aria-label="PELAGOS orbital wave mark">
      <path d="M4 24a20 20 0 0 1 40 0" />
      <path d="M4 24Q15 13 26 22T44 24Q30 43 17 32T4 24Z" fill="currentColor" stroke="none" />
      <path d="M6 30c12 4 14 18 34 3M11 37q11 11 22 4" />
      <path d="M29 6l1.4 4.6L35 12l-4.6 1.4L29 18l-1.4-4.6L23 12l4.6-1.4Z" className="mark-star" />
    </svg>
    <span className="brand-type"><strong>PELAGOS</strong><small>{compact ? 'OCEAN · EARTH · BEYOND' : 'Institute of Ocean, Earth & Beyond'}</small></span>
  </Link>;
}
