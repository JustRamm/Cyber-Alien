import React, { useState } from 'react';
import { useRouter } from '../router/RouterContext';

export default function ImpactScreen() {
  const { navigate } = useRouter();
  const [openPillar, setOpenPillar] = useState(0);

  const pillars = [
    {
      num: '01',
      title: 'Digital Equity & Women in Tech',
      summary: 'Backing inclusive innovation marathons and hands-on engineering spaces for young women.',
      detail: 'Through our Starlet 5.0 portal (in collaboration with Adi Shankara Institute of Engineering and Technology), we support an all-women innovation marathon centered on Assistive Technology — mobility solutions, visual/auditory aids, neurodiversity support, and inclusive education.'
    },
    {
      num: '02',
      title: 'Community Mental Health Events',
      summary: 'Making mental health conversations welcoming, celebratory, and stigma-free.',
      detail: 'With Mind Empowered, we built the digital home for Dhriti — Kerala’s first community-led mental health festival — bringing activities, practical workshops, speakers, volunteer onboarding, and attendee FAQs into one accessible hub.'
    },
    {
      num: '03',
      title: 'Anti-Stigma Learning & QPR Tools',
      summary: 'Interactive web modules and serious games built for workshops and classrooms.',
      detail: 'From Words of Wisdom (empowering terminology journey) to Myth or Fact?, Stickman to the Rescue, Signal Scout, Feeling Fusion, and Little Big Feelings, we craft fast browser-native tools that run on any device without installs.'
    }
  ];

  return (
    <main style={{ width: '100%', paddingTop: '7rem', backgroundColor: 'var(--surface)' }}>
      <section className="section-padding container-max">
        
        {/* Top Header */}
        <div style={{ textAlign: 'center', marginBottom: 'var(--space-2xl)' }}>
          <div className="badge-pill-dark" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', marginBottom: 'var(--space-md)', padding: '6px 18px', background: '#0A0A0A', border: '1px solid var(--border-glass)' }}>
            <img
              alt="Mind Empowered Logo"
              src="/brand/mind-empowered.png"
              style={{ width: '22px', height: '22px', borderRadius: '50%', objectFit: 'contain', background: '#FFFFFF', padding: '1px' }}
            />
            <span className="font-label-caps" style={{ color: '#fff' }}>SOCIAL IMPACT // MIND EMPOWERED ALLIANCE</span>
            <span className="beacon-dot animate-ping-radar" style={{ width: '6px', height: '6px' }}></span>
          </div>
          <h1 className="font-headline-lg reveal-headline" style={{ fontSize: 'clamp(36px, 5.5vw, 64px)', maxWidth: '900px', margin: '0 auto var(--space-md)' }}>
            Engineering digital futures.<br />Anchoring human equity.
          </h1>
          <p className="font-body-lg reveal-fade" style={{ maxWidth: '680px', margin: '0 auto', color: 'var(--text-secondary)' }}>
            Cyber Aliens dedicates structural resources and studio revenue toward grassroots technological literacy, youth mental health resilience, and generational digital empowerment.
          </p>
        </div>

        {/* Manifesto Callout Monolith matching image copy 9.png */}
        <div
          className="card-monolith reveal-card"
          style={{
            padding: 'var(--space-2xl) var(--space-xl)',
            borderRadius: 'var(--rounded-xl)',
            marginBottom: 'var(--space-3xl)',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          <div style={{ position: 'relative', zIndex: 1, maxWidth: '840px', margin: '0 auto', textAlign: 'center' }}>
            <span className="font-label-caps" style={{ color: 'var(--accent-coral)', letterSpacing: '0.15em', display: 'block', marginBottom: '12px' }}>
              OUR MANIFESTO
            </span>
            <blockquote style={{ fontFamily: 'var(--font-headline)', fontSize: 'clamp(20px, 2.5vw, 28px)', lineHeight: 1.4, color: '#fff', fontWeight: 600, fontStyle: 'italic', marginBottom: 'var(--space-md)' }}>
              "Intellectual curiosity shouldn't only serve market cap. We dedicate our creative and technical firepower to democratizing technology access, mental resilience, and generational literacy."
            </blockquote>
            <p className="font-label-caps" style={{ color: 'var(--tertiary-fixed)', letterSpacing: '0.1em' }}>
              CYBER ALIENS ETHOS // JOINT CHARTER WITH MIND EMPOWERED
            </p>
          </div>
        </div>

        {/* 3 Core Impact Metrics */}
        <div className="grid-12" style={{ marginBottom: 'var(--space-3xl)' }}>
          {[
            { metric: 'Shared Mission', label: 'Sustainable Revenue Support', sub: 'Commercial studio engagements help generate sustainable revenue to support Mind Empowered NGO’s mission.' },
            { metric: '1,400+', label: 'Students Mentored', sub: 'Young leaders mentored across technology, creative workshops, and digital empowerment initiatives.' },
            { metric: '18,000+', label: 'Community Reach', sub: 'Youth and community participants engaged across joint Mind Empowered and Cyber Aliens programs.' }
          ].map((item, idx) => (
            <div key={idx} className="col-span-12" style={{ gridColumn: 'span 4' }}>
              <div className="card-cream" style={{ textAlign: 'center', padding: 'var(--space-xl)', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <span className="font-display-xl" style={{ fontSize: 'clamp(44px, 5vw, 64px)', lineHeight: '1.1', color: 'var(--primary)', display: 'block' }}>
                  {item.metric}
                </span>
                <div>
                  <h3 className="font-headline-sm" style={{ marginTop: '8px', marginBottom: '8px' }}>{item.label}</h3>
                  <p className="font-body-sm" style={{ color: 'var(--text-secondary)' }}>{item.sub}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Accordion: Strategic Alliance Pillars */}
        <div style={{ marginBottom: 'var(--space-3xl)' }}>
          <div style={{ marginBottom: 'var(--space-xl)' }}>
            <span className="font-label-caps" style={{ color: 'var(--accent-coral)', fontWeight: 'bold' }}>
              ALLIANCE ARCHITECTURE
            </span>
            <h2 className="font-headline-md" style={{ marginTop: '6px' }}>
              Three Pillars of Tangible Impact
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
            {pillars.map((pillar, idx) => (
              <div
                key={idx}
                className="card-cream"
                style={{
                  padding: 'var(--space-lg) var(--space-xl)',
                  cursor: 'pointer',
                  border: openPillar === idx ? '1px solid var(--accent-coral)' : '1px solid var(--border-subtle)',
                  transition: 'all var(--transition-fast)'
                }}
                onClick={() => setOpenPillar(openPillar === idx ? null : idx)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
                    <span className="font-label-caps" style={{ color: openPillar === idx ? 'var(--accent-coral)' : 'var(--outline)', fontWeight: 'bold' }}>
                      {pillar.num}
                    </span>
                    <h3 className="font-headline-sm" style={{ fontSize: '18px', margin: 0 }}>
                      {pillar.title}
                    </h3>
                  </div>
                  <span className="material-symbols-outlined" style={{ transform: openPillar === idx ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s ease' }}>
                    expand_more
                  </span>
                </div>

                {openPillar === idx && (
                  <div style={{ marginTop: 'var(--space-md)', paddingTop: 'var(--space-md)', borderTop: '1px solid var(--border-subtle)' }}>
                    <p className="font-body-md" style={{ color: 'var(--text-primary)', marginBottom: '8px', fontWeight: 600 }}>
                      {pillar.summary}
                    </p>
                    <p className="font-body-sm" style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      {pillar.detail}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* The Mind Empowered Spotlight Monolith */}
        <div
          className="card-monolith"
          style={{
            padding: 'var(--space-3xl) var(--space-xl)',
            borderRadius: 'var(--rounded-xl)',
            marginBottom: 'var(--space-3xl)'
          }}
        >
          <div className="grid-12" style={{ alignItems: 'center', rowGap: 'var(--space-xl)' }}>
            <div className="col-span-12" style={{ gridColumn: 'span 7' }}>
              <div className="badge-pill-dark" style={{ marginBottom: 'var(--space-md)' }}>
                <span className="beacon-dot"></span>
                <span className="font-label-caps">Featured Strategic Alliance</span>
              </div>
              <h2 className="font-headline-lg" style={{ color: '#fff', marginBottom: 'var(--space-md)' }}>
                Mind Empowered
              </h2>
              <p className="font-body-lg" style={{ color: 'var(--tertiary-fixed)', maxWidth: '580px', marginBottom: 'var(--space-xl)' }}>
                Mind Empowered is an international youth wellness and digital agency movement. Together, we deploy intuitive, human-centered digital interfaces that help young people navigate mental health stigmas and acquire transformative tech competencies.
              </p>
              <div style={{ display: 'flex', gap: 'var(--space-md)' }}>
                <button className="btn btn-secondary" onClick={() => navigate('/proposal')}>
                  <span>Commission An Impact Project</span>
                </button>
              </div>
            </div>

            <div className="col-span-12" style={{ gridColumn: 'span 5' }}>
              <div
                style={{
                  aspectRatio: '4/3',
                  borderRadius: 'var(--rounded-lg)',
                  overflow: 'hidden',
                  border: '1px solid var(--border-glass)',
                  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.06) 0%, rgba(255, 255, 255, 0.02) 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: 'var(--space-xl)'
                }}
              >
                <div
                  style={{
                    width: '200px',
                    height: '200px',
                    maxWidth: '80%',
                    maxHeight: '80%',
                    borderRadius: '24px',
                    overflow: 'hidden',
                    background: '#FFFFFF',
                    padding: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 20px 48px rgba(0, 0, 0, 0.5), 0 0 30px rgba(244, 63, 94, 0.15)',
                    border: '1px solid rgba(255, 255, 255, 0.2)'
                  }}
                >
                  <img
                    alt="Mind Empowered Official Partner Logo"
                    src="/brand/mind-empowered.png"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'contain'
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Co-Created Impact Artifacts */}
        <div style={{ marginBottom: 'var(--space-2xl)' }}>
          <h2 className="font-headline-md" style={{ marginBottom: 'var(--space-lg)' }}>Co-Created Impact Artifacts</h2>
          <div className="grid-12">
            {[
              {
                title: 'Starlet 5.0',
                role: 'Assistive Tech Hackathon Portal',
                desc: 'All-women innovation marathon platform built with Adi Shankara Institute of Engineering and Technology, covering tracks, timelines, mentors, and certificates.',
                link: '/work/starlet'
              },
              {
                title: 'Dhriti',
                role: 'Mental Health Festival Hub',
                desc: 'Digital hub for Kerala’s first community-led mental health festival (Pallathuraman Memorial Park), featuring workshops, speakers, gallery, FAQs, and volunteer flows.',
                link: '/work/dhriti'
              },
              {
                title: 'Words of Wisdom',
                role: 'Interactive Anti-Stigma Module',
                desc: 'Lightweight standalone learning module helping visitors adopt empowering mental health terminology through a guided digital journey.',
                link: '/work/words-of-wisdom'
              }
            ].map((art, idx) => (
              <div key={idx} className="col-span-12" style={{ gridColumn: 'span 4' }}>
                <div className="card-cream" style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <span className="font-label-caps" style={{ color: 'var(--accent-coral)' }}>{art.role}</span>
                    <h3 className="font-headline-sm" style={{ marginTop: '4px', marginBottom: '8px' }}>{art.title}</h3>
                    <p className="font-body-sm">{art.desc}</p>
                  </div>
                  <div style={{ marginTop: 'var(--space-lg)', paddingTop: 'var(--space-md)', borderTop: '1px solid var(--border-subtle)' }}>
                    <button className="btn btn-surface btn-sm" onClick={() => navigate(art.link)}>
                      <span>Explore Artifact</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
