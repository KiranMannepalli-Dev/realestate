import React, { useEffect, useLayoutEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import FloatingContact from '../components/FloatingContact';
import { TRUST_LOGOS } from '../data/projects';
import { initHomeScroll } from '../lib/initHomeScroll';
import { activateRouteStyle, isRouteStyleReady } from '../lib/routeStyle';

export default function HomePage(): React.JSX.Element {
  const navigate = useNavigate();
  const [leaving, setLeaving] = useState<boolean>(false);
  const [styleReady, setStyleReady] = useState<boolean>(() => isRouteStyleReady('home'));

  useLayoutEffect(() => {
    document.title = 'NOVERA — TRUE REALITY | HMDA & DTCP Open Plots & Villas in Hyderabad';
    const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (meta) {
      meta.content =
        'Buy verified HMDA, DTCP & TG RERA approved open plots and independent G+2 duplex villas in Hyderabad with clear title and spot registration.';
    }
    document.body.className = '';
    document.documentElement.className = '';
    return activateRouteStyle('home', () => setStyleReady(true));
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

  const rootStyle: React.CSSProperties | undefined = !styleReady
    ? { opacity: 0, visibility: 'hidden' }
    : leaving
      ? { opacity: 0, transition: 'opacity 0.09s ease' }
      : undefined;

  return (
    <div
      className="home-route-root"
      style={rootStyle}
    >
      <div id="stage">
        <div className="layer" data-k={0}>
          <img alt="Hyderabad Real Estate — NOVERA TRUE REALITY" />
        </div>
        <div id="shade" />
        <div id="heroCity" className="ld">HYDERABAD</div>
      </div>

      <div id="ui">
        <nav className="main ld">
          <Link to="/" className="brand" aria-label="Novera True Reality">
            <img src="/images/novera-logo-transparent.webp" alt="Novera True Reality" />
          </Link>
        </nav>

        <div className="scroll-hint" aria-hidden="true">
          <svg className="sh-chev sh-c1" viewBox="0 0 40 24" fill="currentColor">
            <polygon points="4,2 20,14 36,2 36,11 20,23 4,11" />
          </svg>
          <svg className="sh-chev sh-c2" viewBox="0 0 40 24" fill="currentColor">
            <polygon points="4,2 20,14 36,2 36,11 20,23 4,11" />
          </svg>
          <svg className="sh-chev sh-c3" viewBox="0 0 40 24" fill="currentColor">
            <polygon points="9,2 20,11 31,2 31,9 20,18 9,9" />
          </svg>
        </div>

        <div id="heroTrust" aria-label="Approvals and Certifications">
          {TRUST_LOGOS.map((item) => (
            <img key={item.title} src={item.img} alt={item.alt} />
          ))}
        </div>
      </div>

      <div id="scroller" />
      <FloatingContact />
    </div>
  );
}
