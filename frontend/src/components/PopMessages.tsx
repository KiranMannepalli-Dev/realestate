import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export interface PopMessageItem {
  id: number;
  tag: string;
  title: string;
  text: string;
  to: string;
  cta: string;
}

export const POP_MESSAGES: PopMessageItem[] = [
  {
    id: 1,
    tag: 'Site Visit',
    title: 'Book a Guided Site Visit',
    text: 'Tour our HMDA & DTCP approved Hyderabad layouts directly with D. Venkatesh.',
    to: '/contact',
    cta: 'Book Visit',
  },
  {
    id: 2,
    tag: 'Future City',
    title: 'Elite Future County · Yacharam',
    text: '28-acre DTCP & TG RERA layout near Bharat Future City at ₹16,500/Sq.Yd.',
    to: '/plots/elite-future-county',
    cta: 'View Project',
  },
  {
    id: 3,
    tag: 'HMDA Approved',
    title: 'Vaarahi Suvarna Sampada',
    text: '94 approved plots in Shadnagar Municipal Limits at ₹13,999/Sq.Yd.',
    to: '/plots/suvarna-sampada',
    cta: 'Explore',
  },
  {
    id: 4,
    tag: 'Ready Villa',
    title: 'G+2 Independent Duplex Villa',
    text: '160 Sq.Yds modern duplex in North Hyderabad — ₹1.40 Cr final price.',
    to: '/villas',
    cta: 'See Villa',
  },
  {
    id: 5,
    tag: 'Clear Title',
    title: 'Spot Registration Ready',
    text: 'Every venture is legally vetted with bank loan & spot registration support.',
    to: '/plots',
    cta: 'All Plots',
  },
  {
    id: 6,
    tag: 'Patancheru',
    title: 'Royal Paradise · Indresham',
    text: 'HMDA & RERA approved villa plots in a prime growth corridor at ₹26,999/Sq.Yd.',
    to: '/plots/royal-paradise',
    cta: 'View Details',
  },
  {
    id: 7,
    tag: 'Township',
    title: 'Magadha Integrated Township',
    text: '500+ acres with resort & theme parks along Srisailam Highway, Kadthal.',
    to: '/plots/magadha',
    cta: 'Discover',
  },
  {
    id: 8,
    tag: 'NH-565',
    title: 'Sri Lakshmi Nagar · Yacharam',
    text: 'DTCP & RERA approved highway plots starting at ₹12,999/Sq.Yd.',
    to: '/plots/sri-lakshmi-nagar',
    cta: 'View Layout',
  },
  {
    id: 9,
    tag: 'Waitlist',
    title: 'Flats Priority Waitlist Open',
    text: 'Current apartments sold out! Join the priority list for upcoming launches.',
    to: '/flats',
    cta: 'Join List',
  },
  {
    id: 10,
    tag: 'Direct Line',
    title: 'Speak With Our Director',
    text: 'Call +91 88979 01867 for live plot availability and transparent pricing.',
    to: '/contact',
    cta: 'Contact Now',
  },
];

const SESSION_KEY = 'novera_pop_shown';
const VISIT_INDEX_KEY = 'novera_pop_index';

function getInitialMessageIndex(): number {
  try {
    const raw = window.localStorage.getItem(VISIT_INDEX_KEY);
    const current = raw ? Number(raw) : 0;
    const validIndex = Number.isFinite(current) && current >= 0 ? current % POP_MESSAGES.length : 0;
    window.localStorage.setItem(VISIT_INDEX_KEY, String((validIndex + 1) % POP_MESSAGES.length));
    return validIndex;
  } catch {
    return 0;
  }
}

export default function PopMessages(): React.JSX.Element | null {
  const [index, setIndex] = useState<number>(() => getInitialMessageIndex());
  const [visible, setVisible] = useState<boolean>(false);
  const [dismissed, setDismissed] = useState<boolean>(() => {
    try {
      return window.sessionStorage.getItem(SESSION_KEY) === '1';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (dismissed) return undefined;
    const timer = window.setTimeout(() => {
      setVisible(true);
      try {
        window.sessionStorage.setItem(SESSION_KEY, '1');
      } catch {
        // Ignore storage errors in restricted contexts
      }
    }, 3800);
    return () => window.clearTimeout(timer);
  }, [dismissed]);

  const handleClose = (): void => {
    setVisible(false);
    setDismissed(true);
    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore storage errors
    }
  };

  if (dismissed) return null;

  const item = POP_MESSAGES[index];

  return (
    <aside
      className={`pop-toast${visible ? ' is-open' : ''}`}
      aria-live="polite"
      aria-label="Property Highlight"
    >
      <div className="pop-toast-top">
        <span className="pop-toast-tag">{item.tag}</span>
        <span className="pop-toast-count">{index + 1} / {POP_MESSAGES.length}</span>
        <button
          type="button"
          className="pop-toast-close"
          aria-label="Dismiss notification"
          onClick={handleClose}
        >
          ×
        </button>
      </div>
      <div className="pop-toast-title">{item.title}</div>
      <p className="pop-toast-text">{item.text}</p>
      <div className="pop-toast-foot">
        <Link to={item.to} className="pop-toast-cta" onClick={handleClose}>
          {item.cta} <span aria-hidden="true">→</span>
        </Link>
        <button
          type="button"
          className="pop-toast-next"
          aria-label="Next message"
          onClick={() => setIndex((prev) => (prev + 1) % POP_MESSAGES.length)}
        >
          Next
        </button>
      </div>
    </aside>
  );
}
