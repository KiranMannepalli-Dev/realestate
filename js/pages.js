/* ==========================================================================
   NOVERA — TRUE REALITY
   Shared Interactive Script for All Interior Pages
   Handles: Mobile Nav Drawer, Gallery Lightbox Zoom, Contact WhatsApp Form
   ========================================================================== */

(() => {
  'use strict';

  // Mobile Menu Toggle
  const burgerBtn = document.getElementById('burgerBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  if (burgerBtn && mobileMenu) {
    burgerBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
    });
  }

  // Lightbox Zoom Preview
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');
  if (lightbox && lightboxImg && lightboxClose) {
    document.querySelectorAll('.gallery-card').forEach((card) => {
      card.addEventListener('click', () => {
        if (!card.dataset.img) return;
        lightboxImg.src = card.dataset.img;
        lightbox.classList.add('open');
      });
    });

    lightboxClose.addEventListener('click', () => lightbox.classList.remove('open'));
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) lightbox.classList.remove('open');
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        lightbox.classList.remove('open');
        if (mobileMenu) mobileMenu.classList.remove('open');
      }
    });
  } else if (mobileMenu) {
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') mobileMenu.classList.remove('open');
    });
  }

  // Contextual Back (←) & Close (×) Navigation Controls
  const isProjDetail = document.body.classList.contains('proj-light-page');
  const isErrorPage = document.body.classList.contains('error-light-page');
  const fallbackHref = isProjDetail ? 'plots.html' : (isErrorPage ? './index.html' : '../index.html');
  const backLabel = isProjDetail ? 'Back to Plots' : 'Back';
  const closeLabel = isProjDetail ? 'Close and return to Open Plots' : 'Close and return to Home';

  const heroTarget = isErrorPage
    ? document.querySelector('.error-card')
    : document.querySelector(
        '.plots-banner-hero, .flats-banner-hero, .villas-banner-hero, .contact-banner-hero, .about-banner-hero, .proj-hero'
      );

  if (heroTarget && !heroTarget.querySelector('.page-hero-controls')) {
    if (!isErrorPage) heroTarget.classList.add('has-hero-controls');
    const bar = document.createElement('div');
    bar.className = 'page-hero-controls';
    bar.innerHTML =
      `<a href="${fallbackHref}" class="page-back-btn" data-nav-back aria-label="${backLabel}">` +
        `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>` +
        `<span>${backLabel}</span>` +
      `</a>` +
      `<a href="${fallbackHref}" class="page-close-btn" aria-label="${closeLabel}" title="${closeLabel}">` +
        `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>` +
      `</a>`;
    heroTarget.prepend(bar);

    const backBtn = bar.querySelector('[data-nav-back]');
    backBtn.addEventListener('click', (e) => {
      const hasSameSiteReferrer =
        document.referrer &&
        (document.referrer.startsWith(window.location.origin) ||
          (window.location.protocol === 'file:' && document.referrer.startsWith('file:')));
      if (!isProjDetail && window.history.length > 1 && hasSameSiteReferrer) {
        e.preventDefault();
        window.history.back();
      }
    });
  }

  // Contact Page WhatsApp Inquiry Form
  const inquiryForm = document.getElementById('inquiryForm');
  if (inquiryForm) {
    inquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('fName').value.trim();
      const phone = document.getElementById('fPhone').value.trim();
      const project = document.getElementById('fProject').value;
      const msg = document.getElementById('fMsg').value.trim();
      const text =
        `Hello D. Venkatesh (NOVERA - TRUE REALITY),%0A` +
        `Name: ${encodeURIComponent(name)}%0A` +
        `Phone: ${encodeURIComponent(phone)}%0A` +
        `Project: ${encodeURIComponent(project)}` +
        (msg ? `%0AMessage: ${encodeURIComponent(msg)}` : '');
      window.open(`https://wa.me/918897901867?text=${text}`, '_blank', 'noopener,noreferrer');
    });
  }

  // Floating Right-Side Call & WhatsApp Buttons
  if (!document.querySelector('.floating-contact')) {
    const fc = document.createElement('div');
    fc.className = 'floating-contact';
    fc.setAttribute('aria-label', 'Quick Contact');
    fc.innerHTML =
      `<a href="https://wa.me/918897901867?text=Hello%20Novera%20True%20Reality%2C%20I%20would%20like%20to%20know%20more%20about%20your%20properties." target="_blank" rel="noopener noreferrer" class="fc-btn fc-whatsapp" aria-label="WhatsApp Novera True Reality">` +
        `<span class="fc-label">WhatsApp</span>` +
        `<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51-.17-.01-.37-.01-.57-.01-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88zm8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.16-3.49-8.41z"/></svg>` +
      `</a>` +
      `<a href="tel:+918897901867" class="fc-btn fc-call" aria-label="Call Novera True Reality">` +
        `<span class="fc-label">Call Now</span>` +
        `<svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z"/></svg>` +
      `</a>`;
    document.body.appendChild(fc);
  }

  // Smooth Section Entrance Reveal (with safe instant fallback)
  const revealEls = Array.from(
    document.querySelectorAll(
      'main > section, main > div > section, .about-block, .villas-block, .contact-map-card, .flats-soldout-section, .error-card, .site-dark-cta'
    )
  );
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reducedMotion && 'IntersectionObserver' in window && revealEls.length > 0) {
    revealEls.forEach((el) => {
      el.classList.add('section-reveal');
      if (el.getBoundingClientRect().top < window.innerHeight * 0.96) {
        el.classList.add('is-visible');
      }
    });
    const revObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -24px 0px' }
    );
    revealEls.forEach((el) => {
      if (!el.classList.contains('is-visible')) revObs.observe(el);
    });
    setTimeout(() => {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    }, 900);
  }
})();
