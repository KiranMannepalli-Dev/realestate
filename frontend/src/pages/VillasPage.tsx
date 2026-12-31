import React from 'react';
import Layout from '../components/Layout';
import HeroControls from '../components/HeroControls';
import DarkCta from '../components/DarkCta';
import { BRAND } from '../data/projects';

const HIGHLIGHTS: readonly string[] = [
  'Modern contemporary facade with vertical architectural grooves',
  'Covered upper-level balcony sit-out & framed box windows',
  'Spacious ground-floor living hall with internal staircase',
  'Well-lit, cross-ventilated bedrooms and interior spaces',
  'Concealed electrical conduits & plastering work completed',
  'Part of a growing neighborhood of independent duplex houses',
];

export default function VillasPage(): React.JSX.Element {
  return (
    <Layout
      bodyClass="villas-light-page"
      activeSection="/villas"
      title="G+2 Duplex House for Sale in North Hyderabad | ₹1.40 Cr — NOVERA"
      description="Independent G+2 Duplex Villa for sale on 160 Sq. Yards in North Hyderabad at ₹1.40 Cr. Modern elevation, spacious rooms, and direct site visit."
    >
      <section className="villas-banner-hero has-hero-controls">
        <HeroControls fallbackTo="/" backLabel="Back" closeLabel="Close and return to Home" />
        <div className="villas-hero-inner">
          <div className="villas-hero-left">
            <h1>G+2 DUPLEX HOUSE</h1>
            <p>
              Brand-new independent G+2 duplex villa built on a 160 Sq. Yard plot in North Hyderabad. Includes modern front elevation, covered balcony sit-out, internal staircase, bright spacious rooms, and completed concealed electrical wiring.
            </p>
            <div className="villa-badges-row">
              <div className="villa-badge">
                <span className="vb-ico" aria-hidden="true"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" /><line x1="3" y1="9" x2="21" y2="9" /><line x1="9" y1="21" x2="9" y2="9" /></svg></span>
                <div><strong>Plot Area</strong><span>160 Sq. Yards</span></div>
              </div>
              <div className="villa-badge">
                <span className="vb-ico" aria-hidden="true"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 2 7 12 12 22 7 12 2" /><polyline points="2 17 12 22 22 17" /><polyline points="2 12 12 17 22 12" /></svg></span>
                <div><strong>Configuration</strong><span>G+2 Duplex House</span></div>
              </div>
              <div className="villa-badge">
                <span className="vb-ico" aria-hidden="true"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 10.5L12 3l9 7.5" /><path d="M5 10v10h14V10" /></svg></span>
                <div><strong>Status</strong><span>Under Construction</span></div>
              </div>
              <div className="villa-badge">
                <span className="vb-ico" aria-hidden="true"><svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" /></svg></span>
                <div><strong>Location</strong><span>North Hyderabad</span></div>
              </div>
            </div>
          </div>

          <div className="villa-price-card">
            <div className="vp-price">₹1.40 Cr</div>
            <div className="vp-unit">Our Final Price</div>
            <ul className="vp-meta">
              <li>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5" /><path d="M5 10v10h14V10" /></svg>
                <span><strong>Property Type:</strong> Independent G+2 Duplex House</span>
              </li>
              <li>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2" /><line x1="3" y1="9" x2="21" y2="9" /></svg>
                <span><strong>Plot Size:</strong> 160 Sq. Yards</span>
              </li>
              <li>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" /></svg>
                <span><strong>Location:</strong> North Hyderabad (View Map Below)</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <main className="villas-main">
        <section className="villas-block">
          <div className="villas-head">
            <h2>Video Tour &amp; Key Specifications</h2>
          </div>
          <div className="villas-detail-grid">
            <div className="villas-video-card">
              <div className="villas-video-stage">
                <video controls preload="metadata" playsInline>
                  <source src="/videos/WhatsApp Video 2026-12-27 at 7.14.38 PM.mp4" type="video/mp4" />
                  Your browser does not support HTML5 video.
                </video>
              </div>
              <div className="villas-video-cap">
                <strong>Site Walkthrough</strong>
                <span>Exterior Elevation, Ground Floor Hall, Staircase &amp; Rooms</span>
              </div>
            </div>

            <div className="villas-specs-col">
              <div className="villas-specs-grid">
                <div className="v-spec-box">
                  <span className="vs-ico" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" /><line x1="3" y1="9" x2="21" y2="9" /><line x1="9" y1="21" x2="9" y2="9" /></svg></span>
                  <div><div className="vs-k">Plot Area</div><div className="vs-v">160 Sq.Yds</div></div>
                </div>
                <div className="v-spec-box">
                  <span className="vs-ico" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 2 7 12 12 22 7 12 2" /><polyline points="2 17 12 22 22 17" /><polyline points="2 12 12 17 22 12" /></svg></span>
                  <div><div className="vs-k">Floors</div><div className="vs-v">G+2 Duplex</div></div>
                </div>
                <div className="v-spec-box">
                  <span className="vs-ico" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 3h12M6 8h12M6 13l8.5 8M6 13h3a4 4 0 0 0 0-8" /></svg></span>
                  <div><div className="vs-k">Final Price</div><div className="vs-v">₹1.40 Cr</div></div>
                </div>
                <div className="v-spec-box">
                  <span className="vs-ico" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 10.5L12 3l9 7.5" /><path d="M5 10v10h14V10" /></svg></span>
                  <div><div className="vs-k">Category</div><div className="vs-v">Independent Villa</div></div>
                </div>
              </div>

              <div className="villas-highlights-card">
                <div className="vh-header">Observed Construction Highlights</div>
                <ul className="vh-list">
                  {HIGHLIGHTS.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="villas-block">
          <div className="villas-map-head">
            <h2>North Hyderabad</h2>
            <a href={BRAND.villaMapUrl} target="_blank" rel="noopener noreferrer" className="villas-btn-gold">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
              </svg>
              OPEN IN GOOGLE MAPS
            </a>
          </div>
          <div className="villas-map-frame">
            <iframe
              src={BRAND.villaMapEmbed}
              title="G+2 Duplex House Exact Pin Location Map"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </section>
      </main>

      <DarkCta
        id="book"
        title="Interested in this G+2 Duplex House?"
        subtitle={<>Schedule a site visit with <strong>Novera True Reality</strong> to inspect the property in person.</>}
        mapUrl={BRAND.villaMapUrl}
        secondaryTo="/plots"
        secondaryLabel="Open Plots"
        primaryTo="/contact"
        primaryLabel="Contact Us"
      />
    </Layout>
  );
}
