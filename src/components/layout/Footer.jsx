import React from 'react';
import { useRouter } from '../../router/RouterContext';

export default function Footer() {
  const { navigate } = useRouter();

  return (
    <footer
      style={{
        backgroundColor: 'var(--primary)',
        color: 'var(--on-primary)',
        paddingTop: 'var(--space-3xl)',
        paddingBottom: 'var(--space-2xl)',
        paddingLeft: 'clamp(1.25rem, 3.5vw, 3rem)',
        paddingRight: 'clamp(1.25rem, 3.5vw, 3rem)',
        marginTop: 'var(--space-3xl)'
      }}
    >
      <div className="container-max">
        <div
          className="grid-12"
          style={{
            paddingBottom: 'var(--space-2xl)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.12)'
          }}
        >
          {/* Brand & Availability Status */}
          <div className="col-span-12" style={{ gridColumn: 'span 5' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', marginBottom: 'var(--space-md)' }}>
              <img
                alt="Cyber Aliens Logo"
                src="/brand/logo.png"
                style={{ height: '22px', width: 'auto', objectFit: 'contain' }}
              />
            </div>
            <p className="font-body-md" style={{ color: 'var(--on-primary-container)', maxWidth: '380px', marginBottom: 'var(--space-lg)' }}>
              Design, automation, and software studio building business process automations, founder growth systems, and high-performing web &amp; app platforms.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
              <span className="beacon-dot animate-ping-radar" style={{ width: '8px', height: '8px' }}></span>
              <span className="font-label-caps" style={{ color: 'var(--on-primary-container)', letterSpacing: '0.08em' }}>
                Available for Studio Partnerships
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '14px' }}>
              <img
                alt="Mind Empowered Logo"
                src="/brand/mind-empowered.png"
                style={{ width: '18px', height: '18px', borderRadius: '50%', objectFit: 'contain', background: '#FFFFFF', padding: '1px' }}
              />
              <span className="font-label-caps" style={{ color: 'var(--on-primary-container)', fontSize: '11px' }}>
                In Partnership with{' '}
                <a
                  href="https://mind-empowered.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: '#fff', textDecoration: 'underline', textUnderlineOffset: '2px' }}
                >
                  Mind Empowered NGO
                </a>
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="col-span-12" style={{ gridColumn: 'span 3' }}>
            <span className="font-label-caps" style={{ color: 'rgba(255,255,255,0.5)', display: 'block', marginBottom: 'var(--space-md)' }}>
              Navigation
            </span>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 'var(--space-xs)' }}>
              <li>
                <a
                  href="/#services"
                  className="font-body-sm"
                  style={{ color: 'var(--on-primary-container)', cursor: 'pointer', textDecoration: 'none' }}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/', 'services');
                  }}
                >
                  Services &amp; Architecture
                </a>
              </li>
              <li>
                <a
                  href="/work"
                  className="font-body-sm"
                  style={{ color: 'var(--on-primary-container)', cursor: 'pointer', textDecoration: 'none' }}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/work');
                  }}
                >
                  Selected Works &amp; Case Studies
                </a>
              </li>
              <li>
                <a
                  href="/impact"
                  className="font-body-sm"
                  style={{ color: 'var(--on-primary-container)', cursor: 'pointer', textDecoration: 'none' }}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/impact');
                  }}
                >
                  Impact &amp; Mind Empowered
                </a>
              </li>
              <li>
                <a
                  href="/#process"
                  className="font-body-sm"
                  style={{ color: 'var(--on-primary-container)', cursor: 'pointer', textDecoration: 'none' }}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/', 'process');
                  }}
                >
                  Methodology &amp; Process
                </a>
              </li>
              <li>
                <a
                  href="/#insights"
                  className="font-body-sm"
                  style={{ color: 'var(--on-primary-container)', cursor: 'pointer', textDecoration: 'none' }}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/', 'insights');
                  }}
                >
                  Studio Insights
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Studio Contact */}
          <div className="col-span-12" style={{ gridColumn: 'span 4' }}>
            <span className="font-label-caps" style={{ color: 'rgba(255,255,255,0.5)', display: 'block', marginBottom: 'var(--space-md)' }}>
              Direct Contact
            </span>
            <p className="font-body-sm" style={{ color: 'var(--on-primary-container)', marginBottom: 'var(--space-md)' }}>
              Have a project, automation brief, or partnership idea? Speak directly with our partners — no agency bloat.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: 'var(--space-md)' }}>
              <a
                href="mailto:hello@cyberaliens.in"
                className="font-body-sm"
                style={{ color: '#FFFFFF', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '8px' }}
              >
                <span className="material-symbols-outlined" style={{ fontSize: '18px', color: 'var(--accent-coral)' }}>mail</span>
                <span>hello@cyberaliens.in</span>
              </a>
              <a
                href="https://wa.me/918848172713?text=Hello%20Cyber%20Aliens%2C%20inquiring%20about%20a%20project"
                target="_blank"
                rel="noopener noreferrer"
                className="font-body-sm"
                style={{ color: '#FFFFFF', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '8px' }}
              >
                <span className="material-symbols-outlined" style={{ fontSize: '18px', color: 'var(--accent-coral)' }}>chat</span>
                <span>+91 8848172713 (WhatsApp)</span>
              </a>
            </div>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              style={{ borderRadius: 'var(--rounded-full)', padding: '0 20px', height: '40px' }}
              onClick={() => navigate('/proposal')}
            >
              <span>Request a Proposal</span>
              <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>arrow_forward</span>
            </button>
          </div>
        </div>

        {/* Bottom Coordinates & Legal */}
        <div
          style={{
            paddingTop: 'var(--space-lg)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 'var(--space-md)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-lg)', flexWrap: 'wrap' }}>
            <a href="https://www.linkedin.com/company/cyberalienss/" target="_blank" rel="noopener noreferrer" className="font-label-caps" style={{ color: 'var(--on-primary-container)' }}>LinkedIn</a>
            <a href="https://www.instagram.com/cyberaliens.in/" target="_blank" rel="noopener noreferrer" className="font-label-caps" style={{ color: 'var(--on-primary-container)' }}>Instagram</a>
            <a href="https://in.pinterest.com/cyberalienss/" target="_blank" rel="noopener noreferrer" className="font-label-caps" style={{ color: 'var(--on-primary-container)' }}>Pinterest</a>
            <a href="https://clutch.co/profile/cyber-aliens" target="_blank" rel="noopener noreferrer" className="font-label-caps" style={{ color: 'var(--on-primary-container)' }}>Clutch (Verified)</a>
            <a href="mailto:hello@cyberaliens.in" className="font-label-caps" style={{ color: 'var(--accent-coral)' }}>hello@cyberaliens.in</a>
          </div>
          <div className="font-label-caps" style={{ color: 'var(--on-primary-container)', letterSpacing: '0.06em', fontSize: '11px' }}>
            © 2026 Cyber Aliens • Subsidiary of 42Souls Enterprises Pvt. Ltd. • Kerala, India
          </div>
        </div>
      </div>
    </footer>
  );
}
