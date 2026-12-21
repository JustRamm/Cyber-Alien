
import React, { useState, useRef, useEffect } from 'react';
import { useRouter } from '../router/RouterContext';
import TiltCard from '../components/common/TiltCard';
import { insightPosts } from '../data/insights';

export default function HomeScreen() {
  const { navigate } = useRouter();
  const [heroZoomOpen, setHeroZoomOpen] = useState(false);

  const openProposalForService = (serviceName) => {
    try {
      sessionStorage.setItem('cyberalien_preselect_service', serviceName);
    } catch {
      // ignore sessionStorage errors
    }
    navigate('/proposal');
  };

  const getServiceCardProps = (serviceName) => ({
    role: 'button',
    tabIndex: 0,
    'data-cursor': 'explore',
    'aria-label': `Request a proposal for ${serviceName}`,
    onClick: () => openProposalForService(serviceName),
    onKeyDown: (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openProposalForService(serviceName);
      }
    }
  });

  useEffect(() => {
    if (!heroZoomOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setHeroZoomOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [heroZoomOpen]);

  // Mobile Services Horizontal Carousel State
  const [activeServiceSlide, setActiveServiceSlide] = useState(0);
  const servicesTrackRef = useRef(null);

  const handleServicesScroll = (e) => {
    const track = e.currentTarget;
    const scrollLeft = track.scrollLeft;
    const items = track.querySelectorAll('.services-card-item');
    if (!items || items.length === 0) return;
    const cardWidth = items[0].offsetWidth;
    const gap = 16;
    const step = cardWidth + gap;
    const slideIndex = Math.min(items.length - 1, Math.max(0, Math.round(scrollLeft / step)));
    setActiveServiceSlide(slideIndex);
  };

  const scrollToServiceSlide = (index) => {
    if (!servicesTrackRef.current) return;
    const track = servicesTrackRef.current;
    const items = track.querySelectorAll('.services-card-item');
    if (items[index]) {
      items[index].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      setActiveServiceSlide(index);
    }
  };

  // Mobile Three Partners Carousel State
  const [activePartnerSlide, setActivePartnerSlide] = useState(0);
  const partnersTrackRef = useRef(null);

  const handlePartnersScroll = (e) => {
    const track = e.currentTarget;
    const scrollLeft = track.scrollLeft;
    const items = track.querySelectorAll('.partner-card-item');
    if (!items || items.length === 0) return;
    const cardWidth = items[0].offsetWidth;
    const gap = 16;
    const step = cardWidth + gap;
    const slideIndex = Math.min(items.length - 1, Math.max(0, Math.round(scrollLeft / step)));
    setActivePartnerSlide(slideIndex);
  };

  const scrollToPartnerSlide = (index) => {
    if (!partnersTrackRef.current) return;
    const track = partnersTrackRef.current;
    const items = track.querySelectorAll('.partner-card-item');
    if (items[index]) {
      items[index].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      setActivePartnerSlide(index);
    }
  };


  // Frame 4 Interactive Terminal State
  const [activeStep, setActiveStep] = useState(0);
  const timelineSteps = [
    {
      num: '01',
      title: 'Business Process Automation',
      desc: 'We audit operational bottlenecks and engineer custom workflow automations, API integrations, and intelligent pipelines that run reliably at scale.',
      tag: 'PRIMARY // PROCESS AUTOMATION',
      status: 'PIPELINE: ACTIVE',
      cardTitle: 'Workflow & API Pipeline Engine',
      summary: 'Mapping repetitive manual tasks into automated triggers, CRM & tool syncs, and resilient webhook orchestration.',
      deliverables: ['Custom Workflows', 'API Integrations', 'Zero Manual Handoffs'],
      prompt: 'Deploying automated triggers, webhook pipelines, and operational sync...'
    },
    {
      num: '02',
      title: 'Automated Content & Founder Social',
      desc: 'Smart content management pipelines paired with founder-led social media positioning to build authority without daily manual overhead.',
      tag: 'PRIMARY // CONTENT & FOUNDERS',
      status: 'PUBLISHING: AUTO',
      cardTitle: 'Founder Voice & Content Engine',
      summary: 'Structuring automated content calendars, multi-channel scheduling, and executive thought leadership for founders.',
      deliverables: ['Automated Content', 'Founder Branding', 'Multi-Channel Sync'],
      prompt: 'Scheduling founder narratives, content queues, and automated distribution...'
    },
    {
      num: '03',
      title: 'Web, App & Platform Development',
      desc: 'Conversion-focused web design, intuitive app UX/UI, fast SEO-ready WordPress sites, and scalable full-stack platforms built for growth.',
      tag: 'SECONDARY // DESIGN & PLATFORMS',
      status: 'BUILD: PRODUCTION',
      cardTitle: 'Web, App & Platform Architecture',
      summary: 'Designing responsive web & app interfaces and engineering fast WordPress builds or custom full-stack platforms.',
      deliverables: ['Web & App Design', 'WordPress Builds', 'Custom Platforms'],
      prompt: 'Shipping conversion-ready web UI, WordPress builds, and platform APIs...'
    },
    {
      num: '04',
      title: 'Digital Marketing & Visual Design',
      desc: 'Full-spectrum social media management and dedicated graphic design—posters, campaign visuals, and creatives that turn attention into traction.',
      tag: 'SECONDARY // DIGITAL MARKETING',
      status: 'CAMPAIGNS: LIVE',
      cardTitle: 'Brand Creatives & Growth Ops',
      summary: 'Producing scroll-stopping graphic design assets, social media campaigns, and consistent brand storytelling across channels.',
      deliverables: ['Social Management', 'Graphic Design', 'Campaign Creatives'],
      prompt: 'Publishing campaign visuals, graphic assets, and social growth sprints...'
    }
  ];

  return (
    <main style={{ width: '100%', paddingTop: '7rem', backgroundColor: 'var(--surface)' }}>
      {/* FRAME 1: HERO MONOLITH */}
      <section
        className="section-padding container-max"
        style={{
          position: 'relative',
          paddingTop: 'var(--space-xl)',
          paddingBottom: 'var(--space-2xl)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center'
        }}
      >
        {/* Display Title */}
        <h1
          className="font-display-xl"
          style={{
            maxWidth: '1240px',
            marginBottom: 'var(--space-md)',
            color: 'var(--primary)'
          }}
        >
          We design and build brands that stand out
        </h1>

        <p
          className="font-body-lg"
          style={{
            maxWidth: '720px',
            marginBottom: 'var(--space-xl)',
            color: 'var(--outline)'
          }}
        >
          A creative design and development studio crafting high-performance websites, brands and visuals.
        </p>

        {/* CTAs */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 'var(--space-md)',
            marginBottom: 'var(--space-3xl)'
          }}
        >
          <button className="btn btn-primary" onClick={() => navigate('/proposal')}>
            <span>Get A Proposal</span>
          </button>
        </div>

        {/* Cinematic Hero Monolith Showcase (Expands Wide across 1536px canvas) */}
        <TiltCard
          className="card-monolith hero-monolith-card zoomable-image"
          data-cursor="zoom"
          role="button"
          tabIndex={0}
          aria-label="Expand studio showcase image"
          onClick={() => setHeroZoomOpen(true)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setHeroZoomOpen(true);
            }
          }}
          maxTilt={3.5}
          scale={1.008}
          isDark={true}
          style={{
            width: '100%',
            maxWidth: '100%',
            borderRadius: 'var(--rounded-xl)',
            padding: 0,
            aspectRatio: '21/9',
            minHeight: '400px',
            position: 'relative',
            overflow: 'hidden',
            cursor: 'zoom-in'
          }}
        >
          <img
            alt="Hero Monolith Setup"
            src="/images/hero-monolith.jpg"
            data-cursor="zoom"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </TiltCard>
      </section>

      {/* FRAME 2: CLIENT MARQUEE TICKER */}
      <section
        style={{
          width: '100%',
          padding: 'var(--space-md) 0',
          backgroundColor: 'var(--surface-container-low)',
          borderTop: '1px solid var(--border-subtle)',
          borderBottom: '1px solid var(--border-subtle)'
        }}
      >
        <div className="marquee-container">
          <div className="marquee-track">
            {Array.from({ length: 16 }).map((_, idx) => (
              <React.Fragment key={idx}>
                <span className="font-label-caps" style={{ fontSize: '12px', letterSpacing: '0.24em', color: 'var(--outline)', fontWeight: 'bold' }}>
                  CYBER ALIEN
                </span>
                <span style={{ color: 'var(--accent-coral)', opacity: 0.6, fontWeight: '900' }}>/</span>
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* FRAME 3: SERVICES MOSAIC */}
      <section id="services" className="section-padding container-max">
        <div style={{ textAlign: 'center', marginBottom: 'var(--space-2xl)' }}>
          <span className="font-label-caps reveal-fade" style={{ color: 'var(--accent-coral)', display: 'block', marginBottom: 'var(--space-xs)' }}>
            WHAT WE OFFER AT CYBER ALIENS
          </span>
          <h2 className="font-headline-lg reveal-headline">Our solutions that elevate your brand</h2>
          <p className="font-body-md reveal-fade" style={{ maxWidth: '640px', margin: 'var(--space-sm) auto 0' }}>
            Primary automation and founder growth systems paired with full-stack web, app, platform, and marketing execution.
          </p>
        </div>

        {/* 8-Card Mosaic Grid: 3 Primary + 5 Secondary (Horizontal Swipeable Carousel on Mobile) */}
        <div
          ref={servicesTrackRef}
          onScroll={handleServicesScroll}
          className="services-mosaic-grid grid-12 reveal-stagger"
        >
          {/* 1. PRIMARY: Business Process Automation Development (7 cols on desktop, slide 1 on mobile) */}
          <div className="services-card-item col-span-12 reveal-card" style={{ gridColumn: 'span 7' }}>
            <TiltCard
              className="card-cream"
              {...getServiceCardProps('Business Process Automation')}
              maxTilt={4.5}
              style={{ height: '100%', display: 'flex', flexDirection: 'column', cursor: 'pointer' }}
            >
              <div className="services-card-img-wrap" style={{ aspectRatio: '16/10', borderRadius: 'var(--rounded-DEFAULT)', overflow: 'hidden', position: 'relative', marginBottom: 'var(--space-md)' }}>
                <img
                  alt="Business Process Automation Development"
                  src="/images/solution-automation.jpg"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div className="badge-pill-dark" style={{ position: 'absolute', top: '1rem', left: '1rem' }}>
                  <span className="beacon-dot animate-pulse-soft"></span>
                  <span className="font-label-caps">Primary // Process Automation</span>
                </div>
                {/* 100% Performance Pill */}
                <div
                  className="services-perf-pill"
                  style={{
                    position: 'absolute',
                    bottom: '1rem',
                    left: '1rem',
                    right: '1rem',
                    background: 'rgba(255, 255, 255, 0.94)',
                    backdropFilter: 'blur(16px)',
                    WebkitBackdropFilter: 'blur(16px)',
                    padding: '0.75rem 1.25rem',
                    borderRadius: 'var(--rounded-full)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    boxShadow: 'var(--shadow-card)'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span className="material-symbols-outlined" style={{ color: 'var(--accent-coral)', fontSize: '20px' }}>hub</span>
                    <span className="font-label-caps" style={{ color: 'var(--primary)', fontWeight: 'bold' }}>WORKFLOW &amp; API AUTOMATION PIPELINES</span>
                  </div>
                  <div className="performance-pill-bar" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ width: '90px', height: '8px', background: 'var(--surface-container-high)', borderRadius: '9999px', overflow: 'hidden' }}>
                      <div style={{ width: '100%', height: '100%', background: 'var(--accent-coral)', borderRadius: '9999px' }}></div>
                    </div>
                    <span className="font-label-caps" style={{ fontWeight: 'bold' }}>100%</span>
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', marginTop: 'auto' }}>
                <div style={{ minWidth: 0 }}>
                  <h3 className="font-headline-sm">Business Process Automation Development</h3>
                  <p className="font-body-sm" style={{ marginTop: '4px' }}>We build custom workflow automations, API integrations, and intelligent pipelines that eliminate manual bottlenecks and scale operations.</p>
                </div>
                <span className="material-symbols-outlined" style={{ color: 'var(--accent-coral)' }}>arrow_forward</span>
              </div>
            </TiltCard>
          </div>

          {/* 2 & 3. PRIMARY Column (Automated Content Management & Social Media for Founders) */}
          <div className="services-cards-subgroup col-span-12 reveal-card" style={{ gridColumn: 'span 5', display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
            {/* 2. PRIMARY: Automated Content Management */}
            <div className="services-card-item services-subcard">
              <TiltCard
                className="card-cream"
                {...getServiceCardProps('Automated Content Management')}
                maxTilt={5}
                style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', cursor: 'pointer' }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-md)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
                      <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--accent-coral-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-coral)', flexShrink: 0 }}>
                        <span className="material-symbols-outlined">sync</span>
                      </div>
                      <div style={{ minWidth: 0 }}>
                        <h4 className="font-headline-sm" style={{ fontSize: '18px' }}>Automated Content Management</h4>
                        <p className="font-label-caps">Primary • Smart Content Pipelines</p>
                      </div>
                    </div>
                    <span className="beacon-dot animate-ping-radar"></span>
                  </div>
                  <div style={{ background: 'var(--surface)', padding: '12px 16px', borderRadius: 'var(--rounded-DEFAULT)', marginBottom: 'var(--space-sm)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                      <span className="font-label-caps">Multi-Channel Publishing &amp; Sync</span>
                      <span className="font-label-caps" style={{ fontWeight: 'bold' }}>100% Automated</span>
                    </div>
                    <div style={{ width: '100%', height: '6px', background: 'var(--surface-container-high)', borderRadius: '9999px', overflow: 'hidden' }}>
                      <div style={{ width: '100%', height: '100%', background: 'var(--accent-coral)' }}></div>
                    </div>
                  </div>
                </div>
                <p className="font-body-sm" style={{ marginTop: 'auto' }}>Streamline content scheduling, asset organization, and multi-platform distribution with automated publishing workflows built for consistency.</p>
              </TiltCard>
            </div>

            {/* 3. PRIMARY: Social Media Management for Founders */}
            <div className="services-card-item services-subcard">
              <TiltCard
                className="card-monolith"
                {...getServiceCardProps('Social Media for Founders')}
                maxTilt={5}
                isDark={true}
                style={{ height: '100%', display: 'flex', flexDirection: 'column', cursor: 'pointer' }}
              >
                <div className="services-card-img-wrap" style={{ aspectRatio: '16/9', borderRadius: 'var(--rounded-DEFAULT)', overflow: 'hidden', position: 'relative', marginBottom: 'var(--space-md)' }}>
                  <img
                    alt="Social Media Management for Founders"
                    src="/images/solution-founder-social.jpg"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <div className="badge-pill-dark" style={{ position: 'absolute', top: '10px', left: '10px' }}>
                    <span className="beacon-dot"></span>
                    <span className="font-label-caps">Primary // Founder Social</span>
                  </div>
                  <div className="badge-pill-dark" style={{ position: 'absolute', bottom: '10px', right: '10px' }}>
                    <span className="font-label-caps">EXECUTIVE VOICE</span>
                  </div>
                </div>
                <div style={{ marginTop: 'auto' }}>
                  <h3 className="font-headline-sm" style={{ color: 'var(--text-inverse)' }}>Social Media Management for Founders</h3>
                  <p className="font-body-sm" style={{ color: 'var(--on-primary-container)', marginTop: '4px' }}>
                    Turn founder expertise into authority with strategic positioning, executive content creation, and consistent audience growth.
                  </p>
                </div>
              </TiltCard>
            </div>
          </div>

          {/* 4. SECONDARY: Web Design (4 cols) */}
          <div className="services-card-item col-span-12 reveal-card" style={{ gridColumn: 'span 4' }}>
            <TiltCard
              className="card-cream"
              {...getServiceCardProps('Web Design')}
              maxTilt={5.5}
              style={{ height: '100%', display: 'flex', flexDirection: 'column', cursor: 'pointer' }}
            >
              <div className="services-card-img-wrap" style={{ aspectRatio: '16/10', borderRadius: 'var(--rounded-DEFAULT)', overflow: 'hidden', position: 'relative', marginBottom: 'var(--space-md)' }}>
                <img
                  alt="Web Design"
                  src="/images/services-web.jpg"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div className="badge-pill-dark" style={{ position: 'absolute', top: '10px', left: '10px' }}>
                  <span className="font-label-caps">Secondary // Web Design</span>
                </div>
              </div>
              <div style={{ marginTop: 'auto' }}>
                <h3 className="font-headline-sm">Web Design</h3>
                <p className="font-body-sm" style={{ marginTop: '4px' }}>Modern, conversion-focused website interfaces designed to build trust and turn visitors into customers.</p>
              </div>
            </TiltCard>
          </div>

          {/* 5. SECONDARY: WordPress Development (4 cols) */}
          <div className="services-card-item col-span-12 reveal-card" style={{ gridColumn: 'span 4' }}>
            <TiltCard
              className="card-cream"
              {...getServiceCardProps('WordPress Development')}
              maxTilt={5.5}
              style={{ height: '100%', display: 'flex', flexDirection: 'column', cursor: 'pointer' }}
            >
              <div className="services-card-img-wrap" style={{ aspectRatio: '16/10', borderRadius: 'var(--rounded-DEFAULT)', overflow: 'hidden', position: 'relative', marginBottom: 'var(--space-md)' }}>
                <img
                  alt="WordPress Development"
                  src="/images/solution-wordpress.jpg"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div className="badge-pill-dark" style={{ position: 'absolute', top: '10px', left: '10px' }}>
                  <span className="font-label-caps">Secondary // WordPress</span>
                </div>
                <div className="badge-pill-dark" style={{ position: 'absolute', bottom: '10px', right: '10px' }}>
                  <span className="font-label-caps">FAST • SEO-READY</span>
                </div>
              </div>
              <div style={{ marginTop: 'auto' }}>
                <h3 className="font-headline-sm">WordPress Development</h3>
                <p className="font-body-sm" style={{ marginTop: '4px' }}>Fast, secure, SEO-friendly WordPress websites engineered from approved designs so your team can update effortlessly.</p>
              </div>
            </TiltCard>
          </div>

          {/* 6. SECONDARY: App Design (4 cols) */}
          <div className="services-card-item col-span-12 reveal-card" style={{ gridColumn: 'span 4' }}>
            <TiltCard
              className="card-cream"
              {...getServiceCardProps('App Design')}
              maxTilt={5.5}
              style={{ height: '100%', display: 'flex', flexDirection: 'column', cursor: 'pointer' }}
            >
              <div className="services-card-img-wrap" style={{ aspectRatio: '16/10', borderRadius: 'var(--rounded-DEFAULT)', overflow: 'hidden', position: 'relative', marginBottom: 'var(--space-md)' }}>
                <img
                  alt="App Design"
                  src="/images/solution-app-design.jpg"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div className="badge-dispatch" style={{ position: 'absolute', top: '10px', left: '10px', background: 'rgba(250,249,245,0.92)' }}>
                  <span className="font-label-caps">Secondary // App Design</span>
                </div>
              </div>
              <div style={{ marginTop: 'auto' }}>
                <h3 className="font-headline-sm">App Design</h3>
                <p className="font-body-sm" style={{ marginTop: '4px' }}>Intuitive mobile and web application UX/UI crafted around effortless user journeys, clarity, and tactile polish.</p>
              </div>
            </TiltCard>
          </div>

          {/* 7. SECONDARY: Platform Development (6 cols) */}
          <div className="services-card-item col-span-12 reveal-card" style={{ gridColumn: 'span 6' }}>
            <TiltCard
              className="card-cream"
              {...getServiceCardProps('Platform Development')}
              maxTilt={5}
              style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', backgroundColor: 'var(--surface-container-high)', cursor: 'pointer' }}
            >
              <div>
                <div className="badge-dispatch" style={{ background: 'var(--surface)', marginBottom: 'var(--space-md)' }}>
                  <span className="material-symbols-outlined" style={{ color: 'var(--accent-coral)', fontSize: '18px' }}>layers</span>
                  <span className="font-label-caps">Secondary // Platform Development</span>
                </div>
                <h3 className="font-headline-sm">Platform Development</h3>
                <p className="font-body-sm" style={{ marginTop: '4px' }}>Scalable custom web platforms, interactive portals, and full-stack software engineered for high reliability and real-world impact.</p>
              </div>

              {/* Verified Partnership Callout */}
              <div style={{ background: 'var(--surface)', padding: 'var(--space-md)', borderRadius: 'var(--rounded-DEFAULT)', marginTop: 'var(--space-md)', boxShadow: 'var(--shadow-subtle)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                  <img
                    alt="Mind Empowered Logo"
                    src="/brand/mind-empowered.png"
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      objectFit: 'contain',
                      background: '#FFFFFF',
                      padding: '2px',
                      border: '1px solid var(--border-subtle)',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                      flexShrink: 0
                    }}
                  />
                  <div>
                    <p className="font-label-caps" style={{ fontWeight: 'bold' }}>Mind Empowered Partner</p>
                    <p className="font-body-sm" style={{ fontSize: '11px', color: 'var(--outline)' }}>Verified Collaboration</p>
                  </div>
                </div>
                <p className="font-body-sm" style={{ fontStyle: 'italic' }}>
                  &ldquo;Through this collaboration, we deliver high-quality digital solutions and interactive web platforms that drive real impact.&rdquo;
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--accent-coral)', marginTop: '8px' }}>
                  <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>check_circle</span>
                  <span className="font-label-caps">Verified Development Partnership</span>
                </div>
              </div>
            </TiltCard>
          </div>

          {/* 8. SECONDARY: Digital Marketing (6 cols) */}
          <div className="services-card-item col-span-12 reveal-card" style={{ gridColumn: 'span 6' }}>
            <TiltCard
              className="card-cream"
              {...getServiceCardProps('Digital Marketing')}
              maxTilt={5}
              style={{ height: '100%', display: 'flex', flexDirection: 'column', cursor: 'pointer' }}
            >
              <div className="services-card-img-wrap" style={{ aspectRatio: '16/9', borderRadius: 'var(--rounded-DEFAULT)', overflow: 'hidden', position: 'relative', marginBottom: 'var(--space-md)' }}>
                <img
                  alt="Digital Marketing"
                  src="/images/solution-digital-marketing.jpg"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div className="badge-dispatch" style={{ position: 'absolute', top: '10px', left: '10px', background: 'rgba(250,249,245,0.92)' }}>
                  <span className="material-symbols-outlined" style={{ color: 'var(--accent-coral)', fontSize: '16px' }}>campaign</span>
                  <span className="font-label-caps">Secondary // Digital Marketing</span>
                </div>
                <div className="badge-pill-dark" style={{ position: 'absolute', bottom: '10px', right: '10px' }}>
                  <span className="font-label-caps">SOCIAL MEDIA • GRAPHIC DESIGN</span>
                </div>
              </div>
              <div style={{ marginTop: 'auto' }}>
                <h3 className="font-headline-sm">Digital Marketing</h3>
                <p className="font-body-sm" style={{ marginTop: '4px' }}>Full-spectrum social media management and dedicated graphic design — posters, banners, campaign visuals, and content built to grow your reach.</p>
              </div>
            </TiltCard>
          </div>
        </div>

        {/* Mobile Swipe Pagination & Dot Tracker */}
        <div className="services-mobile-pagination">
          <div className="services-mobile-swipe-hint">
            <span className="material-symbols-outlined animate-pulse-soft" style={{ fontSize: '16px', color: 'var(--accent-coral)' }}>swipe</span>
            <span className="font-label-caps" style={{ fontSize: '11px', letterSpacing: '0.12em', color: 'var(--text-secondary)' }}>
              Swipe to explore ({activeServiceSlide + 1} of 8)
            </span>
          </div>
          <div className="services-mobile-dots">
            {[0, 1, 2, 3, 4, 5, 6, 7].map((idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => scrollToServiceSlide(idx)}
                className={`services-dot ${activeServiceSlide === idx ? 'active' : ''}`}
                aria-label={`Go to service ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* FRAME 4: SYSTEM METHODOLOGY TIMELINE */}
      <section className="section-padding" style={{ backgroundColor: 'var(--surface-container-low)' }}>
        <div className="container-max grid-12" style={{ alignItems: 'center' }}>
          {/* Left Column: Interactive Timeline */}
          <div className="col-span-12" style={{ gridColumn: 'span 6' }}>
            <span className="font-label-caps reveal-fade" style={{ color: 'var(--accent-coral)', fontWeight: 'bold' }}>
              System Methodology
            </span>
            <h2 className="font-headline-lg reveal-headline" style={{ marginTop: '8px', marginBottom: 'var(--space-xl)' }}>
              Automation that scales.<br />Design that converts.
            </h2>

            <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 'var(--space-xl)' }}>
              {/* Vertical timeline line passing through the exact mathematical center of dots */}
              <div
                style={{
                  position: 'absolute',
                  left: '16px',
                  top: '12px',
                  bottom: '24px',
                  width: '2px',
                  background: 'var(--outline-variant)',
                  transform: 'translateX(-50%)',
                  zIndex: 0
                }}
              ></div>

              {timelineSteps.map((step, idx) => {
                const isActive = activeStep === idx;
                return (
                  <div
                    key={step.num}
                    onClick={() => setActiveStep(idx)}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '16px',
                      cursor: 'pointer',
                      opacity: isActive ? 1 : 0.55,
                      transition: 'opacity var(--transition-fast)',
                      position: 'relative',
                      zIndex: 1
                    }}
                  >
                    {/* Fixed 32px column for dot to guarantee exact 16px center alignment with vertical line */}
                    <div
                      style={{
                        width: '32px',
                        height: '24px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0
                      }}
                    >
                      <div
                        style={{
                          width: '12px',
                          height: '12px',
                          borderRadius: '50%',
                          backgroundColor: isActive ? 'var(--accent-coral)' : 'var(--outline)',
                          boxShadow: isActive ? '0 0 0 4px var(--accent-coral-dim)' : 'none',
                          transition: 'all var(--transition-fast)'
                        }}
                      ></div>
                    </div>

                    <div>
                      <h3 className="font-headline-sm" style={{ color: isActive ? 'var(--primary)' : 'var(--outline)' }}>
                        {step.num}. {step.title}
                      </h3>
                      <p className="font-body-md" style={{ marginTop: '4px' }}>
                        {step.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Studio Terminal Direct Input Simulation */}
          <div className="col-span-12" style={{ gridColumn: 'span 6' }}>
            <div
              className="studio-terminal-frame"
              style={{
                backgroundColor: 'rgba(226, 227, 223, 0.5)',
                borderRadius: 'var(--rounded-xl)',
                padding: 'clamp(1rem, 3vw, 2.5rem)',
                position: 'relative',
                overflow: 'hidden',
                minHeight: '420px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  width: '280px',
                  height: '280px',
                  borderRadius: '50%',
                  background: 'var(--accent-coral-glow)',
                  filter: 'blur(70px)',
                  top: '-40px',
                  right: '-40px'
                }}
              ></div>

              <div
                key={timelineSteps[activeStep].num}
                className="view-transition-in"
                style={{
                  width: '100%',
                  maxWidth: '460px',
                  backgroundColor: 'var(--surface-container-lowest)',
                  borderRadius: 'var(--rounded-lg)',
                  padding: 'clamp(0.75rem, 3vw, 1.5rem)',
                  boxShadow: 'var(--shadow-card)',
                  position: 'relative',
                  zIndex: 2
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '12px', marginBottom: '14px', flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span className="beacon-dot animate-pulse-soft"></span>
                    <span className="font-label-caps" style={{ fontWeight: 'bold' }}>
                      {timelineSteps[activeStep].num} // {timelineSteps[activeStep].tag}
                    </span>
                  </div>
                  <span className="font-label-caps" style={{ color: 'var(--accent-coral)', fontWeight: 700 }}>
                    {timelineSteps[activeStep].status}
                  </span>
                </div>

                <h4 className="font-headline-sm" style={{ fontSize: '19px', marginBottom: '6px', color: 'var(--primary)' }}>
                  {timelineSteps[activeStep].cardTitle}
                </h4>

                <p className="font-body-sm" style={{ color: 'var(--on-surface-variant)', marginBottom: '14px', lineHeight: 1.55 }}>
                  {timelineSteps[activeStep].summary}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '16px' }}>
                  {timelineSteps[activeStep].deliverables.map((item) => (
                    <span
                      key={item}
                      className="font-label-caps"
                      style={{
                        fontSize: '10px',
                        padding: '4px 10px',
                        borderRadius: '9999px',
                        backgroundColor: 'var(--surface-container-low)',
                        border: '1px solid var(--border-subtle)',
                        color: 'var(--primary)'
                      }}
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div style={{ position: 'relative', display: 'flex', alignItems: 'center', marginBottom: '12px' }}>
                  <input
                    type="text"
                    readOnly
                    value={timelineSteps[activeStep].prompt}
                    style={{
                      width: '100%',
                      backgroundColor: 'var(--surface-container-low)',
                      borderRadius: 'var(--rounded-full)',
                      padding: '12px 48px 12px 16px',
                      fontSize: '13px',
                      color: 'var(--primary)',
                      fontFamily: 'var(--font-mono)'
                    }}
                  />
                  <button
                    type="button"
                    aria-label="Next methodology step"
                    onClick={() => setActiveStep((prev) => (prev + 1) % timelineSteps.length)}
                    style={{
                      position: 'absolute',
                      right: '6px',
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--accent-coral)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#fff',
                      cursor: 'pointer'
                    }}
                  >
                    <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>arrow_forward</span>
                  </button>
                </div>

                {/* Step Switcher Pills */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    {timelineSteps.map((step, idx) => (
                      <button
                        key={step.num}
                        type="button"
                        onClick={() => setActiveStep(idx)}
                        className="font-label-caps"
                        style={{
                          fontSize: '10px',
                          padding: '3px 9px',
                          borderRadius: '9999px',
                          cursor: 'pointer',
                          border: activeStep === idx ? '1px solid var(--accent-coral)' : '1px solid var(--border-subtle)',
                          backgroundColor: activeStep === idx ? 'var(--accent-coral)' : 'transparent',
                          color: activeStep === idx ? '#fff' : 'var(--outline)',
                          transition: 'all var(--transition-fast)'
                        }}
                      >
                        {step.num}
                      </button>
                    ))}
                  </div>
                  <span className="font-label-caps" style={{ fontSize: '10px', color: 'var(--outline)' }}>
                    STEP {activeStep + 1} OF {timelineSteps.length}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FRAME 5: DESIGN WITH PURPOSE (DARK MONOLITH) */}
      <section className="section-padding container-max">
        <div
          className="card-monolith"
          style={{
            padding: 'var(--space-3xl) var(--space-xl)',
            borderRadius: 'var(--rounded-xl)'
          }}
        >
          <div
            style={{
              position: 'absolute',
              right: '-80px',
              bottom: '-80px',
              width: '400px',
              height: '400px',
              borderRadius: '50%',
              backgroundColor: 'var(--accent-coral-glow)',
              filter: 'blur(100px)',
              pointerEvents: 'none'
            }}
          ></div>

          <div className="grid-12" style={{ alignItems: 'center', position: 'relative', zIndex: 2 }}>
            <div className="col-span-12" style={{ gridColumn: 'span 7' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: 'var(--space-md)', flexWrap: 'wrap' }}>
                <div className="badge-pill-dark" style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid var(--border-glass)', padding: '6px 14px', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                  <img
                    alt="Mind Empowered"
                    src="/brand/mind-empowered.png"
                    style={{ width: '22px', height: '22px', borderRadius: '50%', objectFit: 'contain', background: '#FFFFFF', padding: '1px' }}
                  />
                  <span className="font-label-caps" style={{ color: '#FFFFFF' }}>Our Development Partnership</span>
                  <span className="beacon-dot animate-ping-radar" style={{ width: '6px', height: '6px', marginLeft: '4px' }}></span>
                </div>
              </div>
              <h2 className="font-headline-lg" style={{ color: 'var(--text-inverse)', marginBottom: 'var(--space-md)' }}>
                Cyber Aliens × Mind Empowered
              </h2>
              <p className="font-body-lg" style={{ color: 'var(--tertiary-fixed)', maxWidth: '580px', marginBottom: 'var(--space-xl)', lineHeight: 1.6 }}>
                Cyber Aliens works in partnership with <strong style={{ color: '#fff' }}>Mind Empowered</strong>, a non-profit organization. Through this collaboration, we deliver high-quality digital solutions while generating sustainable revenue to support the NGO’s mission. The projects include work completed by both Cyber Aliens and Mind Empowered.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-md)' }}>
                <button className="btn btn-ghost-dark" onClick={() => navigate('/impact')}>
                  <span>Meet Our Partner</span>
                  <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>north_east</span>
                </button>
                <button className="btn btn-secondary" onClick={() => navigate('/impact')}>
                  <span>See The Impact</span>
                </button>
              </div>
            </div>

            <div className="partnership-metrics-col col-span-12" style={{ gridColumn: 'span 5', display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
              <div style={{ background: 'rgba(255, 255, 255, 0.05)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', padding: 'var(--space-lg)', borderRadius: 'var(--rounded-lg)', border: '1px solid var(--border-glass)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-sm)' }}>
                  <span className="font-label-caps" style={{ color: 'var(--accent-coral)' }}>Mind Empowered Initiative</span>
                  <span className="material-symbols-outlined" style={{ color: 'var(--accent-coral)' }}>volunteer_activism</span>
                </div>
                <div className="font-headline-lg" style={{ fontSize: '34px', lineHeight: '40px', color: 'var(--text-inverse)' }}>
                  Shared Mission
                </div>
                <p className="font-body-sm" style={{ color: 'var(--tertiary-fixed)', marginTop: '6px' }}>
                  Commercial studio work generates sustainable revenue to support Mind Empowered’s youth and mental health mission.
                </p>
              </div>

              <div
                role="button"
                tabIndex={0}
                data-cursor="explore"
                onClick={() => navigate('/impact')}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    navigate('/impact');
                  }
                }}
                style={{ background: 'rgba(255, 255, 255, 0.05)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', padding: 'var(--space-md) var(--space-lg)', borderRadius: 'var(--rounded-lg)', border: '1px solid var(--border-glass)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span className="material-symbols-outlined" style={{ color: 'var(--accent-coral)', fontSize: '24px' }}>public</span>
                  <div>
                    <p className="font-label-md" style={{ color: '#fff', fontWeight: 'bold' }}>Global Impact Metric</p>
                    <p className="font-body-sm" style={{ color: 'var(--tertiary-fixed)', fontSize: '12px' }}>1,400+ Students Mentored to Date</p>
                  </div>
                </div>
                <span className="material-symbols-outlined" style={{ color: 'var(--tertiary-fixed)' }}>arrow_forward</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FRAME 6: PORTFOLIO ARCHIVE (BENTO GRID) */}
      <section className="section-padding container-max">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 'var(--space-2xl)' }}>
          <div>
            <span className="font-label-caps reveal-fade" style={{ color: 'var(--accent-coral)', display: 'block', marginBottom: 'var(--space-xs)' }}>
              Portfolio Archive
            </span>
            <h2 className="font-headline-lg reveal-headline">Selected work</h2>
          </div>
          <button className="btn btn-surface btn-sm" onClick={() => navigate('/work')}>
            <span>View All Work</span>
            <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>arrow_forward</span>
          </button>
        </div>

        <div className="grid-12 reveal-stagger">
          {/* 1. Dhriti (7 cols) */}
          <div className="col-span-12 reveal-card" style={{ gridColumn: 'span 7' }}>
            <a
              href="/work/dhriti"
              onClick={(e) => {
                e.preventDefault();
                navigate('/work/dhriti');
              }}
              className="card-cream"
              data-cursor="explore"
              style={{ height: '100%', cursor: 'pointer', display: 'flex', flexDirection: 'column', textDecoration: 'none', color: 'inherit' }}
            >
              <div style={{ aspectRatio: '16/10', borderRadius: 'var(--rounded-DEFAULT)', overflow: 'hidden', position: 'relative', marginBottom: 'var(--space-md)' }}>
                <img
                  alt="Dhriti"
                  src="/work/dhriti/01-desktop-hero.jpg"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div className="badge-pill-dark" style={{ position: 'absolute', top: '12px', left: '12px' }}>
                  <span className="font-label-caps">Youth Mental Health // Festival Hub</span>
                </div>
                <div className="badge-pill-dark" style={{ position: 'absolute', bottom: '12px', right: '12px' }}>
                  <span className="font-label-caps">CASE STUDY</span>
                  <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>arrow_forward</span>
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px', marginTop: 'auto' }}>
                <div>
                  <h3 className="font-headline-sm">Dhriti</h3>
                  <p className="font-body-sm" style={{ marginTop: '4px' }}>Kerala&apos;s first community-led mental health festival website (Feb 14, 2026) with workshops, speakers, gallery, FAQs, and volunteer onboarding.</p>
                </div>
                <span className="font-label-caps" style={{ color: 'var(--outline)', flexShrink: 0 }}>2026</span>
              </div>
            </a>
          </div>

          {/* 2. Roseann Atelier (5 cols) */}
          <div className="col-span-12 reveal-card" style={{ gridColumn: 'span 5' }}>
            <a
              href="/work/roseann"
              onClick={(e) => {
                e.preventDefault();
                navigate('/work/roseann');
              }}
              className="card-cream"
              data-cursor="explore"
              style={{ height: '100%', cursor: 'pointer', display: 'flex', flexDirection: 'column', textDecoration: 'none', color: 'inherit' }}
            >
              <div style={{ aspectRatio: '16/10', borderRadius: 'var(--rounded-DEFAULT)', overflow: 'hidden', position: 'relative', marginBottom: 'var(--space-md)' }}>
                <img
                  alt="Roseann Atelier"
                  src="/work/roseann/01-cover.jpg"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div className="badge-pill-dark" style={{ position: 'absolute', top: '12px', left: '12px' }}>
                  <span className="font-label-caps">Haute Joaillerie // Atelier</span>
                </div>
                <div className="badge-pill-dark" style={{ position: 'absolute', bottom: '12px', right: '12px' }}>
                  <span className="font-label-caps">CASE STUDY</span>
                  <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>arrow_forward</span>
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px', marginTop: 'auto' }}>
                <div>
                  <h3 className="font-headline-sm">Roseann Atelier</h3>
                  <p className="font-body-sm" style={{ marginTop: '4px' }}>Bespoke structural design sanctuary and digital flagship celebrating gothic geometry and architectural jewelry.</p>
                </div>
                <span className="font-label-caps" style={{ color: 'var(--outline)', flexShrink: 0 }}>2025</span>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* FRAME 7: PROCESS (HOW CYBER ALIENS WORK) */}
      <section id="process" className="section-padding" style={{ backgroundColor: 'var(--surface-container-low)' }}>
        <div className="container-max">
          <div style={{ marginBottom: 'var(--space-2xl)' }}>
            <span className="font-label-caps reveal-fade" style={{ color: 'var(--accent-coral)', display: 'block', marginBottom: 'var(--space-xs)' }}>
              // HOW CYBER ALIENS WORK
            </span>
            <h2 className="font-headline-lg reveal-headline">What happens when you come onboard</h2>
            <p className="font-body-md reveal-fade" style={{ color: 'var(--text-secondary)', marginTop: '6px' }}>
              Our clear and efficient process for every project.
            </p>
          </div>

          <div className="reveal-stagger" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))', gap: 'var(--space-md)' }}>
            {[
              { num: '01', title: 'Kickoff Meeting', desc: 'We initiate the process with a call to understand your business goals, workflows, and outcomes. You join our WhatsApp group, complete a quick onboarding form, and we get started.' },
              { num: '02', title: 'Discovery & System Mapping', desc: 'We audit your processes, audience, and market. Based on this, we map the right architecture — whether for automation, content pipelines, web/app design, or platform builds.' },
              { num: '03', title: 'Architecture & Design', desc: 'Our team drafts the workflow blueprints, UI/UX wireframes, content frameworks, or visual concepts depending on the scope. You review everything and share feedback.', active: true },
              { num: '04', title: 'Build, Automate & Execute', desc: 'We bring your project to life — engineering automations, launching WordPress or custom platforms, setting up automated content, and running founder & brand marketing.' },
              { num: '05', title: 'Delivery, Launch & Support', desc: 'Once approved, we deploy your automations, launch your website or platform, and activate ongoing social and growth support as your business scales.' }
            ].map((step) => (
              <div
                key={step.num}
                className="reveal-card"
                style={{
                  background: 'var(--surface)',
                  padding: 'var(--space-lg)',
                  borderRadius: 'var(--rounded-DEFAULT)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  boxShadow: step.active ? 'var(--shadow-card)' : 'var(--shadow-subtle)',
                  border: step.active ? '2px solid var(--accent-coral)' : '1px solid var(--border-subtle)'
                }}
              >
                <div>
                  <span className="font-headline-sm" style={{ color: step.active ? 'var(--accent-coral)' : 'var(--outline-variant)', display: 'block', marginBottom: 'var(--space-md)' }}>
                    {step.num}
                  </span>
                  <h3 className="font-headline-sm" style={{ fontSize: '18px', marginBottom: '6px' }}>{step.title}</h3>
                  <p className="font-body-sm">{step.desc}</p>
                </div>
                <div style={{ width: '100%', height: '4px', background: step.active ? 'var(--accent-coral)' : 'var(--surface-container)', marginTop: 'var(--space-lg)', borderRadius: '9999px' }}></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FRAME 8: ABOUT STUDIO & LEADERSHIP TRIAD */}
      <section id="about" className="section-padding container-max">
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: 'var(--space-3xl)' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 16px',
              borderRadius: '9999px',
              background: '#FFFFFF',
              border: '1px solid var(--border-subtle)',
              boxShadow: '0 2px 8px rgba(0,0,0,0.02)',
              marginBottom: '1.25rem'
            }}
          >
            <span
              style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                backgroundColor: 'var(--accent-coral)',
                display: 'inline-block'
              }}
            />
            <span
              className="font-label-caps"
              style={{
                fontSize: '11px',
                fontWeight: 700,
                letterSpacing: '0.12em',
                color: 'var(--text-secondary)'
              }}
            >
              // CORE STUDIO COLLECTIVE
            </span>
          </div>

          <h2
            className="font-display-xl"
            style={{
              fontSize: 'clamp(34px, 4.5vw, 56px)',
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: '-0.035em',
              color: 'var(--text-primary)',
              margin: '0 0 1rem 0'
            }}
          >
            Three partners.<br />Zero agency bloat.
          </h2>

          <p
            className="font-body-md"
            style={{
              color: 'var(--text-secondary)',
              fontSize: '16px',
              maxWidth: '640px',
              lineHeight: 1.6,
              margin: '0 auto'
            }}
          >
            Cyber Aliens is deliberately engineered as a lean, senior-only collective. Every automation pipeline, software build, and client growth strategy is led directly by our three core partners.
          </p>
        </div>

        {/* 3 Team Member Cards Grid (Horizontal Swipeable Carousel on Mobile) */}
        <div
          ref={partnersTrackRef}
          onScroll={handlePartnersScroll}
          className="partners-carousel-track"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: '24px',
            marginBottom: 'var(--space-2xl)'
          }}
        >
          {/* MEMBER 1: SAI KRISHNA */}
          <div
            className="partner-card-item"
            style={{
              background: '#FFFFFF',
              border: '1px solid var(--border-subtle)',
              borderRadius: '24px',
              padding: '28px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.02)',
              transition: 'transform var(--transition-fast), border-color var(--transition-fast), box-shadow var(--transition-fast)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-3px)';
              e.currentTarget.style.borderColor = 'rgba(17, 17, 17, 0.2)';
              e.currentTarget.style.boxShadow = '0 12px 30px rgba(0, 0, 0, 0.05)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.borderColor = 'var(--border-subtle)';
              e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.02)';
            }}
          >
            <div>
              {/* Architectural Avatar Frame */}
              <div
                style={{
                  height: '240px',
                  borderRadius: '16px',
                  background: 'radial-gradient(circle at 70% 30%, #1c1d24 0%, #0c0d12 100%)',
                  position: 'relative',
                  overflow: 'hidden',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '20px',
                  border: '1px solid rgba(255, 255, 255, 0.08)'
                }}
              >
                {/* Background Crosshairs & Grid Lines */}
                <div style={{ position: 'absolute', top: '12px', left: '12px', color: 'rgba(255,255,255,0.2)', fontSize: '12px', fontFamily: 'monospace' }}>+</div>
                <div style={{ position: 'absolute', top: '12px', right: '12px', color: 'rgba(255,255,255,0.2)', fontSize: '12px', fontFamily: 'monospace' }}>+</div>
                <div style={{ position: 'absolute', bottom: '12px', left: '12px', color: 'rgba(255,255,255,0.2)', fontSize: '12px', fontFamily: 'monospace' }}>+</div>
                <div style={{ position: 'absolute', bottom: '12px', right: '12px', color: 'rgba(255,255,255,0.2)', fontSize: '12px', fontFamily: 'monospace' }}>+</div>

                {/* Concentric Vector Geometry */}
                <svg
                  width="190"
                  height="190"
                  viewBox="0 0 100 100"
                  style={{ position: 'absolute', opacity: 0.14 }}
                >
                  <circle cx="50" cy="50" r="46" fill="none" stroke="#FFFFFF" strokeWidth="0.8" strokeDasharray="3 3"/>
                  <circle cx="50" cy="50" r="38" fill="none" stroke="#FFFFFF" strokeWidth="0.6"/>
                  <line x1="50" y1="0" x2="50" y2="100" stroke="#FFFFFF" strokeWidth="0.5"/>
                  <line x1="0" y1="50" x2="100" y2="50" stroke="#FFFFFF" strokeWidth="0.5"/>
                </svg>

                {/* Portrait Photo */}
                <div
                  style={{
                    width: '146px',
                    height: '146px',
                    borderRadius: '50%',
                    overflow: 'hidden',
                    position: 'relative',
                    zIndex: 2,
                    border: '2px solid rgba(255, 255, 255, 0.22)',
                    boxShadow: '0 14px 34px rgba(0, 0, 0, 0.5)'
                  }}
                >
                  <img
                    alt="Sai Krishna"
                    src="/team/Sai%20krishna.jpeg"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: '50% 15%'
                    }}
                  />
                </div>

                {/* Top Corner Badges */}
                <div
                  style={{
                    position: 'absolute',
                    top: '12px',
                    left: '14px',
                    background: 'rgba(0,0,0,0.6)',
                    backdropFilter: 'blur(8px)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '9999px',
                    padding: '3px 10px',
                    fontSize: '10px',
                    fontFamily: 'monospace',
                    color: 'var(--accent-coral)',
                    fontWeight: 700,
                    zIndex: 3
                  }}
                >
                  01 // BIZ DEV
                </div>

                <div
                  style={{
                    position: 'absolute',
                    top: '12px',
                    right: '14px',
                    background: 'rgba(0,0,0,0.6)',
                    backdropFilter: 'blur(8px)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '9999px',
                    padding: '3px 10px',
                    fontSize: '10px',
                    fontFamily: 'monospace',
                    color: 'rgba(255,255,255,0.7)',
                    zIndex: 3
                  }}
                >
                  INDIA HQ • UTC+5:30
                </div>

                {/* Bottom Status Pill */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: '12px',
                    left: '14px',
                    background: 'rgba(0,0,0,0.7)',
                    backdropFilter: 'blur(8px)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    borderRadius: '9999px',
                    padding: '3px 10px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    zIndex: 3
                  }}
                >
                  <span style={{ width: '5px', height: '5px', borderRadius: '50%', backgroundColor: 'var(--accent-coral)' }}></span>
                  <span style={{ fontSize: '10px', color: '#FFFFFF', fontWeight: 600, letterSpacing: '0.06em' }}>
                    BUSINESS DEVELOPMENT &amp; GROWTH
                  </span>
                </div>
              </div>

              {/* Name & Title */}
              <h3
                className="font-headline-sm"
                style={{
                  fontSize: '22px',
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                  margin: '0 0 4px 0'
                }}
              >
                Sai Krishna
              </h3>
              <p
                className="font-label-caps"
                style={{
                  color: 'var(--accent-coral)',
                  fontSize: '11px',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  marginBottom: '12px'
                }}
              >
                PARTNER // BUSINESS DEVELOPMENT
              </p>

              {/* Bio */}
              <p
                style={{
                  fontSize: '13.5px',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.6,
                  marginBottom: '18px'
                }}
              >
                Leads business development, strategic partnerships, and client growth at Cyber Aliens—connecting founders and brands with tailored process automation, content systems, and digital solutions.
              </p>

              {/* Stack Chips */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '20px' }}>
                {['Business Growth', 'Client Strategy', 'Partnerships', 'Founder Outreach'].map((s, idx) => (
                  <span
                    key={idx}
                    style={{
                      fontSize: '11px',
                      background: 'var(--surface-container-low)',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: '9999px',
                      padding: '4px 10px',
                      color: 'var(--text-primary)',
                      fontWeight: 500
                    }}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {/* Social / Direct Link */}
            <div
              style={{
                paddingTop: '16px',
                borderTop: '1px solid var(--border-subtle)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                fontSize: '12px'
              }}
            >
              <span style={{ color: 'var(--text-secondary)', fontFamily: 'monospace' }}>BUSINESS DEVELOPMENT</span>
              <a
                href="/proposal"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/proposal');
                }}
                style={{
                  color: 'var(--text-primary)',
                  textDecoration: 'none',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                <span>Direct Dispatch</span>
                <span>↗</span>
              </a>
            </div>
          </div>

          {/* MEMBER 2: ABIRAM T BIJOY */}
          <div
            className="partner-card-item"
            style={{
              background: '#FFFFFF',
              border: '1px solid var(--border-subtle)',
              borderRadius: '24px',
              padding: '28px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.02)',
              transition: 'transform var(--transition-fast), border-color var(--transition-fast), box-shadow var(--transition-fast)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-3px)';
              e.currentTarget.style.borderColor = 'rgba(17, 17, 17, 0.2)';
              e.currentTarget.style.boxShadow = '0 12px 30px rgba(0, 0, 0, 0.05)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.borderColor = 'var(--border-subtle)';
              e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.02)';
            }}
          >
            <div>
              {/* Architectural Avatar Frame */}
              <div
                style={{
                  height: '240px',
                  borderRadius: '16px',
                  background: 'radial-gradient(circle at 30% 70%, #1f1b24 0%, #0c0d12 100%)',
                  position: 'relative',
                  overflow: 'hidden',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '20px',
                  border: '1px solid rgba(255, 255, 255, 0.08)'
                }}
              >
                {/* Background Crosshairs & Grid Lines */}
                <div style={{ position: 'absolute', top: '12px', left: '12px', color: 'rgba(255,255,255,0.2)', fontSize: '12px', fontFamily: 'monospace' }}>+</div>
                <div style={{ position: 'absolute', top: '12px', right: '12px', color: 'rgba(255,255,255,0.2)', fontSize: '12px', fontFamily: 'monospace' }}>+</div>
                <div style={{ position: 'absolute', bottom: '12px', left: '12px', color: 'rgba(255,255,255,0.2)', fontSize: '12px', fontFamily: 'monospace' }}>+</div>
                <div style={{ position: 'absolute', bottom: '12px', right: '12px', color: 'rgba(255,255,255,0.2)', fontSize: '12px', fontFamily: 'monospace' }}>+</div>

                {/* Concentric Vector Geometry */}
                <svg
                  width="190"
                  height="190"
                  viewBox="0 0 100 100"
                  style={{ position: 'absolute', opacity: 0.14 }}
                >
                  <polygon points="50,5 95,90 5,90" fill="none" stroke="#FFFFFF" strokeWidth="0.8"/>
                  <circle cx="50" cy="56" r="34" fill="none" stroke="#FFFFFF" strokeWidth="0.6"/>
                  <line x1="0" y1="56" x2="100" y2="56" stroke="#FFFFFF" strokeWidth="0.5"/>
                </svg>

                {/* Portrait Photo */}
                <div
                  style={{
                    width: '146px',
                    height: '146px',
                    borderRadius: '50%',
                    overflow: 'hidden',
                    position: 'relative',
                    zIndex: 2,
                    border: '2px solid rgba(255, 255, 255, 0.22)',
                    boxShadow: '0 14px 34px rgba(0, 0, 0, 0.5)',
                    background: '#2b2c30'
                  }}
                >
                  <img
                    alt="Abiram T Bijoy"
                    src="/team/Abiram%20T%20Bijoy.png"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: '50% 14%'
                    }}
                  />
                </div>

                {/* Top Corner Badges */}
                <div
                  style={{
                    position: 'absolute',
                    top: '12px',
                    left: '14px',
                    background: 'rgba(0,0,0,0.6)',
                    backdropFilter: 'blur(8px)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '9999px',
                    padding: '3px 10px',
                    fontSize: '10px',
                    fontFamily: 'monospace',
                    color: 'var(--accent-coral)',
                    fontWeight: 700,
                    zIndex: 3
                  }}
                >
                  02 // SOFTWARE
                </div>

                <div
                  style={{
                    position: 'absolute',
                    top: '12px',
                    right: '14px',
                    background: 'rgba(0,0,0,0.6)',
                    backdropFilter: 'blur(8px)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '9999px',
                    padding: '3px 10px',
                    fontSize: '10px',
                    fontFamily: 'monospace',
                    color: 'rgba(255,255,255,0.7)',
                    zIndex: 3
                  }}
                >
                  INDIA HQ • UTC+5:30
                </div>

                {/* Bottom Status Pill */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: '12px',
                    left: '14px',
                    background: 'rgba(0,0,0,0.7)',
                    backdropFilter: 'blur(8px)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    borderRadius: '9999px',
                    padding: '3px 10px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    zIndex: 3
                  }}
                >
                  <span style={{ width: '5px', height: '5px', borderRadius: '50%', backgroundColor: '#10B981' }}></span>
                  <span style={{ fontSize: '10px', color: '#FFFFFF', fontWeight: 600, letterSpacing: '0.06em' }}>
                    SOFTWARE ARCHITECTURE &amp; AUTOMATION
                  </span>
                </div>
              </div>

              {/* Name & Title */}
              <h3
                className="font-headline-sm"
                style={{
                  fontSize: '22px',
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                  margin: '0 0 4px 0'
                }}
              >
                Abiram T Bijoy
              </h3>
              <p
                className="font-label-caps"
                style={{
                  color: 'var(--accent-coral)',
                  fontSize: '11px',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  marginBottom: '12px'
                }}
              >
                PARTNER // SOFTWARE LEAD
              </p>

              {/* Bio */}
              <p
                style={{
                  fontSize: '13.5px',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.6,
                  marginBottom: '18px'
                }}
              >
                Directs software engineering, business process automation pipelines, and full-stack platform development—delivering fast, resilient web systems, apps, and automated workflows.
              </p>

              {/* Stack Chips */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '20px' }}>
                {['Process Automation', 'Platform Dev', 'Full-Stack Web', 'System Architecture'].map((s, idx) => (
                  <span
                    key={idx}
                    style={{
                      fontSize: '11px',
                      background: 'var(--surface-container-low)',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: '9999px',
                      padding: '4px 10px',
                      color: 'var(--text-primary)',
                      fontWeight: 500
                    }}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {/* Social / Direct Link */}
            <div
              style={{
                paddingTop: '16px',
                borderTop: '1px solid var(--border-subtle)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                fontSize: '12px'
              }}
            >
              <span style={{ color: 'var(--text-secondary)', fontFamily: 'monospace' }}>SOFTWARE LEAD</span>
              <a
                href="/proposal"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/proposal');
                }}
                style={{
                  color: 'var(--text-primary)',
                  textDecoration: 'none',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                <span>Direct Dispatch</span>
                <span>↗</span>
              </a>
            </div>
          </div>

          {/* MEMBER 3: FATHIMA ASNA */}
          <div
            className="partner-card-item"
            style={{
              background: '#FFFFFF',
              border: '1px solid var(--border-subtle)',
              borderRadius: '24px',
              padding: '28px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.02)',
              transition: 'transform var(--transition-fast), border-color var(--transition-fast), box-shadow var(--transition-fast)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-3px)';
              e.currentTarget.style.borderColor = 'rgba(17, 17, 17, 0.2)';
              e.currentTarget.style.boxShadow = '0 12px 30px rgba(0, 0, 0, 0.05)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.borderColor = 'var(--border-subtle)';
              e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.02)';
            }}
          >
            <div>
              {/* Architectural Avatar Frame */}
              <div
                style={{
                  height: '240px',
                  borderRadius: '16px',
                  background: 'radial-gradient(circle at 60% 70%, #241c1f 0%, #0c0d12 100%)',
                  position: 'relative',
                  overflow: 'hidden',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '20px',
                  border: '1px solid rgba(255, 255, 255, 0.08)'
                }}
              >
                {/* Background Crosshairs & Grid Lines */}
                <div style={{ position: 'absolute', top: '12px', left: '12px', color: 'rgba(255,255,255,0.2)', fontSize: '12px', fontFamily: 'monospace' }}>+</div>
                <div style={{ position: 'absolute', top: '12px', right: '12px', color: 'rgba(255,255,255,0.2)', fontSize: '12px', fontFamily: 'monospace' }}>+</div>
                <div style={{ position: 'absolute', bottom: '12px', left: '12px', color: 'rgba(255,255,255,0.2)', fontSize: '12px', fontFamily: 'monospace' }}>+</div>
                <div style={{ position: 'absolute', bottom: '12px', right: '12px', color: 'rgba(255,255,255,0.2)', fontSize: '12px', fontFamily: 'monospace' }}>+</div>

                {/* Concentric Vector Geometry */}
                <svg
                  width="190"
                  height="190"
                  viewBox="0 0 100 100"
                  style={{ position: 'absolute', opacity: 0.14 }}
                >
                  <rect x="15" y="15" width="70" height="70" rx="10" fill="none" stroke="#FFFFFF" strokeWidth="0.8"/>
                  <circle cx="50" cy="50" r="36" fill="none" stroke="#FFFFFF" strokeWidth="0.6"/>
                  <line x1="15" y1="15" x2="85" y2="85" stroke="#FFFFFF" strokeWidth="0.5"/>
                </svg>

                {/* Portrait Photo */}
                <div
                  style={{
                    width: '146px',
                    height: '146px',
                    borderRadius: '50%',
                    overflow: 'hidden',
                    position: 'relative',
                    zIndex: 2,
                    border: '2px solid rgba(255, 255, 255, 0.22)',
                    boxShadow: '0 14px 34px rgba(0, 0, 0, 0.5)'
                  }}
                >
                  <img
                    alt="Fathima Asna"
                    src="/team/Asna.png"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'center center'
                    }}
                  />
                </div>

                {/* Top Corner Badges */}
                <div
                  style={{
                    position: 'absolute',
                    top: '12px',
                    left: '14px',
                    background: 'rgba(0,0,0,0.6)',
                    backdropFilter: 'blur(8px)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '9999px',
                    padding: '3px 10px',
                    fontSize: '10px',
                    fontFamily: 'monospace',
                    color: 'var(--accent-coral)',
                    fontWeight: 700,
                    zIndex: 3
                  }}
                >
                  03 // FDE
                </div>

                <div
                  style={{
                    position: 'absolute',
                    top: '12px',
                    right: '14px',
                    background: 'rgba(0,0,0,0.6)',
                    backdropFilter: 'blur(8px)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '9999px',
                    padding: '3px 10px',
                    fontSize: '10px',
                    fontFamily: 'monospace',
                    color: 'rgba(255,255,255,0.7)',
                    zIndex: 3
                  }}
                >
                  INDIA HQ • UTC+5:30
                </div>

                {/* Bottom Status Pill */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: '12px',
                    left: '14px',
                    background: 'rgba(0,0,0,0.7)',
                    backdropFilter: 'blur(8px)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    borderRadius: '9999px',
                    padding: '3px 10px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    zIndex: 3
                  }}
                >
                  <span style={{ width: '5px', height: '5px', borderRadius: '50%', backgroundColor: 'var(--accent-coral)' }}></span>
                  <span style={{ fontSize: '10px', color: '#FFFFFF', fontWeight: 600, letterSpacing: '0.06em' }}>
                    FORWARD DEPLOYED ENGINEERING
                  </span>
                </div>
              </div>

              {/* Name & Title */}
              <h3
                className="font-headline-sm"
                style={{
                  fontSize: '22px',
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                  margin: '0 0 4px 0'
                }}
              >
                Fathima Asna
              </h3>
              <p
                className="font-label-caps"
                style={{
                  color: 'var(--accent-coral)',
                  fontSize: '11px',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  marginBottom: '12px'
                }}
              >
                PARTNER // FORWARD DEPLOYED ENGINEER
              </p>

              {/* Bio */}
              <p
                style={{
                  fontSize: '13.5px',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.6,
                  marginBottom: '18px'
                }}
              >
                Operates as a Forward Deployed Engineer (FDE)—bridging clients and engineering to integrate systems, deploy tailored automation and software workflows, and deliver reliable production solutions on the ground.
              </p>

              {/* Stack Chips */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '20px' }}>
                {['Forward Deployment', 'Systems Integration', 'Client Engineering', 'Solution Delivery'].map((s, idx) => (
                  <span
                    key={idx}
                    style={{
                      fontSize: '11px',
                      background: 'var(--surface-container-low)',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: '9999px',
                      padding: '4px 10px',
                      color: 'var(--text-primary)',
                      fontWeight: 500
                    }}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {/* Social / Direct Link */}
            <div
              style={{
                paddingTop: '16px',
                borderTop: '1px solid var(--border-subtle)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                fontSize: '12px'
              }}
            >
              <span style={{ color: 'var(--text-secondary)', fontFamily: 'monospace' }}>FDE ENGINEER</span>
              <a
                href="/proposal"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/proposal');
                }}
                style={{
                  color: 'var(--text-primary)',
                  textDecoration: 'none',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                <span>Direct Dispatch</span>
                <span>↗</span>
              </a>
            </div>
          </div>
        </div>

        {/* Mobile Partners Swipe Pagination & Dot Tracker */}
        <div className="partners-mobile-pagination">
          <div className="partners-mobile-swipe-hint">
            <span className="material-symbols-outlined animate-pulse-soft" style={{ fontSize: '16px', color: 'var(--accent-coral)' }}>swipe</span>
            <span className="font-label-caps" style={{ fontSize: '11px', letterSpacing: '0.12em', color: 'var(--text-secondary)' }}>
              Swipe to explore partners ({activePartnerSlide + 1} of 3)
            </span>
          </div>
          <div className="partners-mobile-dots">
            {[0, 1, 2].map((idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => scrollToPartnerSlide(idx)}
                className={`partners-dot ${activePartnerSlide === idx ? 'active' : ''}`}
                aria-label={`Go to partner ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Operating Model Telemetry Strip */}
        <div
          style={{
            background: 'var(--surface-container-low)',
            border: '1px solid var(--border-subtle)',
            borderRadius: '20px',
            padding: '24px 32px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
            gap: '24px',
            alignItems: 'center'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: '#FFFFFF',
                border: '1px solid var(--border-subtle)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--accent-coral)'
              }}
            >
              <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>handshake</span>
            </div>
            <div>
              <div style={{ fontSize: '13.5px', fontWeight: 700, color: 'var(--text-primary)' }}>
                100% Direct Partner Execution
              </div>
              <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                Zero junior handoffs or outsourced offshore layers.
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: '#FFFFFF',
                border: '1px solid var(--border-subtle)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--accent-coral)'
              }}
            >
              <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>speed</span>
            </div>
            <div>
              <div style={{ fontSize: '13.5px', fontWeight: 700, color: 'var(--text-primary)' }}>
                Max 4 Active Deployments
              </div>
              <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                Strict quarter caps to ensure relentless craft and velocity.
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: '#FFFFFF',
                border: '1px solid var(--border-subtle)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--accent-coral)'
              }}
            >
              <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>bolt</span>
            </div>
            <div>
              <div style={{ fontSize: '13.5px', fontWeight: 700, color: 'var(--text-primary)' }}>
                Direct WhatsApp / Slack Comms
              </div>
              <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                Sub-2 hour partner response during production cycles.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FRAME 9: STUDIO INSIGHTS */}
      <section id="insights" className="section-padding container-max">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 'var(--space-2xl)' }}>
          <div>
            <span className="font-label-caps" style={{ color: 'var(--accent-coral)', display: 'block', marginBottom: 'var(--space-xs)' }}>
              Studio Journals
            </span>
            <h2 className="font-headline-lg">Latest insights</h2>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))', gap: 'var(--gutter)' }}>
          {insightPosts.map((post) => (
            <div key={post.slug} style={{ minWidth: 0 }}>
              <div
                role="button"
                tabIndex={0}
                data-cursor="explore"
                onClick={() => navigate(`/insights/${post.slug}`)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    navigate(`/insights/${post.slug}`);
                  }
                }}
                className="card-cream"
                style={{ height: '100%', display: 'flex', flexDirection: 'column', cursor: 'pointer' }}
              >
                <div style={{ aspectRatio: '16/10', borderRadius: 'var(--rounded-DEFAULT)', overflow: 'hidden', position: 'relative', marginBottom: 'var(--space-md)' }}>
                  <img src={post.img} alt={post.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div className="badge-pill-dark" style={{ position: 'absolute', top: '10px', left: '10px' }}>
                    <span className="font-label-caps">{post.cat}</span>
                  </div>
                </div>
                <span className="font-label-caps" style={{ color: 'var(--outline)', marginBottom: '6px' }}>{post.date}</span>
                <h3 className="font-headline-sm" style={{ fontSize: '18px', lineHeight: 1.3, marginBottom: 'var(--space-md)' }}>{post.title}</h3>
                <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="font-label-caps" style={{ fontWeight: 'bold' }}>{post.author}</span>
                  <span className="material-symbols-outlined" style={{ fontSize: '18px', color: 'var(--accent-coral)' }}>arrow_forward</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FRAME 10: TRANSMISSION MONOLITH CTA */}
      <section className="section-padding container-max" style={{ paddingTop: 0 }}>
        <div
          className="card-monolith"
          style={{
            width: '100%',
            padding: 'var(--space-3xl) var(--space-xl)',
            borderRadius: 'var(--rounded-xl)',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center'
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: '-80px',
              left: '-80px',
              width: '400px',
              height: '400px',
              borderRadius: '50%',
              backgroundColor: 'var(--accent-coral-glow)',
              filter: 'blur(100px)',
              pointerEvents: 'none'
            }}
          ></div>

          <div style={{ position: 'relative', zIndex: 2, maxWidth: '720px' }}>
            <div className="badge-pill-dark" style={{ marginBottom: 'var(--space-md)' }}>
              <span className="beacon-dot animate-ping-radar"></span>
              <span className="font-label-caps">Initiate Transmission</span>
            </div>
            <h2 className="font-headline-lg" style={{ color: 'var(--text-inverse)', marginBottom: 'var(--space-md)' }}>
              Interested in working together?
            </h2>
            <p className="font-body-lg" style={{ color: 'var(--tertiary-fixed)', marginBottom: 'var(--space-xl)' }}>
              Share your requirements and let's bring your project to life with radical precision and relentless craft.
            </p>
            <button className="btn btn-secondary" onClick={() => navigate('/proposal')}>
              <span>Get A Proposal</span>
            </button>
          </div>
        </div>
      </section>
      {/* HERO MONOLITH LIGHTBOX MODAL */}
      {heroZoomOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Cyber Aliens Studio Showcase"
          onClick={() => setHeroZoomOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 99995,
            background: 'rgba(6, 7, 10, 0.88)',
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 'var(--space-lg)'
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '1240px',
              borderRadius: 'var(--rounded-xl)',
              overflow: 'hidden',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              boxShadow: '0 32px 80px rgba(0, 0, 0, 0.65)',
              backgroundColor: '#0a0b0e'
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: '1rem',
                left: '1rem',
                right: '1rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                zIndex: 2,
                pointerEvents: 'none'
              }}
            >
              <div className="badge-pill-dark">
                <span className="beacon-dot animate-pulse-soft"></span>
                <span className="font-label-caps">CYBER ALIENS // STUDIO MONOLITH</span>
              </div>
              <button
                type="button"
                aria-label="Close expanded image"
                onClick={() => setHeroZoomOpen(false)}
                style={{
                  pointerEvents: 'auto',
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  background: 'rgba(10, 10, 10, 0.8)',
                  border: '1px solid rgba(255, 255, 255, 0.18)',
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer'
                }}
              >
                <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>close</span>
              </button>
            </div>
            <img
              alt="Hero Monolith Setup Expanded"
              src="/images/hero-monolith.jpg"
              style={{ width: '100%', maxHeight: '84vh', objectFit: 'contain', display: 'block' }}
            />
          </div>
        </div>
      )}
    </main>
  );
}

