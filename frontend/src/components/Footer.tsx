import React from 'react';
import { Link } from 'react-router-dom';
import { BRAND, PROJECTS } from '../data/projects';

export default function Footer(): React.JSX.Element {
  return (
    <footer className="site-footer">
      <svg className="footer-wave" viewBox="0 0 1440 110" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="goldWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#c9a145" />
            <stop offset="50%" stopColor="#e5c874" />
            <stop offset="100%" stopColor="#a57d24" />
          </linearGradient>
        </defs>
        <path d="M0,74 C240,12 520,24 820,48 C1080,68 1280,44 1440,8 L1440,110 L0,110 Z" fill="url(#goldWaveGrad)" />
        <path d="M0,88 C260,18 540,38 860,64 C1120,84 1300,66 1440,42 L1440,110 L0,110 Z" fill="#0d2040" />
      </svg>

      <div className="footer-inner">
        <div className="footer-brand">
          <img src="/images/novera-logo-transparent.webp" alt="Novera True Reality" />
          <p>
            <strong>NOVERA — TRUE REALITY</strong>
            <br />
            Trusted Hyderabad real estate advisors for HMDA, DTCP &amp; TG RERA approved open plots and independent duplex villas.
          </p>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/plots">Open Plots</Link></li>
            <li><Link to="/flats">Flats</Link></li>
            <li><Link to="/villas">Villas</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Featured Projects</h4>
          <ul>
            {PROJECTS.map((p) => (
              <li key={p.slug}>
                <Link to={`/plots/${p.slug}`}>{p.shortName}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>Contact Details</h4>
          <div className="contact-line">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
            </svg>
            <span><strong>{BRAND.director}</strong> — {BRAND.designation}</span>
          </div>
          <div className="contact-line">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z" />
            </svg>
            <span>
              <a href={`tel:${BRAND.phonePrimaryHref}`}>{BRAND.phonePrimary}</a> &nbsp;|&nbsp;{' '}
              <a href={`tel:${BRAND.phoneSecondaryHref}`}>{BRAND.phoneSecondary}</a>
            </span>
          </div>
          <div className="contact-line">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
            </svg>
            <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
          </div>
          <div className="contact-line">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
            </svg>
            <span>
              404, 5th Floor, Ganesha Towers, Road No. 7,<br />
              Balaji Nagar Colony, Nizampet, Hyderabad,<br />
              Telangana – 500090.
            </span>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 NOVERA — TRUE REALITY. HYDERABAD, TELANGANA. ALL RIGHTS RESERVED.</span>
        <div className="footer-socials" aria-label="Social Media">
          <a href={BRAND.whatsappBase} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
          </a>
          <a href={BRAND.whatsappBase} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>
          </a>
          <a href={BRAND.whatsappBase} target="_blank" rel="noopener noreferrer" aria-label="YouTube">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" /></svg>
          </a>
          <a href={BRAND.whatsappBase} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" /><circle cx="4" cy="4" r="2" /></svg>
          </a>
        </div>
      </div>

      <div className="footer-skyline-wrap" aria-hidden="true">
        <div className="footer-wordmark">NOVERA</div>
        <svg className="footer-skyline-svg" viewBox="0 0 1440 180" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <pattern id="skyWinA" width="8" height="10" patternUnits="userSpaceOnUse">
              <rect x="2" y="2" width="2.5" height="4" fill="#9fb9e8" opacity=".42" />
            </pattern>
            <pattern id="skyWinB" width="6" height="8" patternUnits="userSpaceOnUse">
              <rect x="1.5" y="2" width="2" height="3" fill="#c2d6f8" opacity=".36" />
              <rect x="4" y="4" width="1.2" height="2" fill="#9fb9e8" opacity=".2" />
            </pattern>
          </defs>
          <path d="M0,180 L0,132 L42,132 L42,102 L72,102 L72,126 L112,126 L112,88 L156,88 L156,120 L198,120 L198,74 L240,74 L240,126 L288,126 L288,112 L334,112 L334,142 L390,142 L390,126 L448,126 L448,148 L520,148 L520,132 L590,132 L590,152 L670,152 L670,136 L740,136 L740,118 L792,118 L792,144 L860,144 L860,122 L928,122 L928,96 L978,96 L978,132 L1044,132 L1044,104 L1106,104 L1106,138 L1164,138 L1164,92 L1222,92 L1222,128 L1288,128 L1288,82 L1346,82 L1346,120 L1404,120 L1404,98 L1440,98 L1440,180 Z" fill="#172d58" opacity=".78" />
          <g fill="#0c1b38">
            <rect x="0" y="138" width="24" height="42" /><rect x="18" y="42" width="38" height="138" />
            <rect x="28" y="28" width="18" height="14" /><rect x="36" y="10" width="2" height="18" />
            <rect x="64" y="116" width="34" height="64" /><rect x="106" y="64" width="32" height="116" />
            <rect x="114" y="48" width="16" height="16" /><rect x="144" y="128" width="26" height="52" />
            <rect x="176" y="34" width="54" height="146" /><rect x="186" y="22" width="34" height="12" />
            <rect x="202" y="6" width="2.5" height="16" /><rect x="240" y="124" width="28" height="56" />
            <rect x="274" y="88" width="44" height="92" /><rect x="326" y="132" width="24" height="48" />
            <rect x="356" y="72" width="38" height="108" /><rect x="368" y="56" width="14" height="16" />
            <rect x="400" y="118" width="32" height="62" /><rect x="440" y="140" width="22" height="40" />
            <rect x="468" y="106" width="30" height="74" /><rect x="506" y="136" width="26" height="44" />
            <rect x="538" y="124" width="20" height="56" /><rect x="564" y="62" width="26" height="118" />
            <rect x="571" y="44" width="12" height="18" /><rect x="576" y="20" width="2" height="24" />
            <rect x="598" y="134" width="28" height="46" /><rect x="632" y="146" width="26" height="34" />
            <rect x="664" y="130" width="24" height="50" /><rect x="694" y="142" width="32" height="38" />
            <rect x="732" y="122" width="28" height="58" /><rect x="768" y="140" width="22" height="40" />
            <rect x="796" y="132" width="34" height="48" /><rect x="836" y="118" width="24" height="62" />
            <rect x="866" y="144" width="26" height="36" /><rect x="898" y="128" width="20" height="52" />
            <rect x="926" y="112" width="28" height="68" /><rect x="960" y="136" width="26" height="44" />
            <rect x="992" y="124" width="32" height="56" /><rect x="1030" y="140" width="22" height="40" />
            <rect x="1058" y="88" width="36" height="92" /><rect x="1068" y="72" width="16" height="16" />
            <rect x="1102" y="128" width="28" height="52" /><rect x="1136" y="54" width="46" height="126" />
            <rect x="1146" y="38" width="26" height="16" /><rect x="1158" y="16" width="2" height="22" />
            <rect x="1190" y="118" width="30" height="62" /><rect x="1226" y="134" width="24" height="46" />
            <rect x="1256" y="68" width="42" height="112" /><rect x="1268" y="52" width="18" height="16" />
            <rect x="1306" y="116" width="28" height="64" /><rect x="1342" y="40" width="52" height="140" />
            <rect x="1352" y="24" width="32" height="16" /><rect x="1367" y="4" width="2.5" height="20" />
            <rect x="1402" y="96" width="38" height="84" />
          </g>
          <g>
            <rect x="22" y="48" width="30" height="126" fill="url(#skyWinA)" />
            <rect x="110" y="70" width="24" height="104" fill="url(#skyWinB)" />
            <rect x="182" y="42" width="42" height="132" fill="url(#skyWinA)" />
            <rect x="280" y="94" width="32" height="80" fill="url(#skyWinB)" />
            <rect x="362" y="78" width="26" height="96" fill="url(#skyWinA)" />
            <rect x="568" y="68" width="18" height="106" fill="url(#skyWinB)" />
            <rect x="1064" y="94" width="24" height="80" fill="url(#skyWinB)" />
            <rect x="1142" y="62" width="34" height="112" fill="url(#skyWinA)" />
            <rect x="1262" y="76" width="30" height="98" fill="url(#skyWinB)" />
            <rect x="1348" y="48" width="40" height="126" fill="url(#skyWinA)" />
            <rect x="1408" y="102" width="26" height="72" fill="url(#skyWinB)" />
          </g>
          <path d="M976,180 L982,78 L985,180 Z M986,180 L991,92 L994,180 Z" fill="#0b1833" />
          <rect x="0" y="172" width="1440" height="8" fill="#0b1833" />
        </svg>
      </div>
    </footer>
  );
}
