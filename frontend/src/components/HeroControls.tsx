import type { MouseEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export interface HeroControlsProps {
  fallbackTo?: string;
  backLabel?: string;
  closeLabel?: string;
  isProject?: boolean;
}

export default function HeroControls({
  fallbackTo = '/',
  backLabel = 'Back',
  closeLabel = 'Close and return to Home',
  isProject = false,
}: HeroControlsProps) {
  const navigate = useNavigate();

  const handleBack = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!isProject && window.history.length > 1) {
      e.preventDefault();
      navigate(-1);
    }
  };

  return (
    <div className="page-hero-controls">
      <Link to={fallbackTo} className="page-back-btn" onClick={handleBack} aria-label={backLabel}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <line x1="19" y1="12" x2="5" y2="12" />
          <polyline points="12 19 5 12 12 5" />
        </svg>
        <span>{backLabel}</span>
      </Link>
      <Link to={fallbackTo} className="page-close-btn" aria-label={closeLabel} title={closeLabel}>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </Link>
    </div>
  );
}
