import React, { useEffect, useState } from 'react';

export default function Preloader(): React.JSX.Element | null {
  const [fading, setFading] = useState<boolean>(false);
  const [done, setDone] = useState<boolean>(false);

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => {
      setFading(true);
    }, 3000);

    const removeTimer = window.setTimeout(() => {
      setDone(true);
    }, 3350);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (done) return null;

  return (
    <div
      className={`novera-preloader${fading ? ' is-fading' : ''}`}
      role="status"
      aria-label="Loading Novera True Reality"
    >
      <style>{`
        .novera-preloader {
          position: fixed;
          inset: 0;
          z-index: 9999;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: radial-gradient(circle at 50% 42%, #1d3566 0%, #0d2040 68%, #08152b 100%);
          color: #ffffff;
          opacity: 1;
          transition: opacity 0.35s ease;
          pointer-events: auto;
        }
        .novera-preloader.is-fading {
          opacity: 0;
          pointer-events: none;
        }
        .novera-preloader-inner {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: 0 24px;
          animation: noveraLoaderIn 0.65s cubic-bezier(.22, .61, .36, 1) both;
        }
        .novera-preloader-logo {
          width: clamp(130px, 22vw, 200px);
          height: auto;
          display: block;
          filter: brightness(0) invert(1) drop-shadow(0 10px 28px rgba(0, 0, 0, 0.35));
          margin-bottom: 18px;
          animation: noveraLogoPulse 2s ease-in-out infinite;
        }
        .novera-preloader-brand {
          font-family: "Cormorant Garamond", Georgia, serif;
          font-size: clamp(22px, 3.6vw, 34px);
          font-weight: 600;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: #f4df9e;
          margin: 0 0 16px;
        }
        .novera-preloader-bar {
          width: clamp(140px, 26vw, 220px);
          height: 2px;
          background: rgba(255, 255, 255, 0.16);
          border-radius: 999px;
          overflow: hidden;
        }
        .novera-preloader-fill {
          height: 100%;
          width: 0%;
          background: linear-gradient(90deg, #c9a145, #f4df9e, #c9a145);
          border-radius: 999px;
          animation: noveraBarFill 3s cubic-bezier(.4, 0, .2, 1) forwards;
        }
        @keyframes noveraLoaderIn {
          from { opacity: 0; transform: translateY(10px) scale(0.97); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes noveraLogoPulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.03); }
        }
        @keyframes noveraBarFill {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>
      <div className="novera-preloader-inner">
        <img
          src="/images/novera-logo-transparent.webp"
          alt="Novera True Reality"
          className="novera-preloader-logo"
        />
        <div className="novera-preloader-brand">Novera True Reality</div>
        <div className="novera-preloader-bar" aria-hidden="true">
          <div className="novera-preloader-fill" />
        </div>
      </div>
    </div>
  );
}
