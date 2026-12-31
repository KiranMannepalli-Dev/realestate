import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

export interface DarkCtaProps {
  id?: string;
  title: string;
  subtitle: ReactNode;
  mapUrl?: string;
  secondaryTo?: string;
  secondaryLabel?: string;
  primaryTo?: string;
  primaryLabel?: string;
  primaryHref?: string;
  primaryIcon?: 'mail' | 'phone';
}

export default function DarkCta({
  id,
  title,
  subtitle,
  mapUrl,
  secondaryTo = '/plots',
  secondaryLabel = 'Open Plots',
  primaryTo = '/contact',
  primaryLabel = 'Contact Us',
  primaryHref,
  primaryIcon = 'mail',
}: DarkCtaProps) {
  return (
    <section className="site-dark-cta" id={id}>
      <div className="adc-inner">
        <div>
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </div>
        <div className="villas-cta-actions">
          {mapUrl && (
            <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="adc-btn-navy">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
              </svg>
              Google Maps
            </a>
          )}
          <Link to={secondaryTo} className="adc-btn-outline">{secondaryLabel}</Link>
          {primaryHref ? (
            <a href={primaryHref} className="villas-btn-gold">
              {primaryIcon === 'phone' ? (
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z" />
                </svg>
              ) : (
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
                </svg>
              )}
              {primaryLabel}
            </a>
          ) : (
            <Link to={primaryTo} className="villas-btn-gold">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
              </svg>
              {primaryLabel}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
