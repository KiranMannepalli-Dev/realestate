import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import HeroControls from '../components/HeroControls';
import DarkCta from '../components/DarkCta';

export default function NotFoundPage() {
  return (
    <Layout bodyClass="error-light-page" title="Page Not Found (404) — NOVERA TRUE REALITY">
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
            <div className="error-actions">
              <Link to="/" className="book">BACK TO HOME</Link>
              <Link to="/plots" className="btn-ghost">EXPLORE PLOTS</Link>
              <Link to="/contact" className="btn-ghost">CONTACT US</Link>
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
