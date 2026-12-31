import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/plots', label: 'Plots' },
  { to: '/flats', label: 'Flats' },
  { to: '/villas', label: 'Villas' },
  { to: '/contact', label: 'Contact' },
  { to: '/about', label: 'About Us' },
];

export interface NavbarProps {
  activeSection?: string;
}

export default function Navbar({ activeSection }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const isOn = (itemTo: string) => {
    if (activeSection) return activeSection === itemTo;
    return pathname === itemTo;
  };

  const bookHref = pathname === '/contact' ? '#visitForm' : '/contact';

  return (
    <header className="nav-wrap">
      <nav className="main">
        <Link to="/" className="brand" aria-label="Novera True Reality">
          <img src="/images/novera-logo-transparent.webp" alt="Novera True Reality" />
        </Link>
        <div className="nav-right">
          <div className="links">
            {NAV_ITEMS.map((item) => (
              <Link key={item.to} to={item.to} className={isOn(item.to) ? 'on' : ''}>
                {item.label}
              </Link>
            ))}
          </div>
          {pathname === '/contact' ? (
            <a href={bookHref} className="book">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              BOOK A SITE VISIT
            </a>
          ) : (
            <Link to={bookHref} className="book">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              BOOK A SITE VISIT
            </Link>
          )}
          <button
            type="button"
            className="burger"
            aria-label="Menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <i />
            <i />
            <i />
          </button>
        </div>
      </nav>
      <div className={`mobile-menu${menuOpen ? ' open' : ''}`}>
        {NAV_ITEMS.map((item) => (
          <Link key={item.to} to={item.to} className={isOn(item.to) ? 'on' : ''}>
            {item.label}
          </Link>
        ))}
      </div>
    </header>
  );
}
