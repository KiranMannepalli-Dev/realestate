import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import HeroControls from '../components/HeroControls';
import DarkCta from '../components/DarkCta';

export default function FlatsPage(): React.JSX.Element {
  return (
    <Layout
      bodyClass="flats-light-page"
      activeSection="/flats"
      title="Flats in Hyderabad — Booking Filled | NOVERA TRUE REALITY"
      description="All current flats are sold out. Join the priority waitlist for upcoming Hyderabad apartment launches or explore HMDA & DTCP approved open plots and villas."
    >
      <section className="page-hero flats-banner-hero has-hero-controls">
        <HeroControls fallbackTo="/" backLabel="Back" closeLabel="Close and return to Home" />
        <h1>FLATS</h1>
        <p>Thank you for the overwhelming response to our current residential apartment releases across Hyderabad.</p>
      </section>

      <div className="flats-soldout-section">
        <div className="flats-soldout-card">
          <div className="flats-soldout-inner">
            <div className="soldout-pill">SOLD OUT</div>
            <h2 className="soldout-title">Booking Filled</h2>
            <p className="soldout-copy">
              All available units in our current flat offerings have been booked. Contact our Director to join the priority waitlist for upcoming launches, or explore our available HMDA &amp; DTCP approved open plots and independent duplex villas.
            </p>
            <div className="soldout-actions">
              <Link to="/plots" className="soldout-btn-gold">EXPLORE OPEN PLOTS <span aria-hidden="true">→</span></Link>
              <Link to="/villas" className="soldout-btn-navy">VIEW VILLAS <span aria-hidden="true">→</span></Link>
              <Link to="/contact" className="soldout-btn-navy">JOIN WAITLIST <span aria-hidden="true">→</span></Link>
            </div>
          </div>
        </div>
      </div>

      <DarkCta
        title="Looking for Available Properties?"
        subtitle="Join our priority waitlist for upcoming flat launches or tour our approved open plots and villas today."
        secondaryTo="/plots"
        secondaryLabel="Explore Open Plots"
        primaryTo="/contact"
        primaryLabel="Join Waitlist"
      />
    </Layout>
  );
}
