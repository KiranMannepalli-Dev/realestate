import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import Layout from '../components/Layout';
import HeroControls from '../components/HeroControls';
import DarkCta from '../components/DarkCta';
import Lightbox from '../components/Lightbox';
import NotFoundPage from './NotFoundPage';
import { PROJECTS } from '../data/projects';

interface ZoomState {
  src: string;
  alt: string;
}

export default function ProjectDetailPage(): React.JSX.Element {
  const { slug } = useParams<{ slug: string }>();
  const [zoom, setZoom] = useState<ZoomState | null>(null);
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) return <NotFoundPage />;

  return (
    <Layout
      bodyClass={`proj-light-page ${project.heroClass}`.trim()}
      activeSection="/plots"
      title={project.pageTitle}
      description={project.desc}
    >
      <div className="wrap">
        <section className="proj-hero has-hero-controls">
          <HeroControls fallbackTo="/plots" backLabel="Back to Plots" closeLabel="Close and return to Open Plots" isProject />
          <div>
            <h1>{project.title}</h1>
            {project.tagline && <div className="tagline">{project.tagline}</div>}
            <p className="desc">{project.desc}</p>
            <div className="badges">
              {project.badges.map((b) => (
                <div className="badge" key={b.k}>
                  <strong>{b.k}</strong>
                  {b.v}
                </div>
              ))}
            </div>
          </div>

          {project.heroPriceCard ? (
            <div className="price-card">
              <div className="strike">{project.heroPriceCard.strike}</div>
              <div className="final">{project.heroPriceCard.final}</div>
              <div className="unit">{project.heroPriceCard.unit}</div>
              <div className="lp">
                {project.heroPriceCard.lines.map((line, i) => (
                  <React.Fragment key={line}>
                    {i > 0 && <br />}
                    {line}
                  </React.Fragment>
                ))}
              </div>
            </div>
          ) : (
            <div className="hero-logo-card">
              <img src={project.logo} alt={project.logoAlt} />
            </div>
          )}
        </section>

        {project.priceCard && project.pdfCard && (
          <section className="block">
            <div className="block-head"><h2>{project.statsTitle}</h2></div>
            <div className="two-col">
              <div className="price-card">
                <div className="strike">{project.priceCard.strike}</div>
                <div className="final">{project.priceCard.final}</div>
                <div className="unit">{project.priceCard.unit}</div>
                <div className="note">{project.priceCard.note}</div>
              </div>
              <div className="pdf-card">
                <div>
                  <h3>{project.pdfCard.title}</h3>
                  <p>{project.pdfCard.desc}</p>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                  <a href={project.pdfCard.href} target="_blank" rel="noopener noreferrer" className="book">
                    OPEN OFFICIAL PDF
                  </a>
                </div>
                <div className="office-box">
                  <strong>Corporate Office:</strong> {project.pdfCard.office}
                </div>
              </div>
            </div>
            {project.stats && (
              <div className="stats-row">
                {project.stats.map((s) => (
                  <div className="stat-card" key={s.t}>
                    <div className="n">{s.n}</div>
                    {s.pct && <div className="pct">{s.pct}</div>}
                    <div className="t">{s.t}</div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {project.rateRows && (
          <section className="block">
            <div className="block-head"><h2>{project.rateSectionTitle}</h2></div>
            <div className={project.rateImage ? 'rate-grid' : 'two-col'}>
              <div>
                <div className="rate-table">
                  {project.rateRows.map((r) => (
                    <div className={`rate-row${r.featured ? ' featured' : ''}`} key={r.lbl}>
                      <span className="lbl">{r.lbl}</span>
                      <span className="val">{r.val}</span>
                    </div>
                  ))}
                </div>
                {project.rateNotes && (
                  <div className="rate-notes">
                    <h4>Additional Charges &amp; Notes</h4>
                    <ul>{project.rateNotes.map((n) => <li key={n}>{n}</li>)}</ul>
                  </div>
                )}
                {project.rateNote && <div className="rate-note">{project.rateNote}</div>}
                {project.officeBox && (
                  <div className="office-box">
                    <strong>Corporate Office:</strong> {project.officeBox}
                  </div>
                )}
              </div>

              {project.rateImage && (
                <div
                  className="gallery-card"
                  onClick={() => project.rateImage && setZoom({ src: project.rateImage.src, alt: project.rateImage.alt })}
                >
                  <img src={project.rateImage.src} alt={project.rateImage.alt} />
                  <div className="gallery-cap">{project.rateImage.cap} <span>Click to Zoom</span></div>
                </div>
              )}

              {project.sideList && (
                <div className="list-box">
                  <h3>{project.sideList.title}</h3>
                  <ul className="feat-list">{project.sideList.items.map((item) => <li key={item}>{item}</li>)}</ul>
                </div>
              )}
            </div>

            {project.stats && !project.priceCard && (
              <div className="stats-row">
                {project.stats.map((s) => (
                  <div className="stat-card" key={s.t}>
                    <div className="n">{s.n}</div>
                    {s.pct && <div className="pct">{s.pct}</div>}
                    <div className="t">{s.t}</div>
                  </div>
                ))}
              </div>
            )}

            {!project.lists && !project.connectivity && project.mapEmbed && (
              <>
                <div className="map-banner">
                  <div>
                    <div className="map-kicker">{project.mapKicker}</div>
                    <div className="map-addr">{project.mapAddr}</div>
                  </div>
                  <a href={project.mapUrl} target="_blank" rel="noopener noreferrer" className="book">
                    OPEN IN GOOGLE MAPS
                  </a>
                </div>
                <iframe className="map-embed" src={project.mapEmbed} title={`${project.shortName} Map`} loading="lazy" allowFullScreen />
              </>
            )}
          </section>
        )}

        {project.heroPriceCard && project.stats && (
          <section className="block">
            <div className="block-head"><h2>{project.statsTitle}</h2></div>
            <div className="stats-row">
              {project.stats.map((s) => (
                <div className="stat-card" key={s.t}>
                  <div className="n">{s.n}</div>
                  {s.pct && <div className="pct">{s.pct}</div>}
                  <div className="t">{s.t}</div>
                </div>
              ))}
            </div>
            <div className="map-banner">
              <div>
                <div className="map-kicker">{project.mapKicker}</div>
                <div className="map-addr">{project.mapAddr}</div>
              </div>
              <a href={project.mapUrl} target="_blank" rel="noopener noreferrer" className="book">
                OPEN IN GOOGLE MAPS
              </a>
            </div>
            <iframe className="map-embed" src={project.mapEmbed} title={`${project.shortName} Map`} loading="lazy" allowFullScreen />
          </section>
        )}

        {project.singleVideo && (
          <section className="block">
            <div className="block-head"><h2>{project.singleVideo.title}</h2></div>
            <div className="video-wrap">
              <video controls preload="metadata" playsInline>
                <source src={project.singleVideo.src} type="video/mp4" />
              </video>
            </div>
          </section>
        )}

        {project.connectivity && (
          <section className="block">
            <div className="block-head"><h2>Location &amp; Connectivity Highlights</h2></div>
            <div className="conn-grid">
              {project.connectivity.map((c) => (
                <div className="conn-item" key={c.place}>
                  <div className="time">{c.time}</div>
                  <div className="place">{c.place}</div>
                </div>
              ))}
            </div>
            <div className="map-banner">
              <div>
                <div className="map-kicker">{project.mapKicker}</div>
                <div className="map-addr">{project.mapAddr}</div>
              </div>
              <a href={project.mapUrl} target="_blank" rel="noopener noreferrer" className="book">
                OPEN IN GOOGLE MAPS
              </a>
            </div>
            <iframe className="map-embed" src={project.mapEmbed} title={`${project.shortName} Map`} loading="lazy" allowFullScreen />
          </section>
        )}

        {project.lists && (
          <section className="block">
            <div className="block-head"><h2>{project.highlightsTitle}</h2></div>
            <div className="two-col">
              {project.lists.map((l) => (
                <div className="list-box" key={l.title}>
                  <h3>{l.title}</h3>
                  <ul className="feat-list">{l.items.map((item) => <li key={item}>{item}</li>)}</ul>
                </div>
              ))}
            </div>
            <div className="map-banner">
              <div>
                <div className="map-kicker">{project.mapKicker}</div>
                <div className="map-addr">{project.mapAddr}</div>
              </div>
              <a href={project.mapUrl} target="_blank" rel="noopener noreferrer" className="book">
                OPEN IN GOOGLE MAPS
              </a>
            </div>
            <iframe className="map-embed" src={project.mapEmbed} title={`${project.shortName} Map`} loading="lazy" allowFullScreen />
          </section>
        )}

        {project.themes && (
          <section className="block">
            <div className="block-head"><h2>Crafted Theme Spaces</h2></div>
            <div className="theme-grid">
              {project.themes.map((t) => (
                <div className="theme-card" key={t.title}>
                  <h3>{t.title}</h3>
                  <p>{t.desc}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {project.amenities && (
          <section className="block">
            <div className="block-head"><h2>World-Class Amenities</h2></div>
            <div className="amen-cols">
              {project.amenities.map((a) => (
                <div className="amen-box" key={a.title}>
                  <h3>{a.title}</h3>
                  <ul className="amen-list">{a.items.map((item) => <li key={item}>{item}</li>)}</ul>
                </div>
              ))}
            </div>
          </section>
        )}

        {project.videos && (
          <section className="block">
            <div className="block-head"><h2>{project.videosTitle}</h2></div>
            <div className="videos-grid">
              {project.videos.map((v) => (
                <div className="video-card" key={v.src}>
                  <video controls preload="metadata" playsInline>
                    <source src={v.src} type="video/mp4" />
                  </video>
                  <div className="video-cap"><strong>{v.kicker}</strong>{v.cap}</div>
                </div>
              ))}
            </div>
          </section>
        )}

        {project.mediaPair && (
          <section className="block">
            <div className="block-head"><h2>{project.mediaPair.title}</h2></div>
            <div className="media-grid">
              <div
                className="gallery-card"
                onClick={() => project.mediaPair && setZoom({ src: project.mediaPair.image.src, alt: project.mediaPair.image.alt })}
              >
                <img src={project.mediaPair.image.src} alt={project.mediaPair.image.alt} />
                <div className="gallery-cap">{project.mediaPair.image.cap} <span>Click to Zoom</span></div>
              </div>
              <div className="video-wrap">
                <video controls preload="metadata" playsInline>
                  <source src={project.mediaPair.video.src} type="video/mp4" />
                </video>
                <div className="video-cap"><strong>{project.mediaPair.video.kicker}</strong>{project.mediaPair.video.cap}</div>
              </div>
            </div>
          </section>
        )}

        {project.gallery && (
          <section className="block">
            <div className="block-head"><h2>{project.galleryTitle}</h2></div>
            <div className={project.gallery.length === 1 ? '' : 'gallery-grid'}>
              {project.gallery.map((g) => (
                <div
                  className="gallery-card"
                  key={g.src}
                  style={project.gallery && project.gallery.length === 1 ? { maxWidth: '820px' } : undefined}
                  onClick={() => setZoom({ src: g.src, alt: g.alt })}
                >
                  <img src={g.src} alt={g.alt} />
                  <div className="gallery-cap">{g.cap} <span>Click to Zoom</span></div>
                </div>
              ))}
            </div>
          </section>
        )}

        {project.photosAndVideo && (
          <section className="block">
            <div className="block-head"><h2>{project.photosAndVideo.title}</h2></div>
            <div className="two-col">
              <div className="photos-grid">
                {project.photosAndVideo.photos.map((ph) => (
                  <div className="gallery-card" key={ph.src} onClick={() => setZoom({ src: ph.src, alt: ph.cap })}>
                    <img src={ph.src} alt={ph.cap} />
                    <div className="gallery-cap">{ph.cap} <span>Zoom</span></div>
                  </div>
                ))}
              </div>
              <div className="video-wrap">
                <video controls preload="metadata" playsInline>
                  <source src={project.photosAndVideo.video.src} type="video/mp4" />
                </video>
                <div className="video-cap"><strong>{project.photosAndVideo.video.kicker}</strong>{project.photosAndVideo.video.cap}</div>
              </div>
            </div>
          </section>
        )}
      </div>

      <DarkCta
        id="book"
        title={project.ctaTitle}
        subtitle={project.ctaSub}
        mapUrl={project.showMapInCta ? project.mapUrl : undefined}
        secondaryTo="/plots"
        secondaryLabel="All Ventures"
        primaryTo="/contact"
        primaryLabel="Contact Us"
      />

      <Lightbox src={zoom?.src} alt={zoom?.alt} onClose={() => setZoom(null)} />
    </Layout>
  );
}
