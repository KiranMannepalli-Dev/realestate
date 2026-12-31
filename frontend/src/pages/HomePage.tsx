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
    document.title = 'NOVERA-TRUE REALITY | HMDA & DTCP Open Plots & Villas in Hyderabad';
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
        navigate('/plots', { state: { fromHomeScroll: true } });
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
        <div className="sky-birds" aria-hidden="true">
          {[
            { id: 1, w: 20, h: 10 },
            { id: 2, w: 17, h: 9 },
            { id: 3, w: 15, h: 8 },
            { id: 4, w: 13, h: 7 },
            { id: 5, w: 18, h: 9 },
            { id: 6, w: 14, h: 7 },
            { id: 7, w: 19, h: 10 },
            { id: 8, w: 12, h: 6 },
            { id: 9, w: 16, h: 8 },
            { id: 10, w: 14, h: 7 },
            { id: 11, w: 17, h: 9 },
            { id: 12, w: 13, h: 7 },
            { id: 13, w: 15, h: 8 },
            { id: 14, w: 11, h: 6 },
            { id: 15, w: 16, h: 8 },
          ].map((b) => (
            <div className={`sky-bird bird-${b.id}`} key={b.id}>
              <svg width={b.w} height={b.h} viewBox="0 0 40 20" fill="currentColor">
                <path className="wing-l" d="M20 13 C15 6, 7 4, 1 9 C7 7, 14 9, 20 15 Z" />
                <path className="wing-r" d="M20 13 C25 6, 33 4, 39 9 C33 7, 26 9, 20 15 Z" />
              </svg>
            </div>
          ))}
        </div>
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
