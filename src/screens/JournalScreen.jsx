import React from 'react';
import { useRouter } from '../router/RouterContext';
import { insightPosts } from '../data/insights';
import NotFoundScreen from './NotFoundScreen';

export default function JournalScreen({ slug }) {
  const { navigate } = useRouter();

  const post = insightPosts.find((p) => p.slug === slug);
  if (!post) {
    return <NotFoundScreen />;
  }
  const relatedPosts = insightPosts.filter((p) => p.slug !== post.slug);

  const scrollToSection = (idx) => {
    const el = document.getElementById(`journal-section-${idx}`);
    if (el) {
      const top = el.getBoundingClientRect().top + window.pageYOffset - 96;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <main style={{ width: '100%', paddingTop: '7rem', backgroundColor: 'var(--surface)' }}>
      <article className="section-padding container-max">
        {/* Top Breadcrumb & Metadata Navigation */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 'var(--space-2xl)',
            gap: '12px'
          }}
        >
          <button
            type="button"
            className="btn btn-surface btn-sm"
            onClick={() => navigate('/', 'insights')}
            style={{
              borderRadius: 'var(--rounded-full)',
              padding: '8px 16px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>arrow_back</span>
            <span className="font-label-caps" style={{ fontWeight: 'bold' }}>BACK TO INSIGHTS</span>
          </button>

          <div className="badge-pill-dark">
            <span className="beacon-dot animate-ping-radar"></span>
            <span className="font-label-caps" style={{ color: '#fff' }}>{post.cat}</span>
          </div>
        </div>

        {/* Full-Width Editorial Hero Header */}
        <header style={{ width: '100%', marginBottom: 'var(--space-2xl)' }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '12px',
              marginBottom: 'var(--space-md)'
            }}
          >
            <span className="font-label-caps" style={{ color: 'var(--accent-coral)', fontWeight: 'bold' }}>
              STUDIO JOURNAL
            </span>
            <span style={{ color: 'var(--outline-variant)' }}>•</span>
            <span className="font-label-caps" style={{ color: 'var(--outline)' }}>
              {post.date}
            </span>
            <span style={{ color: 'var(--outline-variant)' }}>•</span>
            <span className="font-label-caps" style={{ color: 'var(--primary)', fontWeight: 'bold' }}>
              BY {post.author}
            </span>
          </div>

          <h1
            className="font-headline-lg"
            style={{
              fontSize: 'clamp(34px, 4.8vw, 64px)',
              lineHeight: 1.06,
              marginBottom: 'var(--space-md)',
              color: 'var(--primary)',
              maxWidth: '1200px'
            }}
          >
            {post.title}
          </h1>

          <p
            className="font-body-lg"
            style={{
              color: 'var(--text-secondary)',
              lineHeight: 1.65,
              maxWidth: '900px'
            }}
          >
            {post.excerpt}
          </p>
        </header>

        {/* Full-Width Hero Visual Banner */}
        <div
          className="journal-hero-banner"
          style={{
            width: '100%',
            marginBottom: 'var(--space-3xl)',
            borderRadius: 'var(--rounded-xl)',
            overflow: 'hidden',
            aspectRatio: '21/9',
            minHeight: '300px',
            border: '1px solid var(--border-subtle)',
            boxShadow: 'var(--shadow-card)',
            position: 'relative'
          }}
        >
          <img
            src={post.img}
            alt={post.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div className="badge-pill-dark" style={{ position: 'absolute', bottom: '1.25rem', left: '1.25rem' }}>
            <span className="beacon-dot"></span>
            <span className="font-label-caps">CYBER ALIENS // EDITORIAL DISPATCH</span>
          </div>
        </div>

        {/* Full-Width 12-Column Editorial Layout */}
        <div className="grid-12 journal-layout-grid" style={{ alignItems: 'flex-start', marginBottom: 'var(--space-3xl)' }}>
          {/* LEFT SIDEBAR (4 cols): Dispatch Telemetry, Section Index, & Portrait Video Briefing */}
          <aside className="col-span-12 journal-sidebar" style={{ gridColumn: 'span 4', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
            {/* Dispatch Specs Card */}
            <div className="card-monolith" style={{ padding: 'var(--space-xl)', borderRadius: 'var(--rounded-lg)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-md)' }}>
                <span className="font-label-caps" style={{ color: 'var(--accent-coral)' }}>DISPATCH TELEMETRY</span>
                <span className="beacon-dot animate-pulse-soft"></span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', paddingBottom: 'var(--space-md)', borderBottom: '1px solid var(--border-glass)' }}>
                <div>
                  <span className="font-label-caps" style={{ color: 'var(--on-primary-container)', display: 'block', fontSize: '10px' }}>AUTHOR</span>
                  <span className="font-headline-sm" style={{ color: '#fff', fontSize: '16px' }}>{post.author}</span>
                </div>
                <div>
                  <span className="font-label-caps" style={{ color: 'var(--on-primary-container)', display: 'block', fontSize: '10px' }}>CATEGORY</span>
                  <span className="font-body-sm" style={{ color: 'var(--tertiary-fixed)' }}>{post.cat}</span>
                </div>
                <div>
                  <span className="font-label-caps" style={{ color: 'var(--on-primary-container)', display: 'block', fontSize: '10px' }}>PUBLISHED</span>
                  <span className="font-body-sm" style={{ color: 'var(--tertiary-fixed)' }}>{post.date}</span>
                </div>
              </div>

              {/* Section Index */}
              <div style={{ marginTop: 'var(--space-md)' }}>
                <span className="font-label-caps" style={{ color: 'var(--on-primary-container)', display: 'block', marginBottom: '10px', fontSize: '10px' }}>
                  IN THIS JOURNAL
                </span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {post.sections.map((section, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => scrollToSection(idx)}
                      style={{
                        textAlign: 'left',
                        background: 'rgba(255, 255, 255, 0.04)',
                        border: '1px solid rgba(255, 255, 255, 0.08)',
                        borderRadius: '10px',
                        padding: '8px 12px',
                        color: 'var(--tertiary-fixed)',
                        fontSize: '12.5px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '8px',
                        transition: 'border-color var(--transition-fast)'
                      }}
                    >
                      <span className="font-label-caps" style={{ color: 'var(--accent-coral)', fontSize: '10px', marginTop: '2px', flexShrink: 0 }}>
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span style={{ lineHeight: 1.35 }}>{section.heading}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Embedded Portrait Video Briefing (Native 9:16 Aspect Ratio) */}
            {post.vimeoUrl && (
              <div className="card-monolith" style={{ padding: 'var(--space-lg)', borderRadius: 'var(--rounded-lg)' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '12px'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span className="beacon-dot animate-pulse-soft"></span>
                    <span className="font-label-caps" style={{ color: '#fff' }}>STUDIO VIDEO BRIEFING</span>
                  </div>
                  <a
                    href={post.vimeoWatchUrl || post.vimeoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-label-caps"
                    style={{ color: 'var(--accent-coral)', fontSize: '10px', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                  >
                    <span>VIMEO</span>
                    <span className="material-symbols-outlined" style={{ fontSize: '13px' }}>open_in_new</span>
                  </a>
                </div>
                <div
                  style={{
                    position: 'relative',
                    aspectRatio: '9/16',
                    maxHeight: '520px',
                    width: '100%',
                    margin: '0 auto',
                    borderRadius: 'var(--rounded-DEFAULT)',
                    overflow: 'hidden',
                    backgroundColor: '#000'
                  }}
                >
                  <iframe
                    src={post.vimeoUrl}
                    title={post.title}
                    allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    style={{
                      position: 'absolute',
                      inset: 0,
                      width: '100%',
                      height: '100%',
                      border: 0
                    }}
                  />
                </div>
              </div>
            )}

            {/* Quick Action Card */}
            <div className="card-cream" style={{ padding: 'var(--space-xl)' }}>
              <span className="font-label-caps" style={{ color: 'var(--accent-coral)', display: 'block', marginBottom: '6px' }}>
                COMMISSION A BUILD
              </span>
              <h3 className="font-headline-sm" style={{ fontSize: '20px', marginBottom: '8px' }}>
                Need a system built around real conversion?
              </h3>
              <p className="font-body-sm" style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-md)', lineHeight: 1.6 }}>
                Book a call with our partners to map your automation, content, or custom web roadmap.
              </p>
              <button type="button" className="btn btn-primary btn-sm" style={{ width: '100%' }} onClick={() => navigate('/proposal')}>
                <span>Get A Proposal</span>
              </button>
            </div>
          </aside>

          {/* RIGHT EDITORIAL COLUMN (8 cols): Full Article Narrative */}
          <div className="col-span-12" style={{ gridColumn: 'span 8', minWidth: 0 }}>
            {/* Intro Card */}
            <div
              className="card-cream"
              style={{
                padding: 'clamp(1.25rem, 3.5vw, 2.5rem)',
                marginBottom: 'var(--space-2xl)',
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--space-md)'
              }}
            >
              {post.intro.map((para, idx) => (
                <p
                  key={idx}
                  className="font-body-lg"
                  style={{
                    color: idx === 0 ? 'var(--primary)' : 'var(--text-secondary)',
                    fontWeight: idx === 0 ? 500 : 400,
                    lineHeight: 1.75
                  }}
                >
                  {para}
                </p>
              ))}
            </div>

            {/* Article Sections */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2xl)' }}>
              {post.sections.map((section, sIdx) => (
                <section
                  id={`journal-section-${sIdx}`}
                  key={sIdx}
                  style={{
                    paddingBottom: 'var(--space-xl)',
                    borderBottom: sIdx < post.sections.length - 1 ? '1px solid var(--border-subtle)' : 'none'
                  }}
                >
                  <span
                    className="font-label-caps"
                    style={{
                      color: 'var(--accent-coral)',
                      display: 'block',
                      marginBottom: '8px',
                      fontWeight: 700
                    }}
                  >
                    SECTION {String(sIdx + 1).padStart(2, '0')}
                  </span>
                  <h2
                    className="font-headline-md"
                    style={{
                      fontSize: 'clamp(24px, 3vw, 36px)',
                      lineHeight: 1.18,
                      marginBottom: 'var(--space-md)',
                      color: 'var(--primary)'
                    }}
                  >
                    {section.heading}
                  </h2>

                  {section.paragraphs && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)', marginBottom: section.bullets || section.subsections || section.quote ? 'var(--space-md)' : 0 }}>
                      {section.paragraphs.map((p, pIdx) => (
                        <p key={pIdx} className="font-body-md" style={{ color: 'var(--text-secondary)', lineHeight: 1.75 }}>
                          {p}
                        </p>
                      ))}
                    </div>
                  )}

                  {section.quote && (
                    <blockquote
                      className="card-monolith"
                      style={{
                        padding: 'var(--space-lg) var(--space-xl)',
                        borderRadius: 'var(--rounded-lg)',
                        margin: 'var(--space-md) 0',
                        borderLeft: '3px solid var(--accent-coral)'
                      }}
                    >
                      <p
                        style={{
                          fontFamily: 'var(--font-headline)',
                          fontSize: 'clamp(18px, 2.2vw, 24px)',
                          lineHeight: 1.45,
                          color: '#fff',
                          fontWeight: 600
                        }}
                      >
                        &ldquo;{section.quote}&rdquo;
                      </p>
                    </blockquote>
                  )}

                  {section.bullets && (
                    <ul
                      style={{
                        listStyle: 'none',
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))',
                        gap: '12px 24px',
                        margin: 'var(--space-md) 0',
                        padding: 'clamp(1rem, 3vw, 1.5rem)',
                        backgroundColor: 'var(--surface-container-low)',
                        borderRadius: 'var(--rounded-DEFAULT)',
                        border: '1px solid var(--border-subtle)'
                      }}
                    >
                      {section.bullets.map((item, bIdx) => (
                        <li
                          key={bIdx}
                          className="font-body-md"
                          style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '12px',
                            color: 'var(--primary)'
                          }}
                        >
                          <span
                            style={{
                              width: '7px',
                              height: '7px',
                              borderRadius: '50%',
                              backgroundColor: 'var(--accent-coral)',
                              marginTop: '10px',
                              flexShrink: 0
                            }}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.subsections && (
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
                        gap: 'var(--space-md)',
                        margin: 'var(--space-md) 0'
                      }}
                    >
                      {section.subsections.map((sub, subIdx) => (
                        <div
                          key={subIdx}
                          className="card-cream"
                          style={{ padding: 'var(--space-lg)' }}
                        >
                          <h3 className="font-headline-sm" style={{ fontSize: '18px', marginBottom: '8px', color: 'var(--primary)' }}>
                            {sub.title}
                          </h3>
                          {sub.text && (
                            <p className="font-body-sm" style={{ color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: sub.bullets ? '10px' : 0 }}>
                              {sub.text}
                            </p>
                          )}
                          {sub.bullets && (
                            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                              {sub.bullets.map((b, i) => (
                                <li key={i} className="font-body-sm" style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', color: 'var(--primary)' }}>
                                  <span style={{ color: 'var(--accent-coral)', fontWeight: 700 }}>•</span>
                                  <span>{b}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {section.closingParagraphs && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)', marginTop: 'var(--space-md)' }}>
                      {section.closingParagraphs.map((cp, cIdx) => (
                        <p
                          key={cIdx}
                          className="font-body-md"
                          style={{
                            color: cIdx === section.closingParagraphs.length - 1 ? 'var(--primary)' : 'var(--text-secondary)',
                            fontWeight: cIdx === section.closingParagraphs.length - 1 ? 600 : 400,
                            lineHeight: 1.75
                          }}
                        >
                          {cp}
                        </p>
                      ))}
                    </div>
                  )}
                </section>
              ))}
            </div>
          </div>
        </div>

        {/* Full-Width CTA Monolith */}
        <div
          className="card-monolith"
          style={{
            padding: 'var(--space-2xl) var(--space-xl)',
            borderRadius: 'var(--rounded-xl)',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 'var(--space-lg)',
            marginBottom: 'var(--space-3xl)'
          }}
        >
          <div style={{ maxWidth: '720px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <span className="beacon-dot animate-ping-radar"></span>
              <span className="font-label-caps" style={{ color: 'var(--accent-coral)' }}>CYBER ALIENS // NEXT STEP</span>
            </div>
            <h2 className="font-headline-md" style={{ color: '#fff', fontSize: 'clamp(24px, 3vw, 36px)', marginBottom: '6px' }}>
              Ready to build a system that actually converts?
            </h2>
            <p className="font-body-md" style={{ color: 'var(--tertiary-fixed)' }}>
              Share your goals with our team and let’s design an automation, content, or custom web solution built around real business outcomes.
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-md)' }}>
            <button type="button" className="btn btn-secondary" onClick={() => navigate('/proposal')}>
              <span>Get A Proposal</span>
            </button>
            <a
              href={post.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost-dark"
            >
              <span>Original Dispatch</span>
              <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>north_east</span>
            </a>
          </div>
        </div>

        {/* Full-Width Related Studio Journals */}
        <section>
          <div style={{ marginBottom: 'var(--space-lg)' }}>
            <span className="font-label-caps" style={{ color: 'var(--accent-coral)', display: 'block', marginBottom: '4px' }}>
              CONTINUE READING
            </span>
            <h2 className="font-headline-md">More studio journals</h2>
          </div>

          <div className="grid-12">
            {relatedPosts.map((rel) => (
              <div key={rel.slug} className="col-span-12" style={{ gridColumn: 'span 6' }}>
                <div
                  role="button"
                  tabIndex={0}
                  data-cursor="explore"
                  onClick={() => navigate(`/insights/${rel.slug}`)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      navigate(`/insights/${rel.slug}`);
                    }
                  }}
                  className="card-cream"
                  style={{ height: '100%', display: 'flex', flexDirection: 'column', cursor: 'pointer' }}
                >
                  <div style={{ aspectRatio: '16/10', borderRadius: 'var(--rounded-DEFAULT)', overflow: 'hidden', position: 'relative', marginBottom: 'var(--space-md)' }}>
                    <img src={rel.img} alt={rel.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    <div className="badge-pill-dark" style={{ position: 'absolute', top: '10px', left: '10px' }}>
                      <span className="font-label-caps">{rel.cat}</span>
                    </div>
                  </div>
                  <span className="font-label-caps" style={{ color: 'var(--outline)', marginBottom: '6px' }}>{rel.date}</span>
                  <h3 className="font-headline-sm" style={{ fontSize: '20px', lineHeight: 1.3, marginBottom: 'var(--space-md)' }}>{rel.title}</h3>
                  <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className="font-label-caps" style={{ fontWeight: 'bold' }}>{rel.author}</span>
                    <span className="material-symbols-outlined" style={{ fontSize: '18px', color: 'var(--accent-coral)' }}>arrow_forward</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </article>
    </main>
  );
}
