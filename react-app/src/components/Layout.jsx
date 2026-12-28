import React, { useEffect, useLayoutEffect } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import FloatingContact from './FloatingContact';
import { activateRouteStyle } from '../lib/routeStyle';

export default function Layout({ bodyClass = '', activeSection, title, children }) {
  useLayoutEffect(() => {
    activateRouteStyle('pages');
    document.body.className = bodyClass;
    document.documentElement.className = bodyClass.includes('plots-bg-page') ? 'plots-bg-page' : '';
    if (title) document.title = title;
  }, [bodyClass, title]);

  // Smooth, non-overlapping section reveal observer with safe instant fallback
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll(
        'main > section, main > div > section, .about-block, .villas-block, .contact-map-card, .flats-soldout-section, .error-card, .site-dark-cta'
      )
    );
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window) || sections.length === 0) {
      sections.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }

    sections.forEach((el) => {
      const rect = el.getBoundingClientRect();
      el.classList.add('section-reveal');
      if (rect.top < window.innerHeight * 0.96) {
        el.classList.add('is-visible');
      }
    });

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -24px 0px' }
    );

    sections.forEach((el) => {
      if (!el.classList.contains('is-visible')) obs.observe(el);
    });

    const safety = setTimeout(() => {
      sections.forEach((el) => el.classList.add('is-visible'));
    }, 900);

    return () => {
      clearTimeout(safety);
      obs.disconnect();
    };
  }, [bodyClass, title]);

  return (
    <div className="page-transition-stage">
      <Navbar activeSection={activeSection} />
      {children}
      <Footer />
      <FloatingContact />
    </div>
  );
}
