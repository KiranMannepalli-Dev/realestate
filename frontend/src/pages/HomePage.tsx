import React, { useEffect, useLayoutEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import FloatingContact from '../components/FloatingContact';
import { TRUST_LOGOS } from '../data/projects';
import { initHomeScroll } from '../lib/initHomeScroll';
import { activateRouteStyle } from '../lib/routeStyle';

interface NavItem {
  to: string;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { to: '/', label: 'Home' },
  { to: '/plots', label: 'Plots' },
  { to: '/flats', label: 'Flats' },
  { to: '/villas', label: 'Villas' },
  { to: '/contact', label: 'Contact' },
  { to: '/about', label: 'About Us' },
];

export default function HomePage(): React.JSX.Element {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [leaving, setLeaving] = useState<boolean>(false);

  useLayoutEffect(() => {
    activateRouteStyle('home');
    document.title = 'NOVERA — TRUE REALITY | Hyderabad Real Estate';
    document.body.className = '';
    document.documentElement.className = '';
  }, []);

  useEffect(() => {
    let navTimer: number | undefined;
    const cleanup = initHomeScroll(() => {
      setLeaving(true);
      navTimer = window.setTimeout(() => {
        navigate('/plots');
      }, 90);
    });
    return () => {
      if (navTimer !== undefined) clearTimeout(navTimer);
      if (typeof cleanup === 'function') cleanup();
    };
  }, [navigate]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div
      className="home-route-root"
      style={leaving ? { opacity: 0, transition: 'opacity 0.09s ease' } : undefined}
    >
      <div id="stage">
        {[0, 1, 2, 3, 4, 5, 6].map((k) => (
          <div className="layer" data-k={k} key={k}>
            <img alt="" />
          </div>
        ))}
        <div id="trace" />
        <div id="shade" />
        <div id="heroCity" className="ld">HYDERABAD</div>
      </div>

      <div id="ui">
        <nav className="main ld">
          <Link to="/" className="brand" aria-label="Novera True Reality">
            <img src="/images/novera-logo-transparent.webp" alt="Novera True Reality" />
          </Link>
          <div className="links">
            {NAV_ITEMS.map((item) => (
              <Link key={item.to} to={item.to} className={item.to === '/' ? 'on' : ''}>
                {item.label}
              </Link>
            ))}
          </div>
          <Link to="/contact" className="book">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            BOOK A SITE VISIT
          </Link>
          <button
            type="button"
            className="burger"
            aria-label="Menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <i /><i /><i />
          </button>
        </nav>

        <div
          className={`home-mobile-menu${menuOpen ? ' open' : ''}`}
          aria-label="Mobile Navigation"
          onClick={(e) => { if (e.target === e.currentTarget) setMenuOpen(false); }}
        >
          <div className="hmm-head">
            <img src="/images/novera-logo-transparent.webp" alt="Novera True Reality" />
            <button type="button" id="homeMenuClose" aria-label="Close menu" onClick={() => setMenuOpen(false)}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
          <div className="hmm-links">
            {NAV_ITEMS.map((item) => (
              <Link key={item.to} to={item.to} className={item.to === '/' ? 'on' : ''} onClick={() => setMenuOpen(false)}>
                {item.label}
              </Link>
            ))}
          </div>
          <Link to="/contact" className="hmm-cta" onClick={() => setMenuOpen(false)}>
            BOOK A SITE VISIT
          </Link>
        </div>

        <Link to="/plots" className="explore">EXPLORE PROPERTIES</Link>

        <div id="heroTrust" aria-label="Approvals and Certifications">
          {TRUST_LOGOS.map((item) => (
            <img key={item.title} src={item.img} alt={item.alt} />
          ))}
        </div>

        <div className="tag" data-k="1" data-u=".305" data-v=".70" data-in="2.15" data-out="2.62"><span>GRAND ARRIVAL</span><i /><b /></div>
        <div className="tag" data-k="1" data-u=".74" data-v=".66" data-in="2.25" data-out="2.62"><span>24/7 VALET PARKING</span><i /><b /></div>
        <div className="tag" data-k="2" data-u=".14" data-v=".62" data-in="3.72" data-out="4.32"><span>CLUBHOUSE LOUNGE</span><i /><b /></div>
        <div className="tag" data-k="2" data-u=".50" data-v=".62" data-in="3.86" data-out="4.32"><span>CONCIERGE</span><i /><b /></div>
        <div className="tag" data-k="2" data-u=".85" data-v=".70" data-in="4.0" data-out="4.32"><span>RESIDENTS&apos; LOUNGE</span><i /><b /></div>
        <div className="tag" data-k="3" data-u=".55" data-v=".42" data-in="5.8" data-out="6.45"><span>32 · 3 BHK SKY FLAT</span><i /><b /></div>
        <div className="tag" data-k="4" data-u=".55" data-v=".40" data-in="7.52" data-out="8.0"><span>JUBILEE HILLS PANORAMA</span><i /><b /></div>
        <div className="tag" data-k="5" data-u=".38" data-v=".80" data-in="8.72" data-out="9.02"><span>SKY INFINITY POOL</span><i /><b /></div>
        <div className="tag" data-k="5" data-u=".84" data-v=".62" data-in="8.8" data-out="9.02"><span>ROOFTOP PAVILION</span><i /><b /></div>

        <div id="finale">
          <div className="fin">
            <h2 className="h1 fx">WAKE ABOVE<br />THE <span className="fin-gold">DECCAN.</span></h2>
            <p className="fx">Forty-eight floors of bespoke sky flats, private villas, and curated plots—where Jubilee Hills meets the Financial District skyline.</p>
            <Link to="/contact" className="pv fx">
              BOOK A SITE VISIT{' '}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
            <div className="fin-city fx">HYDERABAD</div>
          </div>
          <div className="fcta fx">
            <Link to="/plots" className="solid">EXPLORE PROPERTIES</Link>
            <Link to="/plots/magadha" className="ghost">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4" /></svg>
              VIRTUAL TOUR
            </Link>
          </div>
        </div>
      </div>

      <div id="scroller" />
      <FloatingContact />
    </div>
  );
}
