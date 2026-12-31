import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Layout from '../components/Layout';
import HeroControls from '../components/HeroControls';
import DarkCta from '../components/DarkCta';

interface QuickLinkItem {
  to: string;
  label: string;
}

const QUICK_LINKS: QuickLinkItem[] = [
  { to: '/', label: 'Home' },
  { to: '/plots', label: 'Open Plots' },
  { to: '/flats', label: 'Flats' },
  { to: '/villas', label: 'Villas' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' },
];

export default function NotFoundPage(): React.JSX.Element {
  const { pathname } = useLocation();

  return (
    <Layout bodyClass="error-light-page" title="404 — Page Not Found | NOVERA TRUE REALITY">
      <main className="error-main">
        <div className="error-card">
          <HeroControls fallbackTo="/" backLabel="Back" closeLabel="Close and return to Home" />
          <img src="/images/night-hyderabad.jpg" alt="Hyderabad Night Skyline" />
          <div className="error-body">
            <div className="error-code">404</div>
            <h1>Page Not Found</h1>
            <p>
              The page you are looking for may have moved or does not exist. Let us guide you back to our featured Hyderabad properties.
            </p>
            {pathname && pathname !== '/404' && (
              <div className="error-path-pill" title={pathname}>
                Requested: <code>{pathname}</code>
              </div>
            )}
            <div className="error-actions">
              <Link to="/" className="book">BACK TO HOME</Link>
              <Link to="/plots" className="btn-ghost">EXPLORE PLOTS</Link>
              <Link to="/contact" className="btn-ghost">CONTACT US</Link>
            </div>
            <div className="error-quick-links" aria-label="Quick Links">
              {QUICK_LINKS.map((item) => (
                <Link key={item.to} to={item.to}>{item.label}</Link>
              ))}
            </div>
          </div>
        </div>
      </main>

      <DarkCta
        title="Need Help Finding a Property?"
        subtitle={<>Connect directly with <strong>D. Venkatesh</strong>, Director — NOVERA TRUE REALITY.</>}
        secondaryTo="/plots"
        secondaryLabel="Explore Open Plots"
        primaryTo="/contact"
        primaryLabel="Contact Us"
      />
    </Layout>
  );
}
