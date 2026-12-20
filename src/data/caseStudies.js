export const caseStudies = {
  dhriti: {
    client: 'Mind Empowered NGO',
    role: 'Frontend Architecture, Festival UX & Responsive Deployment',
    hosting: 'GitHub Pages (HTTPS)',
    stack: ['React', 'Tailwind CSS', 'Framer Motion', 'Lucide Icons', 'AOS Animations'],
    fonts: ['System / Custom Web Fonts'],
    liveStats: [
      { label: 'DOM NODES', value: '1,499', note: 'Multi-section single-page festival hub' },
      { label: 'MEDIA ASSETS', value: '88', note: 'Gallery, speakers, venue & community photos' },
      { label: 'DOCUMENT HEIGHT', value: '10,523px', note: 'Full festival story, FAQ & ticket flow' },
      { label: 'VECTOR ICONS', value: '81 SVGs', note: 'Lightweight Lucide iconography throughout' }
    ],
    screens: [
      { file: '/work/dhriti/01-desktop-hero.jpg', label: 'Desktop Hero View (1440×900)', viewport: 'desktop' },
      { file: '/work/dhriti/02-desktop-mid.jpg', label: 'Mid-Page Objectives, Impact & Activities', viewport: 'desktop' },
      { file: '/work/dhriti/03-desktop-low.jpg', label: 'Venue, Gallery & FAQ Sections', viewport: 'desktop' },
      { file: '/work/dhriti/04-mobile-hero.jpg', label: 'Mobile Responsive View (390×844)', viewport: 'mobile' }
    ],
    problem:
      'Mental health events often struggle to feel welcoming on the web — clinical designs discourage youth turnout while cluttered flyers make venue, schedule, and ticket details hard to find. Mind Empowered needed a single high-energy digital home for Kerala’s first community-led mental health festival (February 14, 2026 at Pallathuraman Memorial Park).',
    architecture:
      'Engineered as a static React + Tailwind CSS SPA hosted over HTTPS on GitHub Pages for zero hosting overhead and predictable availability during event spikes. Scroll choreography blends Framer Motion transitions with AOS reveal hooks and 81 inline SVG icons so every section — Why a Festival?, Core Objectives, Experience Dhriti, Speakers, Venue, Gallery, FAQ, and Voice Your Worries — loads smoothly on desktop and mobile.',
    highlights: [
      {
        title: 'Event-First Navigation & Conversion',
        detail: 'Top-bar links jump straight to Activities, Speakers, Gallery, Partners, and Contact, anchored by persistent Volunteer Now and Get Tickets CTAs.'
      },
      {
        title: 'Community Storytelling at Scale',
        detail: 'Structured 88 optimized image slots across Dhriti In Frames, Memories & Voices, and speaker cards without burying core event logistics.'
      },
      {
        title: 'Self-Service Attendee FAQ',
        detail: 'Interactive accordion answers common questions (cost, eligibility, venue, volunteering) to cut repetitive DM and email triage.'
      }
    ],
    audit: [
      { label: 'Protocol & Hosting', value: 'HTTPS • GitHub Pages' },
      { label: 'Open Graph & Meta', value: 'Present (og:title, og:description, description)' },
      { label: 'Canonical Tag', value: 'Recommended addition' },
      { label: 'Navigation Links', value: '11 links (7 internal, 4 external)' },
      { label: 'Interactive CTAs', value: 'Tickets, Volunteering, Schedule & FAQ' }
    ],
    impactNote:
      'Public analytics and final attendance/ticket counts are private to Mind Empowered. Share verified registrations, attendees, or volunteer signups if you would like them added here.'
  },

  'words-of-wisdom': {
    client: 'Mind Empowered NGO',
    role: 'Interactive Learning Module & Vite SPA Engineering',
    hosting: 'Vercel Edge (HTTPS)',
    stack: ['React + Vite', 'Tailwind CSS', 'Google Fonts (Inter)'],
    fonts: ['Inter'],
    liveStats: [
      { label: 'DOM NODES', value: '67', note: 'Ultra-lightweight interactive entry shell' },
      { label: 'SCRIPT BUNDLES', value: '1', note: 'Single Vite-bundled ES module' },
      { label: 'STYLESHEETS', value: '2', note: 'Minimal CSS payload for instant first paint' },
      { label: 'VIEWPORT', value: '900px', note: 'Focused full-bleed stage layout' }
    ],
    screens: [
      { file: '/work/words-of-wisdom/01-desktop-hero.jpg', label: 'Desktop Entry Screen (1440×900)', viewport: 'desktop' },
      { file: '/work/words-of-wisdom/04-mobile-hero.jpg', label: 'Mobile Responsive View (390×844)', viewport: 'mobile' }
    ],
    problem:
      'Stigma around mental health often persists through everyday language. Mind Empowered wanted a focused, distraction-free standalone web module that teaches empowering terminology without forcing visitors through a dense text brochure.',
    architecture:
      'Built as a minimal React + Vite single-page application deployed to Vercel Edge with just 1 JS bundle, 2 stylesheets, and 67 DOM nodes on initial paint. Keeping the entry screen locked to a full-bleed viewport preserves focus on the guided module transition across both desktop and mobile browsers.',
    highlights: [
      {
        title: 'Minimal Footprint',
        detail: 'Zero heavy third-party libraries on initial render, keeping load times snappy on mobile connections and classroom Wi-Fi.'
      },
      {
        title: 'Focused Full-Viewport Entry',
        detail: 'Eliminates navbar clutter so learners immediately enter the Mind Empowered terminology journey.'
      },
      {
        title: 'Clean Vite Asset Pipeline',
        detail: 'Single hashed production script deployed globally via Vercel Edge CDN over HTTPS.'
      }
    ],
    audit: [
      { label: 'Protocol & Hosting', value: 'HTTPS • Vercel Edge' },
      { label: 'Meta Description', value: 'Present' },
      { label: 'Open Graph / Canonical', value: 'Recommended addition for richer social cards' },
      { label: 'Live Copy Note', value: 'Title currently reads "Words of Wisdome" on live site' },
      { label: 'Viewport / Mobile', value: 'Responsive meta configured' }
    ],
    impactNote:
      'Private completion counts and workshop usage metrics are not publicly exposed on the site. Send real usage stats if you want them published in this section.'
  },

  roseann: {
    client: 'Roseann Atelier (Irine Rose)',
    role: 'Brand Web Architecture & Customisation Flagship',
    hosting: 'Vercel Edge (HTTPS)',
    stack: ['React + Vite', 'Google Fonts (Inter, Playfair Display)', 'Phosphor Icons'],
    fonts: ['Inter', 'Playfair Display', 'Phosphor'],
    captureNotice:
      'Live site note: During automated capture, rose-ann.vercel.app rendered a runtime error (TypeError: e.slice is not a function in Home-t6zayxbK.js). The approved portfolio cover image is displayed below instead of the error screen — please investigate and redeploy that route.',
    liveStats: [
      { label: 'TYPOGRAPHY', value: '3 Families', note: 'Playfair Display, Inter & Phosphor icons' },
      { label: 'NAV ROUTES', value: '5 Sections', note: 'Collections, Customisation, Heritage, Journal, Auth' },
      { label: 'STYLESHEETS', value: '8', note: 'Modular visual styling system' },
      { label: 'SEO BASICS', value: '100%', note: 'Meta description, OG tags & canonical present' }
    ],
    screens: [
      { file: '/work/roseann/01-cover.jpg', label: 'Approved Flagship Cover Visual', viewport: 'desktop' }
    ],
    problem:
      'A fine architectural and gothic jewelry atelier needs an editorial digital storefront that reflects bespoke craftsmanship rather than looking like a generic Shopify grid. The site had to balance heritage storytelling with a customisation flow for gold and platinum commissions.',
    architecture:
      'Architected as a React + Vite frontend on Vercel Edge using Playfair Display for editorial serif hierarchy paired with Inter for interface clarity and Phosphor icons. Core navigation separates Collections, Customisation, Heritage, Journal, and Account Sign-In/Sign-Up cleanly.',
    highlights: [
      {
        title: 'Editorial Serif & Minimal Nav',
        detail: 'High-contrast luxury pairing built around Playfair Display and restrained chrome to foreground sculptural pieces.'
      },
      {
        title: 'Complete SEO Foundation',
        detail: 'Live metadata includes title, meta description, Open Graph title/description, and a canonical link.'
      },
      {
        title: 'Flagged Live Production Issue',
        detail: 'Automated engineering audit caught a live JS exception (TypeError: e.slice is not a function) in the Home chunk so it can be patched quickly.'
      }
    ],
    audit: [
      { label: 'Protocol & Hosting', value: 'HTTPS • Vercel Edge' },
      { label: 'Open Graph & Canonical', value: 'All present' },
      { label: 'Navigation Links', value: '8 internal links across 5 primary sections' },
      { label: 'Runtime Status', value: 'Action needed — JS error caught on live Home chunk' }
    ],
    impactNote:
      'Inquiry counts and bespoke commission revenue are private to Roseann Atelier. Share verified figures if you want business impact numbers added here.'
  },

  'leela-driving-school': {
    client: 'LEELA Driving School (Kerala MVD Approved)',
    role: 'Full-Stack Web Platform, Booking Flow & RTO Mock Test UX',
    hosting: 'Vercel Edge (HTTPS)',
    stack: ['React + Vite', 'Tailwind CSS', 'Google Fonts (Plus Jakarta Sans)'],
    fonts: ['Plus Jakarta Sans'],
    liveStats: [
      { label: 'DOM NODES', value: '440', note: 'Balanced interactive academy experience' },
      { label: 'DOCUMENT HEIGHT', value: '5,400px', note: 'Multi-section scroll & swipe story' },
      { label: 'MEDIA ASSETS', value: '28', note: 'Illustrations, fleet & gallery assets' },
      { label: 'SCRIPT BUNDLES', value: '1', note: 'Fast single-bundle Vite build' }
    ],
    screens: [
      { file: '/work/leela-driving-school/01-desktop-hero.jpg', label: 'Desktop Hero View (1440×900)', viewport: 'desktop' },
      { file: '/work/leela-driving-school/02-desktop-mid.jpg', label: 'Mid-Page Instructors & Learning Flow', viewport: 'desktop' },
      { file: '/work/leela-driving-school/03-desktop-low.jpg', label: 'Gallery, Map & Inquiry Surface', viewport: 'desktop' },
      { file: '/work/leela-driving-school/04-mobile-hero.jpg', label: 'Mobile Responsive View (390×844)', viewport: 'mobile' }
    ],
    problem:
      'Local driving schools in Kerala rarely offer modern booking UX or bilingual exam prep. Prospective learners needed a clear, low-stress site explaining training stages, instructors, office location, and a realistic Kerala RTO Learner’s Licence mock test in both Malayalam and English.',
    architecture:
      'Built as a responsive React + Vite + Tailwind CSS application deployed on Vercel Edge. Combines single-bundle performance (1 JS bundle, 2 stylesheets) with interactive actions for Demo Test, Book a Lesson, Sign In/Sign Up, Office & Map, and Quick Inquiry forms.',
    highlights: [
      {
        title: 'Bilingual RTO Mock Test CTA',
        detail: 'Highlights an official-style Kerala MVD Learner’s Licence demo test directly in the top bar for instant learner value.'
      },
      {
        title: 'Multi-Step Trust & Booking Funnel',
        detail: 'Guides visitors from How it works → Instructors → Why LEELA → Gallery → Contact & Quick Inquiry form.'
      },
      {
        title: 'SEO & Social Ready',
        detail: 'Ships with meta description, Open Graph title/description, and canonical tag over HTTPS.'
      }
    ],
    audit: [
      { label: 'Protocol & Hosting', value: 'HTTPS • Vercel Edge' },
      { label: 'Open Graph & Canonical', value: 'All present' },
      { label: 'Forms & Inputs', value: '1 form • 2 inputs (Quick Inquiry / Auth entry)' },
      { label: 'Navigation Links', value: '12 links (9 internal, 3 external)' }
    ],
    impactNote:
      'Lesson bookings and mock test completions are tracked privately by the academy. Share real monthly inquiry or pass-rate figures if you want them shown here.'
  },

  starlet: {
    client: 'Mind Empowered × Adi Shankara Institute of Engineering and Technology',
    role: 'Hackathon Portal Architecture & Multi-Section Event UX',
    hosting: 'Vercel Edge (HTTPS)',
    stack: ['React + Vite', 'Tailwind CSS', 'Google Fonts (Caveat, Fredoka One, Outfit)'],
    fonts: ['Caveat', 'Fredoka One', 'Outfit'],
    liveStats: [
      { label: 'DOM NODES', value: '952', note: 'Full hackathon portal & certificate hub' },
      { label: 'MEDIA ASSETS', value: '110', note: 'Mentors, judges, sponsors & event gallery' },
      { label: 'DOCUMENT HEIGHT', value: '16,243px', note: 'Complete marathon guide & timeline' },
      { label: 'LINKS', value: '20', note: '16 internal sections • 4 external links' }
    ],
    screens: [
      { file: '/work/starlet/01-desktop-hero.jpg', label: 'Desktop Hero View (1440×900)', viewport: 'desktop' },
      { file: '/work/starlet/02-desktop-mid.jpg', label: 'Tracks, Mission & Timeline Sections', viewport: 'desktop' },
      { file: '/work/starlet/03-desktop-low.jpg', label: 'Mentors, Gallery & Contact Surface', viewport: 'desktop' },
      { file: '/work/starlet/04-mobile-hero.jpg', label: 'Mobile Responsive View (390×844)', viewport: 'mobile' }
    ],
    problem:
      'Running an all-women innovation marathon focused on Assistive Technology requires coordinating tracks, schedules, rules, judges, mentors, sponsors, registration, certificates, and FAQs in one clear place for students and first-time coders.',
    architecture:
      'Engineered with React + Vite + Tailwind CSS on Vercel Edge, pairing expressive typography (Fredoka One, Outfit, Caveat) with structured multi-section navigation: Mission, Tracks, Timeline (Day 1 & Day 2 switchers), Events, Rules, Sponsors, UIC Overview, Blog, Login/Sign Up, and Contact Us.',
    highlights: [
      {
        title: 'Assistive Technology Track Architecture',
        detail: 'Clearly organizes Mobility Solutions, Visual/Auditory Aids, Neurodiversity Support, and Inclusive Education tracks for participants.'
      },
      {
        title: 'Live Announcement & Certificate Strip',
        detail: 'Dismissible top announcement bar highlights active event milestones (such as certificate claiming) without rebuilding page layouts.'
      },
      {
        title: 'Real Multi-Edition Growth Context',
        detail: 'Per Mind Empowered’s official portal, Starlet grew from 30 girls in its first edition to 200 girls in its fourth edition.'
      }
    ],
    audit: [
      { label: 'Protocol & Hosting', value: 'HTTPS • Vercel Edge' },
      { label: 'Open Graph & Canonical', value: 'All present' },
      { label: 'Video & Forms', value: 'Embedded video + Contact form (3 inputs)' },
      { label: 'Performance Note', value: '110 image nodes on initial page — lazy loading/compression keeps long scrolls fast' }
    ],
    impactNote:
      'Verified from mind-empowered.org: Starlet scaled from 30 participants (edition 1) to 200 participants (edition 4). Send Starlet 5.0’s final team/submission counts to publish here.'
  },

  'mind-empowered': {
    client: 'Mind Empowered NGO',
    role: 'Flagship Non-Profit Portal & Community Platform Engineering',
    hosting: 'GitHub Pages (HTTPS)',
    stack: ['React + Vite', 'Tailwind CSS', 'Google Analytics'],
    fonts: ['Custom Web Fonts'],
    liveStats: [
      { label: 'DOM NODES', value: '2,002', note: 'Comprehensive multi-program NGO portal' },
      { label: 'MEDIA ASSETS', value: '142', note: 'Programs, team, events & testimonial gallery' },
      { label: 'DOCUMENT HEIGHT', value: '13,626px', note: 'Mission, Sponsor a Girl, FAQ & Contact' },
      { label: 'ANALYTICS', value: 'GA Active', note: 'Google Analytics integrated for live tracking' }
    ],
    screens: [
      { file: '/work/mind-empowered/01-desktop-hero.jpg', label: 'Desktop Hero View (1440×900)', viewport: 'desktop' },
      { file: '/work/mind-empowered/02-desktop-mid.jpg', label: 'Mission, Sponsor a Girl & Story', viewport: 'desktop' },
      { file: '/work/mind-empowered/03-desktop-low.jpg', label: 'Testimonials, Gallery & Contact', viewport: 'desktop' },
      { file: '/work/mind-empowered/04-mobile-hero.jpg', label: 'Mobile Responsive View (390×844)', viewport: 'mobile' }
    ],
    problem:
      'As Mind Empowered expanded across webinars, mental health workshops, Starlet hackathons, Dhriti festival, and Sponsor a Girl campaigns, the NGO needed a unified flagship portal capable of explaining its mission, building donor trust, and routing youth to active programs.',
    architecture:
      'Delivered as a React + Vite + Tailwind CSS portal deployed over HTTPS on GitHub Pages with Google Analytics wired in. Features structured sections for Vision & Mission, Self-Awareness / Self-Expression / Self-Sufficiency pillars, Sponsor a Girl (₹1000 contribution), Dhriti highlights, Team, Student Testimonials, Photo Gallery, FAQs, and Sign-In/Sign-Up + Contact flows.',
    highlights: [
      {
        title: 'Program Ecosystem Hub',
        detail: 'Connects donors and students to flagship initiatives including Starlet, Dhriti, webinars, support groups, and creative workshops.'
      },
      {
        title: 'Multimedia-Rich Storytelling',
        detail: 'Supports 142 image nodes alongside embedded video and audio experiences while maintaining mobile responsiveness.'
      },
      {
        title: 'Measurement & SEO Readiness',
        detail: 'Includes Google Analytics, meta description, Open Graph tags, and canonical URL configuration.'
      }
    ],
    audit: [
      { label: 'Protocol & Hosting', value: 'HTTPS • GitHub Pages' },
      { label: 'Analytics', value: 'Google Analytics active' },
      { label: 'Open Graph & Canonical', value: 'All present' },
      { label: 'Forms & Inputs', value: '1 form • 4 inputs (Get In Touch)' },
      { label: 'Performance Note', value: '2,002 DOM nodes / 142 images — ideal candidate for progressive image optimization' }
    ],
    impactNote:
      'Live Google Analytics is private to Mind Empowered. Share verified donor, volunteer, or monthly traffic metrics if you want them displayed here.'
  },

  'myth-or-fact': {
    client: 'Mind Empowered NGO',
    role: 'Serious Game UI & Interactive Card-Sorting Build',
    hosting: 'Vercel Edge (HTTPS)',
    stack: ['React + Vite', 'Tailwind CSS', 'Google Fonts'],
    fonts: ['System / Web Fonts'],
    liveStats: [
      { label: 'DOM NODES', value: '40', note: 'Crisp, zero-bloat entry screen' },
      { label: 'SCRIPT BUNDLES', value: '1', note: 'Single Vite production bundle' },
      { label: 'STYLESHEETS', value: '2', note: 'Lightweight tabletop theme CSS' },
      { label: 'METHOD', value: 'QPR', note: 'Question, Persuade, Refer training format' }
    ],
    screens: [
      { file: '/work/myth-or-fact/01-desktop-hero.jpg', label: 'Desktop Tabletop Start Screen (1440×900)', viewport: 'desktop' },
      { file: '/work/myth-or-fact/04-mobile-hero.jpg', label: 'Mobile Responsive View (390×844)', viewport: 'mobile' }
    ],
    problem:
      'Traditional suicide-prevention slide decks rarely stick with students. Mind Empowered needed a memorable, fast-loading mini game that turns mental health myth-busting into active QPR-aligned practice.',
    architecture:
      'Built as a tight React + Vite + Tailwind CSS tabletop card-sorting app deployed on Vercel Edge. Initial load renders only 40 DOM nodes and 1 JS bundle, ensuring immediate interactivity in workshops, college seminars, and mobile browsers.',
    highlights: [
      {
        title: 'Workshop-Ready Speed',
        detail: 'Single-bundle architecture with 40 initial DOM nodes opens reliably even on crowded campus networks.'
      },
      {
        title: 'Tactile Card-Sorting Metaphor',
        detail: 'Clean deep-green tabletop stage focuses attention solely on sorting statements into Myths vs. Facts.'
      },
      {
        title: 'Cross-Device Playability',
        detail: 'Calibrated for both large desktop projector demos and one-handed mobile play.'
      }
    ],
    audit: [
      { label: 'Protocol & Hosting', value: 'HTTPS • Vercel Edge' },
      { label: 'Meta Description', value: 'Present' },
      { label: 'Open Graph / Canonical', value: 'Recommended addition' },
      { label: 'Initial DOM Size', value: '40 nodes (very lightweight)' }
    ],
    impactNote:
      'Workshop play counts are not publicly logged on the client app. Provide session counts or feedback highlights to add them here.'
  },

  'stickman-rescue': {
    client: 'Mind Empowered NGO',
    role: 'Interactive Serious Game & Scenario Simulator',
    hosting: 'Vercel Edge (HTTPS)',
    stack: ['React + Vite', 'Tailwind CSS', 'Google Fonts (Inter)'],
    fonts: ['Inter'],
    liveStats: [
      { label: 'DOM NODES', value: '111', note: 'Lightweight animated game shell' },
      { label: 'SCRIPT BUNDLES', value: '1', note: 'Single Vite ES module bundle' },
      { label: 'STYLESHEETS', value: '2', note: 'Clean responsive styling layer' },
      { label: 'PROTOCOL', value: 'QPR', note: 'Question, Persuade, Refer role-play' }
    ],
    screens: [
      { file: '/work/stickman-rescue/01-desktop-hero.jpg', label: 'Desktop Entry View (1440×900)', viewport: 'desktop' },
      { file: '/work/stickman-rescue/04-mobile-hero.jpg', label: 'Mobile Responsive View (390×844)', viewport: 'mobile' }
    ],
    problem:
      'Learning how to respond empathetically to someone in crisis takes rehearsal, not just reading bullet points. The goal was a browser-native role-playing simulator teaching active listening and QPR (Question, Persuade, Refer) intervention steps.',
    architecture:
      'Delivered as a self-contained React + Vite + Tailwind CSS application on Vercel Edge with an animated preload sequence preparing assets before entering the interactive scenario loop. Includes Open Graph tags and descriptive metadata for sharing in training cohorts.',
    highlights: [
      {
        title: 'Scenario-Driven Empathy Training',
        detail: 'Guides players through branching active-listening decisions grounded in the QPR suicide-prevention framework.'
      },
      {
        title: 'Zero-Install Browser Delivery',
        detail: 'Runs directly in desktop and mobile browsers via Vercel Edge with 1 production script bundle.'
      },
      {
        title: 'Pre-Configured Social Metadata',
        detail: 'Ships with descriptive title, meta description, and Open Graph preview text.'
      }
    ],
    audit: [
      { label: 'Protocol & Hosting', value: 'HTTPS • Vercel Edge' },
      { label: 'Open Graph & Meta', value: 'Present' },
      { label: 'Canonical Tag', value: 'Recommended addition' },
      { label: 'Asset Preloader', value: 'Animated percentage loader on entry' }
    ],
    impactNote:
      'Completion counts and training cohort metrics are private. Share real workshop numbers if you want them published here.'
  },

  'signal-scout': {
    client: 'Mind Empowered NGO',
    role: 'Interactive Experience Design & Frontend Engineering',
    hosting: 'Vercel Edge (HTTPS)',
    stack: ['React + Vite', 'Tailwind CSS', 'Google Fonts (Outfit)'],
    fonts: ['Outfit'],
    liveStats: [
      { label: 'DOM NODES', value: '122', note: 'Lightweight atmospheric scanner UI' },
      { label: 'SCRIPT BUNDLES', value: '3', note: 'Modular Vite production assets' },
      { label: 'STYLESHEETS', value: '2', note: 'Responsive dark UI theme' },
      { label: 'VECTOR GRAPHICS', value: '4 SVGs', note: 'Custom minimal HUD elements' }
    ],
    screens: [
      { file: '/work/signal-scout/01-desktop-hero.jpg', label: 'Desktop Scanner Entry View (1440×900)', viewport: 'desktop' },
      { file: '/work/signal-scout/04-mobile-hero.jpg', label: 'Mobile Responsive View (390×844)', viewport: 'mobile' }
    ],
    problem:
      'Recognizing subtle distress signals in everyday urban environments is difficult to teach through static posters. Signal Scout reframes awareness into an interactive "Urban Compassion System" experience.',
    architecture:
      'Engineered with React + Vite + Tailwind CSS and Outfit typography, deployed globally over HTTPS via Vercel Edge. The entry shell uses 122 DOM nodes and 4 inline SVGs to create an atmospheric city-skyline scanner stage with a single Initialize Scanning entry point.',
    highlights: [
      {
        title: 'Focused Single-Action Entry',
        detail: 'High-contrast Initialize Scanning button eliminates friction and draws users straight into the experience.'
      },
      {
        title: 'Atmospheric HUD Styling',
        detail: 'Subtle corner brackets, layered skyline geometry, and glowing badge icons evoke a calm radar interface.'
      },
      {
        title: 'SEO Improvement Opportunity',
        detail: 'Currently missing meta description, OG tags, and canonical link — easy high-ROI addition.'
      }
    ],
    audit: [
      { label: 'Protocol & Hosting', value: 'HTTPS • Vercel Edge' },
      { label: 'Meta Description / OG', value: 'Missing (recommended addition)' },
      { label: 'Initial DOM Size', value: '122 nodes' },
      { label: 'Viewport / Mobile', value: 'Responsive meta configured' }
    ],
    impactNote:
      'No public analytics are embedded on Signal Scout. Send verified play or outreach figures if you want them added.'
  },

  'feeling-fusion': {
    client: 'Mind Empowered NGO',
    role: 'Interactive Emotion Lab UI & Frontend Build',
    hosting: 'Vercel Edge (HTTPS)',
    stack: ['HTML/JS SPA', 'Lucide Icons', 'Google Fonts (Fredoka, Outfit)'],
    fonts: ['Fredoka', 'Outfit'],
    liveStats: [
      { label: 'DOM NODES', value: '31', note: 'Extremely fast minimal laboratory shell' },
      { label: 'SCRIPT BUNDLES', value: '2', note: 'Compact client-side interaction logic' },
      { label: 'STYLESHEETS', value: '2', note: 'Playful lab aesthetic styling' },
      { label: 'TYPOGRAPHY', value: '2 Families', note: 'Fredoka display + Outfit UI text' }
    ],
    screens: [
      { file: '/work/feeling-fusion/01-desktop-hero.jpg', label: 'Desktop Lab Start Screen (1440×900)', viewport: 'desktop' },
      { file: '/work/feeling-fusion/04-mobile-hero.jpg', label: 'Mobile Responsive View (390×844)', viewport: 'mobile' }
    ],
    problem:
      'Younger learners often lack vocabulary for complex mixed emotions. Feeling Fusion turns emotional exploration into a playful chemistry-inspired experiment ("The Emotion Laboratory").',
    architecture:
      'Built as a super-lightweight web app deployed on Vercel Edge with just 31 DOM nodes on entry, 2 stylesheets, 2 scripts, and Fredoka + Outfit typography for high readability and charm on both desktop and mobile screens.',
    highlights: [
      {
        title: 'Instant First Paint',
        detail: 'At just 31 DOM nodes and 1 primary graphic, the laboratory opens immediately even on low-end school devices.'
      },
      {
        title: 'Memorable Visual Metaphor',
        detail: 'Chalkboard-green backdrop, flask emblem, and bold Start Experiment CTA make emotional literacy approachable.'
      },
      {
        title: 'Also Integrated Into Little Big Feelings',
        detail: 'Connects conceptually with Mind Empowered’s wider feelings toolkit ecosystem.'
      }
    ],
    audit: [
      { label: 'Protocol & Hosting', value: 'HTTPS • Vercel Edge' },
      { label: 'Meta Description / OG', value: 'Missing (recommended addition)' },
      { label: 'Initial DOM Size', value: '31 nodes (lightest build in portfolio)' },
      { label: 'Viewport / Mobile', value: 'Responsive meta configured' }
    ],
    impactNote:
      'No public usage counter is tracked on Feeling Fusion. Share workshop adoption stats if you want them published here.'
  },

  'little-big-feelings': {
    client: 'Mind Empowered NGO',
    role: 'Educational Game Architecture & Multi-Mode Toolkit Engineering',
    hosting: 'Vercel Edge (HTTPS)',
    stack: ['Tailwind CSS', 'Lucide Icons', 'Google Fonts (Outfit)'],
    fonts: ['Outfit'],
    liveStats: [
      { label: 'DOM NODES', value: '665', note: 'Multi-mode educational toolkit & journal' },
      { label: 'MEDIA ASSETS', value: '46', note: 'Avatars, emotion cards & UI illustrations' },
      { label: 'GAME MODES', value: '3 Modes', note: 'Animo Adventure, A–Z Arcade, Feeling Fusion' },
      { label: 'DIFFICULTY', value: '3 Tiers', note: '3, 6 & 10-pair memory progressions' }
    ],
    screens: [
      { file: '/work/little-big-feelings/01-desktop-hero.jpg', label: 'Desktop Welcome Screen (1440×900)', viewport: 'desktop' },
      { file: '/work/little-big-feelings/04-mobile-hero.jpg', label: 'Mobile Responsive View (390×844)', viewport: 'mobile' }
    ],
    problem:
      'Helping children name emotions, spot triggers, and choose healthy coping actions requires gentle pacing, positive feedback, and multiple ways to explore — not a single static quiz.',
    architecture:
      'Structured as a rich Tailwind CSS web toolkit hosted on Vercel Edge featuring avatar selection (12 avatars), name input, 8 core emotion characters (Anger, Sadness, Joy, Fear, Trust, Disgust, Anticipation, Surprise), 3 difficulty tiers (3, 6, and 10 pairs), an A–Z Feelings Explorer, Feeling Fusion mode, How to Play guide, Settings, and a built-in My Feeling Journal.',
    highlights: [
      {
        title: 'Three Interlocking Play Modes',
        detail: 'Combines Animo Adventure memory matching, A–Z Feelings Explorer, and Feeling Fusion inside one cohesive toolkit.'
      },
      {
        title: 'Progressive Difficulty Design',
        detail: 'Scales from Beginner (3 pairs) to Intermediate (6 pairs) and Full Journey (10 pairs) for different age groups.'
      },
      {
        title: 'Built-In Feeling Journal',
        detail: 'Encourages reflection with personal journaling and avatar customization alongside meta + OG SEO tags.'
      }
    ],
    audit: [
      { label: 'Protocol & Hosting', value: 'HTTPS • Vercel Edge' },
      { label: 'Open Graph & Meta', value: 'Present' },
      { label: 'Canonical Tag', value: 'Recommended addition' },
      { label: 'Media Assets', value: '46 illustrated assets powering characters & cards' }
    ],
    impactNote:
      'Player and school adoption metrics are private to Mind Empowered. Send verified classroom or download figures if you want them added here.'
  },

  athreya: {
    client: 'Athreya Ayurveda Center',
    role: 'Web Architecture & Digital Flagship Delivery',
    hosting: 'Hostinger CDN (hcdn, HTTPS)',
    stack: ['Web Platform', 'Responsive Design', 'Reservation Portal'],
    fonts: ['Verified on live site'],
    captureNotice:
      'Automated capture note: theathreya.com runs a Hostinger browser-check gate ("Checking your browser before accessing..."), so automated screenshots and live DOM scraping were blocked. The existing cover asset is shown below — drop real desktop/mobile screenshots into public/work/athreya/ anytime to replace it.',
    liveStats: [
      { label: 'HOSTING', value: 'hcdn', note: 'Hostinger CDN edge delivery' },
      { label: 'PROTOCOL', value: 'HTTPS', note: 'Upgraded portfolio link from http:// to https://' },
      { label: 'STATUS', value: '200 OK', note: 'Browser verification challenge active' },
      { label: 'CATEGORY', value: 'Hospitality', note: 'Ayurveda retreat & clinical wellness' }
    ],
    screens: [
      { file: '/work/athreya/01-cover.svg', label: 'Project Cover Visual (Anti-bot gate blocked live capture)', viewport: 'desktop' }
    ],
    problem:
      'Athreya Ayurveda Center needed an international-ready digital flagship that communicates clinical authenticity, traditional panchakarma programs, and retreat hospitality while making reservation inquiries straightforward.',
    architecture:
      'Deployed behind Hostinger CDN (hcdn) over HTTPS with responsive viewport support and bot-protection screening enabled at the edge.',
    highlights: [
      {
        title: 'HTTPS Link Hardened',
        detail: 'Portfolio link upgraded from insecure http:// to https://theathreya.com/.'
      },
      {
        title: 'Edge Protection Active',
        detail: 'Hosting-level browser check protects booking endpoints from automated scraping and spam.'
      },
      {
        title: 'Direct Screenshot Drop-In Ready',
        detail: 'Replace public/work/athreya/01-cover.svg with captured desktop & mobile screens whenever you want a multi-screen gallery here.'
      }
    ],
    audit: [
      { label: 'Protocol & Hosting', value: 'HTTPS • Hostinger CDN (hcdn)' },
      { label: 'Bot Protection', value: 'Active (blocked headless DOM inspection)' },
      { label: 'Verified Data Status', value: 'Add manual screenshots & real analytics if available' }
    ],
    impactNote:
      'Because the site is behind a browser verification gate, live stack/DOM metrics and booking numbers could not be inspected automatically. Share screenshots, tech stack details, or booking outcomes if you want them expanded.'
  },

  edusphere: {
    client: 'EduSphereNZ',
    role: 'Web Platform & Student Advisory Presence',
    hosting: 'Hostinger CDN (hcdn, HTTPS)',
    stack: ['Web Platform', 'Responsive Design', 'Lead Capture'],
    fonts: ['Verified on live site'],
    captureNotice:
      'Automated capture note: eduspherenz.com runs a Hostinger browser-check gate ("Checking your browser before accessing..."), so automated screenshots and live DOM scraping were blocked. The existing cover asset is shown below — drop real screenshots into public/work/edusphere/ anytime to expand this gallery.',
    liveStats: [
      { label: 'HOSTING', value: 'hcdn', note: 'Hostinger CDN edge delivery' },
      { label: 'PROTOCOL', value: 'HTTPS', note: 'TLS secured global consultancy site' },
      { label: 'STATUS', value: '200 OK', note: 'Browser verification challenge active' },
      { label: 'DOMAIN', value: 'EdTech / NZ', note: 'New Zealand study & visa advisory' }
    ],
    screens: [
      { file: '/work/edusphere/01-cover.svg', label: 'Project Cover Visual (Anti-bot gate blocked live capture)', viewport: 'desktop' }
    ],
    problem:
      'International students evaluating New Zealand study pathways need clear, trustworthy guidance covering institution options, admissions requirements, and student visa compliance.',
    architecture:
      'Deployed over HTTPS behind Hostinger CDN (hcdn) with edge browser verification protecting consultancy forms and content.',
    highlights: [
      {
        title: 'International Accessibility',
        detail: 'Delivered over CDN edge nodes over HTTPS to serve prospective students across regions.'
      },
      {
        title: 'Protected Inquiry Perimeter',
        detail: 'Browser verification reduces automated spam submissions targeting student counseling forms.'
      },
      {
        title: 'Gallery Ready for Real Screens',
        detail: 'Drop desktop and mobile captures into public/work/edusphere/ to populate the full multi-screen showcase.'
      }
    ],
    audit: [
      { label: 'Protocol & Hosting', value: 'HTTPS • Hostinger CDN (hcdn)' },
      { label: 'Bot Protection', value: 'Active (blocked headless DOM inspection)' },
      { label: 'Verified Data Status', value: 'Add manual screenshots & real analytics if available' }
    ],
    impactNote:
      'Student inquiry volumes and traffic figures are private to EduSphereNZ. Share real figures or screenshots and I will integrate them cleanly.'
  },

  'feline-insights': {
    client: 'Feline Insights',
    role: 'Knowledge Repository & Editorial Web Platform',
    hosting: 'Cloudflare WAF / CDN (HTTPS)',
    stack: ['Web Platform', 'Tailwind CSS', 'Cloudflare Security'],
    fonts: ['Verified on live site'],
    captureNotice:
      'Automated capture note: felineinsights.com returned HTTP 403 via Cloudflare security protection, blocking automated screenshots and DOM scraping. The existing cover asset is displayed below — drop real screenshots into public/work/feline-insights/ anytime to expand this gallery.',
    liveStats: [
      { label: 'EDGE SECURITY', value: 'Cloudflare', note: 'WAF & DDoS protection active' },
      { label: 'PROTOCOL', value: 'HTTPS', note: 'TLS secured editorial platform' },
      { label: 'STATUS', value: '403 (WAF)', note: 'Automated headless requests blocked' },
      { label: 'DOMAIN', value: 'Research', note: 'Feline science & nutrition repository' }
    ],
    screens: [
      { file: '/work/feline-insights/01-cover.svg', label: 'Project Cover Visual (Cloudflare WAF blocked live capture)', viewport: 'desktop' }
    ],
    problem:
      'Pet caregivers and researchers need accessible, evidence-grounded information translating feline veterinary science, behavior, and nutrition into clear guidance.',
    architecture:
      'Protected and accelerated behind Cloudflare WAF/CDN over HTTPS, keeping automated scraping and abusive traffic off the origin server.',
    highlights: [
      {
        title: 'Cloudflare-Protected Origin',
        detail: 'Active WAF filtering blocks automated bot traffic before it reaches the application layer.'
      },
      {
        title: 'Editorial Knowledge Structure',
        detail: 'Designed to organize specialized veterinary topics into readable, caregiver-friendly articles.'
      },
      {
        title: 'Ready for Manual Screenshots',
        detail: 'Drop desktop and mobile captures into public/work/feline-insights/ to show live screens.'
      }
    ],
    audit: [
      { label: 'Protocol & Hosting', value: 'HTTPS • Cloudflare' },
      { label: 'Bot Protection', value: 'HTTP 403 Cloudflare block for headless requests' },
      { label: 'Verified Data Status', value: 'Add manual screenshots & real analytics if available' }
    ],
    impactNote:
      'Traffic and readership data are private to Feline Insights. Share real figures or screenshots whenever you want them included.'
  },

  'raj-remanan': {
    client: 'Rajkumar Remanan (London, UK)',
    role: 'WordPress + Elementor Portfolio Engineering',
    hosting: 'Hostinger CDN (hcdn) • PHP 8.1.34 • WordPress 7.1.5',
    stack: ['WordPress 7.1.5', 'Elementor', 'Tailwind CSS', 'Lottie', 'Swiper', 'Google Analytics', 'SEO Plugin'],
    fonts: ['Roboto', 'Inter'],
    liveStats: [
      { label: 'CMS ENGINE', value: 'WP 7.1.5', note: 'Elementor builder + PHP 8.1.34' },
      { label: 'DOM NODES', value: '557', note: 'Compact 1,667px showcase layout' },
      { label: 'RESOURCES', value: '33 JS / 32 CSS', note: 'Typical Elementor + plugin asset footprint' },
      { label: 'LINKS', value: '21', note: '12 internal • 9 external case links' }
    ],
    screens: [
      { file: '/work/raj-remanan/01-desktop-hero.jpg', label: 'Desktop Hero & Intro (1440×900)', viewport: 'desktop' },
      { file: '/work/raj-remanan/02-desktop-mid.jpg', label: 'Selected Work & Client Brands', viewport: 'desktop' },
      { file: '/work/raj-remanan/04-mobile-hero.jpg', label: 'Mobile Responsive View (390×844)', viewport: 'mobile' }
    ],
    problem:
      'A London-based Senior Digital Designer needed a crisp, easy-to-update portfolio showcasing scalable product and brand systems built for enterprise teams including CACI, JP Morgan Chase, Aviva, and John Lewis.',
    architecture:
      'Built on WordPress 7.1.5 (PHP 8.1.34) with Elementor, Tailwind styling, Lottie motion support, Swiper carousels, Font Awesome icons, an SEO plugin, and Google Analytics, hosted behind Hostinger CDN (hcdn). Keeps layout height compact at 1,667px so hiring leads can scan every headline project rapidly.',
    highlights: [
      {
        title: 'Recruiter-Scannable Architecture',
        detail: 'Compact 1,667px desktop flow presents role positioning, Product/UI & Visual/Brand filters, 4 flagship projects, and client trust marks immediately.'
      },
      {
        title: 'Self-Editable WordPress Backend',
        detail: 'Enables Raj to publish new case studies, update copy, and swap Lottie/Swiper media directly in Elementor without developer tickets.'
      },
      {
        title: 'Actionable Optimization Opportunities',
        detail: 'Live audit spotted 33 scripts, 32 stylesheets, missing meta description, and missing canonical tag — easy wins for faster Core Web Vitals and SEO.'
      }
    ],
    audit: [
      { label: 'Protocol & Hosting', value: 'HTTPS • Hostinger CDN • PHP 8.1.34' },
      { label: 'Analytics & OG', value: 'Google Analytics & Open Graph active' },
      { label: 'Meta Description / Canonical', value: 'Missing (recommended SEO addition)' },
      { label: 'Asset Weight', value: '33 JS files / 32 CSS files (defer/combine opportunity)' },
      { label: 'Featured Enterprise Brands', value: 'CACI, JP Morgan Chase, Aviva, John Lewis' }
    ],
    impactNote:
      'Live Google Analytics metrics are private to the client. Share real visitor or hiring inquiry outcomes if you want them published here.'
  }
};
