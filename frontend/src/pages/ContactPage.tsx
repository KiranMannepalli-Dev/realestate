import React, { useState } from 'react';
import Layout from '../components/Layout';
import HeroControls from '../components/HeroControls';
import DarkCta from '../components/DarkCta';
import { BRAND } from '../data/projects';

interface InquiryResponse {
  ok?: boolean;
  whatsappUrl?: string;
}

export default function ContactPage(): React.JSX.Element {
  const [name, setName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [project, setProject] = useState<string>('Elite Future County (Yacharam)');
  const [msg, setMsg] = useState<string>('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    const fallbackText =
      `Hello D. Venkatesh (NOVERA - TRUE REALITY),%0A` +
      `Name: ${encodeURIComponent(name.trim())}%0A` +
      `Phone: ${encodeURIComponent(phone.trim())}%0A` +
      `Project: ${encodeURIComponent(project)}` +
      (msg.trim() ? `%0AMessage: ${encodeURIComponent(msg.trim())}` : '');
    let targetUrl = `${BRAND.whatsappBase}?text=${fallbackText}`;

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          project,
          message: msg.trim(),
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as InquiryResponse;
        if (data.whatsappUrl) {
          targetUrl = data.whatsappUrl;
        }
      }
    } catch {
      // Fallback gracefully to direct WhatsApp link if backend is offline
    }

    window.open(targetUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <Layout
      bodyClass="contact-light-page"
      activeSection="/contact"
      title="Contact Us & Book Site Visit | Hyderabad — NOVERA TRUE REALITY"
      description="Call or WhatsApp D. Venkatesh at +91 88979 01867 for HMDA & DTCP approved open plots and villas in Hyderabad. Office at Nizampet, Hyderabad - 500090."
    >
      <section className="contact-banner-hero has-hero-controls">
        <HeroControls fallbackTo="/" backLabel="Back" closeLabel="Close and return to Home" />
        <div className="about-hero-inner villas-hero-left">
          <h1>CONTACT US</h1>
          <p>
            Speak directly with our leadership team to schedule guided site visits, request plot availability, or discuss HMDA &amp; DTCP approved open plots and villas across Hyderabad.
          </p>

          <div className="villa-badges-row">
            <a href={`tel:${BRAND.phonePrimaryHref}`} className="villa-badge">
              <span className="vb-ico" aria-hidden="true"><svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z" /></svg></span>
              <div><strong>Direct Call</strong><span>{BRAND.phonePrimary}</span></div>
            </a>
            <a href={`tel:${BRAND.phoneSecondaryHref}`} className="villa-badge">
              <span className="vb-ico" aria-hidden="true"><svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z" /></svg></span>
              <div><strong>Alternate</strong><span>{BRAND.phoneSecondary}</span></div>
            </a>
            <a href={`mailto:${BRAND.email}`} className="villa-badge">
              <span className="vb-ico" aria-hidden="true"><svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" /></svg></span>
              <div><strong>Email</strong><span className="badge-email-full">{BRAND.email}</span><span className="badge-email-short">Email Us</span></div>
            </a>
            <a href="#officeMap" className="villa-badge">
              <span className="vb-ico" aria-hidden="true"><svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" /></svg></span>
              <div><strong>Office</strong><span>Nizampet · 500090</span></div>
            </a>
          </div>
        </div>
      </section>

      <main className="contact-main">
        <div className="contact-cards-grid">
          <div className="contact-panel">
            <div className="cp-header">Founder &amp; Director</div>
            <div className="cp-body">
              <div className="cp-name">{BRAND.director}</div>
              <div className="cp-role">FOUNDER &amp; DIRECTOR — NOVERA TRUE REALITY</div>

              <div className="cp-info-list">
                <div className="cp-info-row">
                  <div className="cp-ico"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z" /></svg></div>
                  <div>
                    <div className="cp-lbl">Contact Numbers</div>
                    <div className="cp-val">
                      <a href={`tel:${BRAND.phonePrimaryHref}`}>{BRAND.phonePrimary}</a><br />
                      <a href={`tel:${BRAND.phoneSecondaryHref}`}>{BRAND.phoneSecondary}</a>
                    </div>
                  </div>
                </div>
                <div className="cp-info-row">
                  <div className="cp-ico"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" /></svg></div>
                  <div>
                    <div className="cp-lbl">Email</div>
                    <div className="cp-val"><a href={`mailto:${BRAND.email}`}>{BRAND.email}</a></div>
                  </div>
                </div>
                <div className="cp-info-row">
                  <div className="cp-ico"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" /></svg></div>
                  <div>
                    <div className="cp-lbl">Office Address</div>
                    <div className="cp-val">
                      404, 5th Floor, Ganesha Towers,<br />
                      Road No. 7, Balaji Nagar Colony,<br />
                      Nizampet, Hyderabad, Telangana – 500090.
                    </div>
                  </div>
                </div>
              </div>

              <div className="cp-actions">
                <a href={`tel:${BRAND.phonePrimaryHref}`} className="villas-btn-gold">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z" /></svg>
                  CALL NOW
                </a>
                <a
                  href={`${BRAND.whatsappBase}?text=Hello%20Novera%20True%20Reality%2C%20I%20would%20like%20to%20schedule%20a%20site%20visit.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cp-btn-outline"
                >
                  WHATSAPP
                </a>
              </div>
            </div>
          </div>

          <div className="contact-panel" id="visitForm">
            <div className="cp-header">
              <div className="cp-header-title">
                <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" /></svg>
                Book a Site Visit
              </div>
              <div className="cp-header-sub">Send your inquiry directly to D. Venkatesh on WhatsApp for quick response and plot availability.</div>
            </div>
            <div className="cp-body">
              <form id="inquiryForm" onSubmit={(e) => { void handleSubmit(e); }}>
                <div className="cp-form-row">
                  <div className="cp-field">
                    <label htmlFor="fName">
                      <span className="lbl-ico" aria-hidden="true"><svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" /></svg></span>
                      Your Name
                    </label>
                    <input id="fName" name="name" type="text" autoComplete="name" placeholder="Enter your full name" value={name} onChange={(e) => setName(e.target.value)} required />
                  </div>
                  <div className="cp-field">
                    <label htmlFor="fPhone">
                      <span className="lbl-ico" aria-hidden="true"><svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z" /></svg></span>
                      Phone Number
                    </label>
                    <input id="fPhone" name="phone" type="tel" inputMode="tel" autoComplete="tel" pattern="[0-9+\-\s()]{10,16}" title="Please enter a valid 10-digit phone number" placeholder="+91 XXXXX XXXXX" value={phone} onChange={(e) => setPhone(e.target.value)} required />
                  </div>
                </div>

                <div className="cp-field">
                  <label htmlFor="fProject">
                    <span className="lbl-ico" aria-hidden="true"><svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M4 4h16v2H4zm2 4h12v12H6zm3 3v2h2v-2zm4 0v2h2v-2zm-4 4v2h2v-2zm4 0v2h2v-2z" /></svg></span>
                    Select Project
                  </label>
                  <select id="fProject" value={project} onChange={(e) => setProject(e.target.value)}>
                    <option value="Elite Future County (Yacharam)">Elite Future County — Bharat Future City @ Yacharam</option>
                    <option value="Vaarahi Suvarna Sampada (Shadnagar)">Vaarahi Suvarna Sampada — Shadnagar</option>
                    <option value="Royal Paradise (Indresham)">Royal Paradise — Indresham</option>
                    <option value="Magadha (Kadthal)">Magadha — Kadthal, Srisailam Highway</option>
                    <option value="Kadthal Open Plots (Maqtha Madaram)">Kadthal Open Plots — Maqtha Madaram</option>
                    <option value="Sri Lakshmi Nagar (Yacharam NH-565)">Sri Lakshmi Nagar — Yacharam NH-565</option>
                    <option value="G+2 Duplex House (160 Sq.Yds)">G+2 Duplex House — 160 Sq.Yds (₹1.40 Cr)</option>
                    <option value="Flats — Priority Waitlist">Flats — Priority Waitlist (Upcoming Launches)</option>
                    <option value="General Inquiry">General Inquiry / Site Visit</option>
                  </select>
                </div>

                <div className="cp-field">
                  <label htmlFor="fMsg">
                    <span className="lbl-ico" aria-hidden="true"><svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" /></svg></span>
                    Message / Preferred Visit Date
                  </label>
                  <textarea id="fMsg" placeholder="Share preferred plot size, budget, or visit date..." value={msg} onChange={(e) => setMsg(e.target.value)} />
                </div>

                <button type="submit" className="villas-btn-gold cp-submit-btn">
                  SEND INQUIRY ON WHATSAPP
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="contact-map-card" id="officeMap">
          <div className="cm-header">
            <div className="cm-head-left">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" style={{ color: '#e0bd62', flexShrink: 0 }} aria-hidden="true">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
              </svg>
              <div>
                <div className="cm-kicker">Office Pin Location</div>
                <div className="cm-addr">{BRAND.officeShort}</div>
              </div>
            </div>
            <a href={BRAND.officeMapUrl} target="_blank" rel="noopener noreferrer" className="villas-btn-gold">
              OPEN IN GOOGLE MAPS
            </a>
          </div>
          <iframe
            src={BRAND.officeMapEmbed}
            title="Novera True Reality Office Location Map"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </main>

      <DarkCta
        title="Ready to Explore Our Projects?"
        subtitle={<>Browse HMDA &amp; DTCP approved open plots or schedule a guided site visit with <strong>D. Venkatesh</strong>.</>}
        mapUrl={BRAND.officeMapUrl}
        secondaryTo="/plots"
        secondaryLabel="Open Plots"
        primaryHref={`tel:${BRAND.phonePrimaryHref}`}
        primaryLabel="Call Now"
        primaryIcon="phone"
      />
    </Layout>
  );
}
