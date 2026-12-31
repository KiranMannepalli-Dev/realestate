import type { ReactNode } from 'react';
import { useEffect, useLayoutEffect, useState } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import FloatingContact from './FloatingContact';
import { activateRouteStyle, isRouteStyleReady } from '../lib/routeStyle';

export interface LayoutProps {
  bodyClass?: string;
  activeSection?: string;
  title?: string;
  description?: string;
  children: ReactNode;
}

export default function Layout({ bodyClass = '', activeSection, title, description, children }: LayoutProps) {
  const [styleReady, setStyleReady] = useState<boolean>(() => isRouteStyleReady('pages'));

  useLayoutEffect(() => {
    document.body.className = bodyClass;
    document.documentElement.className = bodyClass.includes('plots-bg-page') ? 'plots-bg-page' : '';
    if (title) document.title = title;
    if (description) {
      const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
      if (meta) meta.content = description;
    }
    return activateRouteStyle('pages', () => setStyleReady(true));
  }, [bodyClass, title, description]);

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>(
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

    const safety = window.setTimeout(() => {
      sections.forEach((el) => el.classList.add('is-visible'));
    }, 900);

    return () => {
      window.clearTimeout(safety);
      obs.disconnect();
    };
  }, [bodyClass, title]);

  return (
    <>
      <div
        className="page-transition-stage"
        style={styleReady ? undefined : { opacity: 0, visibility: 'hidden' }}
      >
        <Navbar activeSection={activeSection} />
        {children}
        <Footer />
      </div>
      <FloatingContact />
    </>
  );
}
