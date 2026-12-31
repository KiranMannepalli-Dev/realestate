import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import HeroControls from '../components/HeroControls';
import DarkCta from '../components/DarkCta';
import { PROJECTS, TRUST_LOGOS } from '../data/projects';

export default function PlotsPage(): React.JSX.Element {
  return (
    <Layout
      bodyClass="plots-bg-page"
      activeSection="/plots"
      title="Open Plots in Hyderabad | HMDA & DTCP Approved — NOVERA TRUE REALITY"
      description="Explore HMDA, DTCP & TG RERA approved open plots in Hyderabad across Bharat Future City, Yacharam, Shadnagar, Kadthal, and Indresham with clear title and spot registration."
    >
      <section className="page-hero plots-banner-hero has-hero-controls">
        <HeroControls fallbackTo="/" backLabel="Back" closeLabel="Close and return to Home" />
        <h1><span className="t-navy">OPEN</span> <span className="t-gold">PLOTS</span></h1>
        <p>Verified HMDA, DTCP &amp; TG RERA approved open plots in Hyderabad&apos;s top growth areas — Future City, Yacharam, Kadthal, Shadnagar, and Indresham. Clear title &amp; spot registration.</p>
      </section>

      <main id="plots-content">
        <div className="trust-strip" aria-label="Approvals and Certifications">
          <div className="trust-track">
            {[0, 1].map((dup) => (
              <React.Fragment key={dup}>
                {TRUST_LOGOS.map((item) => (
                  <div className="trust-item" key={`${dup}-${item.title}`} aria-hidden={dup === 1 || undefined}>
                    <div className="trust-logo">
                      <img src={item.img} alt={dup === 0 ? item.alt : ''} />
                    </div>
                    <div className="trust-text">
                      <strong>{item.title}</strong>
                      <span>{item.sub}</span>
                    </div>
                  </div>
                ))}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="section-head plots-section-head">
          <div className="head-left">
            <h2><span className="t-navy">Our</span> <span className="t-gold">Open Plot</span> <span className="t-navy">Ventures</span></h2>
          </div>
          <div className="head-count"><strong>06</strong> FEATURED PROJECTS</div>
        </div>

        <div className="ventures-grid plots-ventures-grid">
          {PROJECTS.map((p) => (
            <article className="venture-card" key={p.slug}>
              <div className="venture-logo-wrap">
                <img src={p.logo} alt={p.logoAlt} />
              </div>
              <div className="venture-body">
                <span className="venture-tag">{p.tag}</span>
                <h3>{p.shortName}</h3>
                <p className="venture-loc">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
                  </svg>
                  {p.loc}
                </p>
                <div className="venture-meta">
                  {p.metaLines.map((line, i) => (
                    <React.Fragment key={line}>
                      {i > 0 && <br />}
                      {line}
                    </React.Fragment>
                  ))}
                </div>
                <Link to={`/plots/${p.slug}`} className="venture-btn">
                  View Details <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}

          <aside className="dream-promo-card" aria-label="Invest in Your Dream Property">
            <div className="dream-promo-content">
              <h3>Invest in Your<br /><span className="t-gold">Dream Property</span></h3>
              <div className="dream-sub">Secure. Legal. Future Ready.</div>
              <ul className="dream-list">
                <li>
                  <span className="dream-ico">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 10.5L12 3l9 7.5" /><path d="M5 10v10h14V10" /></svg>
                  </span>
                  Premium Locations
                </li>
                <li>
                  <span className="dream-ico">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="M9 12l2 2 4-4" /></svg>
                  </span>
                  Clear Titles
                </li>
                <li>
                  <span className="dream-ico">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" /></svg>
                  </span>
                  High Appreciation
                </li>
              </ul>
              <Link to="/contact" className="dream-cta">CONTACT US <span aria-hidden="true">→</span></Link>
            </div>
          </aside>
        </div>
      </main>

      <DarkCta
        title="Ready to Visit an Open Plot Venture?"
        subtitle={<>Connect directly with <strong>D. Venkatesh</strong>, Director — NOVERA TRUE REALITY for pricing and guided site visits.</>}
        secondaryTo="/villas"
        secondaryLabel="Explore Villas"
        primaryTo="/contact"
        primaryLabel="Contact Us"
      />
    </Layout>
  );
}
