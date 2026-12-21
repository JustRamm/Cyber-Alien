import React, { useState, useEffect } from 'react';
import { useRouter } from '../router/RouterContext';
import { projects } from '../data/projects';
import { caseStudies } from '../data/caseStudies';
import NotFoundScreen from './NotFoundScreen';

export default function CaseStudyScreen({ slug }) {
  const { navigate } = useRouter();
  const [lightboxImage, setLightboxImage] = useState(null);

  useEffect(() => {
    if (!lightboxImage) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxImage(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxImage]);

  const projectIndex = projects.findIndex((p) => p.id === slug);
  const project = projectIndex !== -1 ? projects[projectIndex] : null;
  const study = project ? caseStudies[project.id] : null;

  if (!project || !study) {
    return <NotFoundScreen />;
  }

  const prevProject = projects[(projectIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(projectIndex + 1) % projects.length];

  const desktopScreens = study.screens.filter((s) => s.viewport !== 'mobile');
  const mobileScreens = study.screens.filter((s) => s.viewport === 'mobile');

  return (
    <main style={{ width: '100%', paddingTop: '7rem', backgroundColor: 'var(--surface)' }}>
      <article className="section-padding container-max">
        {/* Top Breadcrumb & Status Pill */}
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
            onClick={() => navigate('/work')}
            style={{ borderRadius: 'var(--rounded-full)', padding: '8px 16px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>arrow_back</span>
            <span className="font-label-caps" style={{ fontWeight: 'bold' }}>ALL WORK</span>
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <div className="badge-pill-dark">
              <span className="beacon-dot animate-ping-radar"></span>
              <span className="font-label-caps" style={{ color: '#fff' }}>
                {project.catLabel} // {project.year}
              </span>
            </div>
          </div>
        </div>

        {/* Hero Title, Summary & Live Link */}
        <header style={{ marginBottom: 'var(--space-2xl)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '10px' }}>
            <span className="font-label-caps" style={{ color: 'var(--accent-coral)', fontWeight: 'bold' }}>
              ENGINEERING CASE STUDY // {String(projectIndex + 1).padStart(2, '0')} OF {String(projects.length).padStart(2, '0')}
            </span>
            {project.partner && project.partner.includes('Mind Empowered') && (
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '3px 10px',
                  borderRadius: '9999px',
                  background: '#FFFFFF',
                  border: '1px solid var(--border-subtle)',
                  fontSize: '11px',
                  fontWeight: 600,
                  color: 'var(--text-primary)'
                }}
              >
                <img
                  src="/brand/mind-empowered.png"
                  alt="Mind Empowered"
                  style={{ width: '14px', height: '14px', borderRadius: '50%', objectFit: 'contain' }}
                />
                <span>{project.partner}</span>
              </span>
            )}
          </div>

          <h1
            className="font-headline-lg"
            style={{
              fontSize: 'clamp(34px, 5vw, 64px)',
              lineHeight: 1.06,
              marginBottom: 'var(--space-md)',
              color: 'var(--primary)'
            }}
          >
            {project.title}
          </h1>

          <p
            className="font-body-lg"
            style={{ maxWidth: '820px', color: 'var(--text-secondary)', lineHeight: 1.65, marginBottom: 'var(--space-lg)' }}
          >
            {project.desc}
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '8px' }}
            >
              <span>Visit Live Platform</span>
              <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>open_in_new</span>
            </a>
            <button
              type="button"
              className="btn btn-surface"
              onClick={() => navigate('/proposal')}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
            >
              <span>Build Something Similar</span>
              <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>arrow_forward</span>
            </button>
          </div>
        </header>

        {/* Capture / Live Status Transparency Notice */}
        {study.captureNotice && (
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '12px',
              padding: '14px 18px',
              borderRadius: 'var(--rounded-md)',
              backgroundColor: 'rgba(244, 63, 94, 0.08)',
              border: '1px solid rgba(244, 63, 94, 0.25)',
              marginBottom: 'var(--space-xl)',
              fontSize: '13.5px',
              lineHeight: 1.55,
              color: 'var(--text-primary)'
            }}
          >
            <span className="material-symbols-outlined" style={{ color: 'var(--accent-coral)', fontSize: '20px', flexShrink: 0, marginTop: '2px' }}>
              info
            </span>
            <span>{study.captureNotice}</span>
          </div>
        )}

        {/* 4 Real Measured Telemetry Cards */}
        <div className="grid-12" style={{ marginBottom: 'var(--space-2xl)' }}>
          {study.liveStats.map((stat, idx) => {
            const isAccent = idx === 1;
            return (
              <div key={stat.label} className="col-span-12 case-stat-col" style={{ gridColumn: 'span 3' }}>
                <div
                  className={isAccent ? '' : 'card-cream'}
                  style={
                    isAccent
                      ? {
                          height: '100%',
                          padding: 'var(--space-xl)',
                          backgroundColor: 'var(--accent-coral)',
                          borderRadius: 'var(--rounded-lg)',
                          color: '#fff',
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'space-between',
                          boxShadow: '0 12px 30px rgba(244, 63, 94, 0.22)'
                        }
                      : {
                          height: '100%',
                          padding: 'var(--space-xl)',
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'space-between'
                        }
                  }
                >
                  <div>
                    <span
                      className="font-label-caps"
                      style={{
                        color: isAccent ? 'rgba(255,255,255,0.88)' : 'var(--outline)',
                        letterSpacing: '0.12em'
                      }}
                    >
                      {stat.label}
                    </span>
                    <p
                      className="font-display-lg"
                      style={{
                        fontSize: 'clamp(28px, 3vw, 42px)',
                        lineHeight: 1.1,
                        color: isAccent ? '#fff' : 'var(--primary)',
                        margin: '12px 0 8px'
                      }}
                    >
                      {stat.value}
                    </p>
                  </div>
                  <p
                    className="font-body-sm"
                    style={{ color: isAccent ? 'rgba(255,255,255,0.92)' : 'var(--text-secondary)' }}
                  >
                    {stat.note}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Engineering Specifications Strip */}
        <div
          className="card-monolith"
          style={{
            padding: 'var(--space-xl)',
            marginBottom: 'var(--space-3xl)',
            borderRadius: 'var(--rounded-xl)'
          }}
        >
          <div className="grid-12" style={{ textAlign: 'left', rowGap: 'var(--space-md)' }}>
            <div className="col-span-12 case-spec-col" style={{ gridColumn: 'span 3' }}>
              <span className="font-label-caps" style={{ color: 'var(--on-primary-container)' }}>Client / Partner</span>
              <p className="font-headline-sm" style={{ color: '#fff', fontSize: '16px', marginTop: '4px' }}>{study.client}</p>
            </div>
            <div className="col-span-12 case-spec-col" style={{ gridColumn: 'span 3' }}>
              <span className="font-label-caps" style={{ color: 'var(--on-primary-container)' }}>Engineering Scope</span>
              <p className="font-headline-sm" style={{ color: '#fff', fontSize: '16px', marginTop: '4px' }}>{study.role}</p>
            </div>
            <div className="col-span-12 case-spec-col" style={{ gridColumn: 'span 3' }}>
              <span className="font-label-caps" style={{ color: 'var(--on-primary-container)' }}>Hosting / Runtime</span>
              <p className="font-headline-sm" style={{ color: '#fff', fontSize: '16px', marginTop: '4px' }}>{study.hosting}</p>
            </div>
            <div className="col-span-12 case-spec-col" style={{ gridColumn: 'span 3' }}>
              <span className="font-label-caps" style={{ color: 'var(--on-primary-container)' }}>Detected Stack</span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '6px' }}>
                {study.stack.map((tech) => (
                  <span
                    key={tech}
                    style={{
                      fontSize: '11px',
                      padding: '3px 9px',
                      borderRadius: '9999px',
                      backgroundColor: 'rgba(255,255,255,0.1)',
                      color: '#FFFFFF',
                      border: '1px solid rgba(255,255,255,0.14)'
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Live Hero Showcase Screen */}
        {desktopScreens[0] && (
          <div
            role="button"
            tabIndex={0}
            data-cursor="zoom"
            onClick={() => setLightboxImage(desktopScreens[0])}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setLightboxImage(desktopScreens[0]);
              }
            }}
            style={{
              borderRadius: 'var(--rounded-xl)',
              overflow: 'hidden',
              marginBottom: 'var(--space-3xl)',
              boxShadow: 'var(--shadow-monolith)',
              border: '1px solid var(--border-subtle)',
              backgroundColor: '#0c0d12',
              cursor: 'zoom-in',
              position: 'relative'
            }}
          >
            <img
              alt={`${project.title} — ${desktopScreens[0].label}`}
              src={desktopScreens[0].file}
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
            <div className="badge-pill-dark" style={{ position: 'absolute', bottom: '1rem', left: '1rem' }}>
              <span className="beacon-dot"></span>
              <span className="font-label-caps">{desktopScreens[0].label}</span>
            </div>
          </div>
        )}

        {/* 01 // Problem & Context */}
        <div className="grid-12" style={{ marginBottom: 'var(--space-3xl)', alignItems: 'flex-start' }}>
          <div className="col-span-12" style={{ gridColumn: 'span 4' }}>
            <span className="font-label-caps" style={{ color: 'var(--accent-coral)', fontWeight: 'bold' }}>
              01 // THE PROBLEM
            </span>
            <h2 className="font-headline-sm" style={{ fontSize: '28px', marginTop: '8px' }}>
              Context &amp; Technical Goal
            </h2>
          </div>
          <div className="col-span-12" style={{ gridColumn: 'span 8' }}>
            <p className="font-body-lg" style={{ lineHeight: 1.75, color: 'var(--text-primary)' }}>
              {study.problem}
            </p>
          </div>
        </div>

        {/* 02 // System Architecture */}
        <div className="grid-12" style={{ marginBottom: 'var(--space-3xl)', alignItems: 'flex-start' }}>
          <div className="col-span-12" style={{ gridColumn: 'span 4' }}>
            <span className="font-label-caps" style={{ color: 'var(--accent-coral)', fontWeight: 'bold' }}>
              02 // ARCHITECTURE
            </span>
            <h2 className="font-headline-sm" style={{ fontSize: '28px', marginTop: '8px' }}>
              Engineer&apos;s POV &amp; Build
            </h2>
          </div>
          <div className="col-span-12" style={{ gridColumn: 'span 8' }}>
            <p className="font-body-md" style={{ lineHeight: 1.8, color: 'var(--text-secondary)', marginBottom: 'var(--space-lg)' }}>
              {study.architecture}
            </p>

            {/* 3 Highlight Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: 'var(--space-md)' }}>
              {study.highlights.map((h, i) => (
                <div key={h.title} className="card-cream" style={{ padding: 'var(--space-lg)' }}>
                  <span className="font-label-caps" style={{ color: 'var(--accent-coral)', fontWeight: 700, display: 'block', marginBottom: '6px' }}>
                    {String(i + 1).padStart(2, '0')} // KEY DECISION
                  </span>
                  <h3 className="font-headline-sm" style={{ fontSize: '17px', marginBottom: '6px' }}>{h.title}</h3>
                  <p className="font-body-sm" style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>{h.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 03 // Multi-Screen Gallery (Additional Desktop & Mobile Captures) */}
        {(desktopScreens.length > 1 || mobileScreens.length > 0) && (
          <section style={{ marginBottom: 'var(--space-3xl)' }}>
            <div style={{ marginBottom: 'var(--space-xl)' }}>
              <span className="font-label-caps" style={{ color: 'var(--accent-coral)', fontWeight: 'bold' }}>
                03 // LIVE SCREENS
              </span>
              <h2 className="font-headline-md" style={{ marginTop: '6px' }}>
                Captured Interface Walkthrough
              </h2>
            </div>

            <div className="grid-12" style={{ alignItems: 'start' }}>
              {desktopScreens.slice(1).map((scr) => (
                <div
                  key={scr.file}
                  className="col-span-12"
                  style={{ gridColumn: mobileScreens.length > 0 && desktopScreens.length === 2 ? 'span 8' : 'span 6' }}
                >
                  <div
                    role="button"
                    tabIndex={0}
                    data-cursor="zoom"
                    onClick={() => setLightboxImage(scr)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setLightboxImage(scr);
                      }
                    }}
                    className="card-cream"
                    style={{ cursor: 'zoom-in', padding: '14px' }}
                  >
                    <div style={{ borderRadius: 'var(--rounded-DEFAULT)', overflow: 'hidden', border: '1px solid var(--border-subtle)', backgroundColor: '#0c0d12', marginBottom: '10px' }}>
                      <img src={scr.file} alt={`${project.title} — ${scr.label}`} loading="lazy" style={{ width: '100%', height: 'auto', display: 'block' }} />
                    </div>
                    <span className="font-label-caps" style={{ color: 'var(--outline)' }}>{scr.label}</span>
                  </div>
                </div>
              ))}

              {mobileScreens.map((scr) => (
                <div key={scr.file} className="col-span-12" style={{ gridColumn: 'span 4' }}>
                  <div
                    role="button"
                    tabIndex={0}
                    data-cursor="zoom"
                    onClick={() => setLightboxImage(scr)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setLightboxImage(scr);
                      }
                    }}
                    className="card-monolith"
                    style={{ cursor: 'zoom-in', padding: '16px', textAlign: 'center' }}
                  >
                    <div
                      style={{
                        maxWidth: '280px',
                        margin: '0 auto 12px',
                        borderRadius: '24px',
                        overflow: 'hidden',
                        border: '4px solid rgba(255,255,255,0.16)',
                        backgroundColor: '#000'
                      }}
                    >
                      <img src={scr.file} alt={`${project.title} — ${scr.label}`} loading="lazy" style={{ width: '100%', height: 'auto', display: 'block' }} />
                    </div>
                    <span className="font-label-caps" style={{ color: 'var(--tertiary-fixed)' }}>{scr.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 04 // Technical Audit Table & Impact Status */}
        <section className="grid-12" style={{ marginBottom: 'var(--space-3xl)', alignItems: 'stretch' }}>
          <div className="col-span-12" style={{ gridColumn: 'span 7' }}>
            <div className="card-cream" style={{ height: '100%', padding: 'var(--space-xl)' }}>
              <span className="font-label-caps" style={{ color: 'var(--accent-coral)', fontWeight: 'bold', display: 'block', marginBottom: '6px' }}>
                04 // TECHNICAL AUDIT
              </span>
              <h2 className="font-headline-sm" style={{ fontSize: '24px', marginBottom: 'var(--space-md)' }}>
                Verified Live Inspection Signals
              </h2>

              <div style={{ borderRadius: '14px', overflow: 'hidden', border: '1px solid var(--border-subtle)', backgroundColor: '#FFFFFF' }}>
                {study.audit.map((row, idx) => (
                  <div
                    key={row.label}
                    className="spec-table-row"
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'minmax(140px, 38%) 1fr',
                      gap: '12px',
                      padding: '13px 16px',
                      borderBottom: idx < study.audit.length - 1 ? '1px solid rgba(17,17,17,0.06)' : 'none',
                      alignItems: 'center'
                    }}
                  >
                    <span className="font-label-caps" style={{ color: 'var(--text-secondary)', fontSize: '11px' }}>
                      {row.label}
                    </span>
                    <span className="font-body-sm" style={{ color: 'var(--text-primary)', fontWeight: 600 }}>
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="col-span-12" style={{ gridColumn: 'span 5' }}>
            <div className="card-monolith" style={{ height: '100%', padding: 'var(--space-xl)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <span className="font-label-caps" style={{ color: 'var(--accent-coral)', fontWeight: 'bold', display: 'block', marginBottom: '6px' }}>
                  05 // TRAFFIC &amp; OUTCOMES
                </span>
                <h2 className="font-headline-sm" style={{ color: '#FFFFFF', fontSize: '24px', marginBottom: '12px' }}>
                  Honest Metrics Policy
                </h2>
                <p className="font-body-sm" style={{ color: 'var(--tertiary-fixed)', lineHeight: 1.7 }}>
                  {study.impactNote}
                </p>
              </div>

              <div style={{ marginTop: 'var(--space-lg)', paddingTop: 'var(--space-md)', borderTop: '1px solid var(--border-glass)' }}>
                <span className="font-label-caps" style={{ color: 'rgba(255,255,255,0.55)', display: 'block', marginBottom: '10px' }}>
                  NO FABRICATED NUMBERS // ONLY VERIFIED TELEMETRY
                </span>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => navigate('/proposal')}
                  style={{ borderRadius: 'var(--rounded-full)' }}
                >
                  <span>Discuss Your Build</span>
                  <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>arrow_forward</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Previous / Next Case Study Navigation */}
        <div className="grid-12">
          <div className="col-span-12" style={{ gridColumn: 'span 6' }}>
            <a
              href={`/work/${prevProject.id}`}
              onClick={(e) => {
                e.preventDefault();
                navigate(`/work/${prevProject.id}`);
              }}
              className="card-cream"
              style={{ display: 'flex', flexDirection: 'column', gap: '6px', textDecoration: 'none', color: 'inherit', padding: 'var(--space-xl)', height: '100%' }}
            >
              <span className="font-label-caps" style={{ color: 'var(--outline)' }}>← PREVIOUS CASE STUDY</span>
              <span className="font-headline-sm" style={{ fontSize: '22px', color: 'var(--primary)' }}>{prevProject.title}</span>
              <span className="font-body-sm" style={{ color: 'var(--text-secondary)' }}>{prevProject.catLabel}</span>
            </a>
          </div>
          <div className="col-span-12" style={{ gridColumn: 'span 6' }}>
            <a
              href={`/work/${nextProject.id}`}
              onClick={(e) => {
                e.preventDefault();
                navigate(`/work/${nextProject.id}`);
              }}
              className="card-monolith"
              style={{ display: 'flex', flexDirection: 'column', gap: '6px', textDecoration: 'none', color: '#fff', padding: 'var(--space-xl)', height: '100%', textAlign: 'right' }}
            >
              <span className="font-label-caps" style={{ color: 'var(--accent-coral)' }}>NEXT CASE STUDY →</span>
              <span className="font-headline-sm" style={{ fontSize: '22px', color: '#fff' }}>{nextProject.title}</span>
              <span className="font-body-sm" style={{ color: 'var(--tertiary-fixed)' }}>{nextProject.catLabel}</span>
            </a>
          </div>
        </div>
      </article>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImage.label}
          onClick={() => setLightboxImage(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 99995,
            background: 'rgba(6,7,10,0.9)',
            backdropFilter: 'blur(12px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 'var(--space-lg)'
          }}
        >
          <div onClick={(e) => e.stopPropagation()} style={{ position: 'relative', maxWidth: '1280px', maxHeight: '90vh', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
            <button
              type="button"
              aria-label="Close enlarged screenshot"
              onClick={() => setLightboxImage(null)}
              style={{
                position: 'absolute',
                top: '12px',
                right: '12px',
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: 'rgba(10,10,10,0.9)',
                zIndex: 2,
                border: '1px solid rgba(255,255,255,0.2)',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
            >
              <span className="material-symbols-outlined">close</span>
            </button>
            <img
              src={lightboxImage.file}
              alt={lightboxImage.label}
              style={{ maxWidth: '100%', maxHeight: '82vh', objectFit: 'contain', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.14)' }}
            />
            <span className="font-label-caps" style={{ color: '#fff' }}>{lightboxImage.label}</span>
          </div>
        </div>
      )}
    </main>
  );
}
