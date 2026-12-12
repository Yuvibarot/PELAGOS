import { Link } from 'react-router-dom';

export function Brand({ compact = false }: { compact?: boolean }) {
  return <Link className={`brand-lockup ${compact ? 'brand-lockup-compact' : ''}`} to="/" aria-label="PELAGOS home">
    <svg className="wordmark-symbol" viewBox="0 0 48 48" role="img" aria-label="PELAGOS orbital wave mark">
      <circle cx="24" cy="24" r="18" />
      <path d="M10 27c5.1 0 5.1-4.6 10.2-4.6S25.3 27 30.4 27 35.5 22.4 40 22.4" />
      <path d="M13 16.3c4.2-4.1 10-5.2 15.8-2.7" className="mark-orbit" />
      <circle cx="33.2" cy="12.9" r="2.1" className="mark-star" />
    </svg>
    <span className="brand-type"><strong>PELAGOS</strong><small>{compact ? 'OCEAN · EARTH · BEYOND' : 'Institute of Ocean, Earth & Beyond'}</small></span>
  </Link>;
}
