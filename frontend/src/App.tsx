import React, { useLayoutEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import HomePage from './pages/HomePage';
import PlotsPage from './pages/PlotsPage';
import FlatsPage from './pages/FlatsPage';
import VillasPage from './pages/VillasPage';
import ContactPage from './pages/ContactPage';
import AboutPage from './pages/AboutPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import NotFoundPage from './pages/NotFoundPage';
import PopMessages from './components/PopMessages';
import Preloader from './components/Preloader';

function ScrollManager(): null {
  const { pathname, hash, state } = useLocation();
  useLayoutEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });

    const navState = state as { fromHomeScroll?: boolean } | null;
    if (!navState?.fromHomeScroll) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const stopInertia = (e: Event): void => {
      e.preventDefault();
      window.scrollTo(0, 0);
    };
    window.addEventListener('wheel', stopInertia, { passive: false });
    window.addEventListener('touchmove', stopInertia, { passive: false });

    const timer = window.setTimeout(() => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('wheel', stopInertia);
      window.removeEventListener('touchmove', stopInertia);
      window.scrollTo(0, 0);
    }, 650);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('wheel', stopInertia);
      window.removeEventListener('touchmove', stopInertia);
    };
  }, [pathname, hash, state]);
  return null;
}

function AnimatedRoutes(): React.JSX.Element {
  const location = useLocation();
  return (
    <Routes location={location} key={location.pathname}>
      <Route path="/" element={<HomePage />} />
      <Route path="/plots" element={<PlotsPage />} />
      <Route path="/plots/:slug" element={<ProjectDetailPage />} />
      <Route path="/flats" element={<FlatsPage />} />
      <Route path="/villas" element={<VillasPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/404" element={<NotFoundPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

if (typeof window !== 'undefined' && window.location.pathname !== '/') {
  window.history.replaceState(null, '', '/');
}

export default function App(): React.JSX.Element {
  return (
    <BrowserRouter>
      <Preloader />
      <ScrollManager />
      <AnimatedRoutes />
      <PopMessages />
    </BrowserRouter>
  );
}
