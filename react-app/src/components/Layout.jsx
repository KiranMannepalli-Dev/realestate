import React, { useEffect } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import FloatingContact from './FloatingContact';

export default function Layout({ bodyClass = '', activeSection, title, children }) {
  useEffect(() => {
    const link = document.getElementById('route-style');
    if (link && link.getAttribute('href') !== '/styles/pages.css') {
      link.setAttribute('href', '/styles/pages.css');
    }
    document.body.className = bodyClass;
    document.documentElement.className = bodyClass.includes('plots-bg-page') ? 'plots-bg-page' : '';
    if (title) document.title = title;
  }, [bodyClass, title]);

  return (
    <>
      <Navbar activeSection={activeSection} />
      {children}
      <Footer />
      <FloatingContact />
    </>
  );
}
