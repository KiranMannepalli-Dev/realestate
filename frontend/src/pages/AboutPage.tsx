import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import HeroControls from '../components/HeroControls';
import DarkCta from '../components/DarkCta';
import { BRAND } from '../data/projects';

interface ShowcaseCard {
  to: string;
  img: string;
  alt: string;
  topLeft: string;
  topRight: string;
  title: string;
  loc: string;
}

interface PromiseCard {
  title: string;
  desc: string;
  icon: React.ReactNode;
}

const SHOWCASE: ShowcaseCard[] = [
  {
    to: '/plots/elite-future-county',
    img: '/images/Elite Future County Skyline Logo.png',
    alt: 'Elite Future County Logo',
    topLeft: 'DTCP & TG RERA Approved',
    topRight: '28 ACRES',
    title: 'Elite Future County',
    loc: 'Yacharam · Bharat Future City',
  },
  {
    to: '/plots/suvarna-sampada',
    img: '/images/Elegant Suvarna Sampada Real Estate Logo.png',
    alt: 'Vaarahi Suvarna Sampada Logo',
    topLeft: 'HMDA Approved Layout',
    topRight: '94 PLOTS',
    title: 'Vaarahi Suvarna Sampada',
    loc: 'Shadnagar Town (Municipal Limits)',
  },
  {
    to: '/plots/magadha',
    img: '/images/Maqadha Elephant Landscape Logo.png',
    alt: 'Magadha Integrated Township Logo',
    topLeft: 'Luxury Villa Plots',
    topRight: 'TOWNSHIP',
    title: 'Magadha',
    loc: 'Kadthal · Srisailam Highway',
  },
];

const PROMISES: PromiseCard[] = [
  {
    title: 'Approved Layouts',
    desc: 'We focus strictly on HMDA, DTCP, and TG RERA approved ventures with transparent documentation.',
    icon: <path d="M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3zm-1.06 13.54L7.4 12l1.41-1.41 2.12 2.12 4.24-4.24 1.41 1.41-5.64 5.66z" />,
  },
  {
    title: 'Clear Title',
    desc: 'Every property is vetted for clear legal title and smooth spot registration readiness.',
    icon: <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm-1 7V3.5L18.5 9H13zM8 13h8v1.8H8V13zm0 3.5h5v1.8H8v-1.8z" />,
  },
  {
    title: 'Prime Corridors',
    desc: 'Curated locations near ORR, RRR, NH-44, NH-565, Bharat Future City, and RGIA.',
    icon: <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />,
  },
  {
    title: 'Personal Guidance',
    desc: 'Direct site-visit assistance and honest pricing guidance from start to registration.',
    icon: <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />,
  },
];

export default function AboutPage(): React.JSX.Element {
  return (
    <Layout
      bodyClass="about-light-page"
      activeSection="/about"
      title="About Us | Trusted Hyderabad Real Estate — NOVERA TRUE REALITY"
      description="Know about NOVERA — TRUE REALITY led by D. Venkatesh in Nizampet, Hyderabad. Trusted guidance for HMDA & DTCP approved open plots and independent duplex villas."
    >
      <section className="about-banner-hero has-hero-controls">
        <HeroControls fallbackTo="/" backLabel="Back" closeLabel="Close and return to Home" />
        <div className="about-hero-inner villas-hero-left">
          <h1>ABOUT US</h1>
          <p>
            NOVERA — TRUE REALITY is a trusted Hyderabad real estate company helping families and investors buy verified HMDA, DTCP, and TG RERA approved open plots and independent duplex villas. Every project is checked for 100% clear title, good roads, and strong future value across Future City, Yacharam, Kadthal, Shadnagar, and Indresham.
          </p>
          <div className="villa-badges-row">
            <div className="villa-badge">
              <span className="vb-ico" aria-hidden="true"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /></svg></span>
              <div><strong>Founder &amp; Director</strong><span>D. Venkatesh</span></div>
            </div>
            <div className="villa-badge">
              <span className="vb-ico" aria-hidden="true"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3" /></svg></span>
              <div><strong>Focus</strong><span>Plots · Flats · Villas</span></div>
            </div>
            <div className="villa-badge">
              <span className="vb-ico" aria-hidden="true"><svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" /></svg></span>
              <div><strong>Location</strong><span>Nizampet, Hyderabad</span></div>
            </div>
            <div className="villa-badge">
              <span className="vb-ico" aria-hidden="true"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><polyline points="9 12 11 14 15 10" /></svg></span>
              <div><strong>Trusted</strong><span>HMDA | DTCP | TG RERA</span></div>
            </div>
          </div>
        </div>
      </section>

      <main className="about-main">
        <section className="about-block">
          <div className="about-founder-card">
            <div className="about-founder-photo">
              <img src="/images/Venkatesh.png" alt="D. Venkatesh — Founder & Director, NOVERA TRUE REALITY" />
            </div>
            <div className="about-founder-info">
              <span className="about-founder-pill">Founder &amp; Director</span>
              <h2>D. Venkatesh</h2>
              <div className="af-company">NOVERA — TRUE REALITY</div>
              <div className="af-loc">Nizampet, Hyderabad · Telangana</div>
              <p>
                Leading <strong>NOVERA — TRUE REALITY</strong> in Hyderabad with a focus on verified HMDA, DTCP &amp; TG RERA approved open plots, independent duplex villas, and warm, transparent client relationships from site visit to registration.
              </p>
              <div className="af-tags" style={{ marginBottom: 0 }}>
                <span>HMDA &amp; DTCP Ventures</span>
                <span>Clear Title Guidance</span>
                <span>Plots, Flats &amp; Villas</span>
              </div>
            </div>
          </div>
        </section>

        <section className="about-block">
          <div className="villas-map-head">
            <h2>Built Around Tomorrow&apos;s Corridors</h2>
            <a href={BRAND.officeMapUrl} target="_blank" rel="noopener noreferrer" className="villas-btn-gold">
              Open in Google Maps
            </a>
          </div>
          <div className="about-showcase-grid">
            {SHOWCASE.map((card) => (
              <Link key={card.to} to={card.to} className="about-show-card">
                <img src={card.img} alt={card.alt} />
                <div className="asc-body">
                  <div className="asc-top">
                    <span>{card.topLeft}</span>
                    <em>{card.topRight}</em>
                  </div>
                  <div className="asc-proj">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
                    </svg>
                    <div>
                      <strong>{card.title}</strong>
                      <small>{card.loc}</small>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="about-block">
          <div className="villas-head">
            <h2>Our Core Promise</h2>
          </div>
          <div className="about-promise-grid">
            {PROMISES.map((p) => (
              <div className="ap-card" key={p.title}>
                <div className="ap-top">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{p.icon}</svg>
                  <h3>{p.title}</h3>
                </div>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <DarkCta
        title="Ready to Visit a Site?"
        subtitle={<>Connect directly with <strong>D. Venkatesh</strong>, Director — NOVERA TRUE REALITY.</>}
        secondaryTo="/plots"
        secondaryLabel="Explore Plots"
        primaryTo="/contact"
        primaryLabel="Contact Us"
      />
    </Layout>
  );
}
