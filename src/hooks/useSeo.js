import { useEffect } from 'react';
import { insightPosts } from '../data/insights';
import { projects } from '../data/projects';
import { caseStudies } from '../data/caseStudies';

const SITE_URL = 'https://cyberaliens.in';
const DEFAULT_IMAGE = `${SITE_URL}/images/hero-monolith.jpg`;

const ROUTE_SEO = {
  '/': {
    title: 'Cyber Aliens (CyberAliens) | Abiram T Bijoy, Sai Krishna & Fathima Asna — Design, Automation & Software Studio',
    description:
      'Cyber Aliens (CyberAliens) is a creative design, business process automation, and software studio in Kerala, India led by partners Abiram T Bijoy, Sai Krishna, and Fathima Asna. Subsidiary of 42Souls Enterprises Pvt. Ltd.',
    image: DEFAULT_IMAGE,
    robots: 'index, follow'
  },
  '/work': {
    title: 'Selected Work & Portfolio | Cyber Aliens (CyberAliens)',
    description:
      'Explore 15 live web platforms, mental health hubs, QPR serious games, and luxury brand websites crafted by Cyber Aliens — Abiram T Bijoy, Sai Krishna, and Fathima Asna.',
    image: `${SITE_URL}/projects/dhriti/cover.jpg`,
    robots: 'index, follow'
  },
  '/impact': {
    title: 'Social Impact & Mind Empowered Partnership | Cyber Aliens',
    description:
      'Learn how Cyber Aliens (CyberAliens) partners with Mind Empowered NGO to build youth mental health platforms, educational simulators, and digital empowerment initiatives.',
    image: `${SITE_URL}/images/insight-impact.jpg`,
    robots: 'index, follow'
  },
  '/proposal': {
    title: 'Start a Project & Request a Proposal | Cyber Aliens (CyberAliens)',
    description:
      'Tell Cyber Aliens about your automation, content management, founder social media, WordPress, web design, app design, or platform project. Direct response from Abiram T Bijoy, Sai Krishna, and Fathima Asna.',
    image: DEFAULT_IMAGE,
    robots: 'index, follow'
  },
  '/confirmed': {
    title: 'Request Confirmed | Cyber Aliens',
    description: 'Your project inquiry has been logged with Cyber Aliens Studio.',
    image: DEFAULT_IMAGE,
    robots: 'noindex, nofollow'
  }
};

function upsertMeta(attr, key, content) {
  let tag = document.querySelector(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonical(href) {
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function upsertDynamicJsonLd(data) {
  const id = 'dynamic-route-jsonld';
  let script = document.getElementById(id);
  if (!data) {
    if (script) script.remove();
    return;
  }
  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

export default function useSeo(currentPath) {
  useEffect(() => {
    const normalizedPath = currentPath === '/home' ? '/' : currentPath;
    let meta = ROUTE_SEO[normalizedPath];
    let articleSchema = null;

    if (normalizedPath.startsWith('/work/')) {
      const slug = normalizedPath.replace('/work/', '');
      const project = projects.find((p) => p.id === slug);
      const study = project ? caseStudies[project.id] : null;

      if (project && study) {
        const heroImg = study.screens?.[0]?.file || project.img;
        meta = {
          title: `${project.title} — Engineering Case Study | Cyber Aliens`,
          description: project.desc,
          image: heroImg.startsWith('http') ? heroImg : `${SITE_URL}${heroImg}`,
          robots: 'index, follow',
          ogType: 'article'
        };

        articleSchema = {
          '@context': 'https://schema.org',
          '@type': 'CreativeWork',
          name: `${project.title} — Engineering Case Study`,
          description: project.desc,
          url: `${SITE_URL}${normalizedPath}`,
          image: meta.image,
          creator: {
            '@id': `${SITE_URL}/#organization`
          },
          about: study.stack.join(', ')
        };
      } else {
        meta = {
          title: '404 — Page Not Found | Cyber Aliens',
          description: 'The requested Cyber Aliens case study could not be found.',
          image: DEFAULT_IMAGE,
          robots: 'noindex, nofollow'
        };
      }
    } else if (normalizedPath.startsWith('/insights/')) {
      const slug = normalizedPath.replace('/insights/', '');
      const post = insightPosts.find((p) => p.slug === slug);

      if (post) {
        meta = {
          title: `${post.title} | Cyber Aliens Journal`,
          description: post.excerpt,
          image: post.img.startsWith('http') ? post.img : `${SITE_URL}${post.img}`,
          robots: 'index, follow',
          ogType: 'article'
        };

        articleSchema = {
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: post.title,
          description: post.excerpt,
          image: meta.image,
          mainEntityOfPage: `${SITE_URL}${normalizedPath}`,
          author: {
            '@type': 'Person',
            name: post.author === 'SAI KRISHNA' ? 'Sai Krishna' : post.author,
            worksFor: { '@id': `${SITE_URL}/#organization` }
          },
          publisher: {
            '@id': `${SITE_URL}/#organization`
          }
        };
      } else {
        meta = {
          title: '404 — Page Not Found | Cyber Aliens',
          description: 'The requested Cyber Aliens page could not be found.',
          image: DEFAULT_IMAGE,
          robots: 'noindex, nofollow'
        };
      }
    }

    if (!meta) {
      meta = {
        title: '404 — Page Not Found | Cyber Aliens',
        description: 'The requested Cyber Aliens page could not be found.',
        image: DEFAULT_IMAGE,
        robots: 'noindex, nofollow'
      };
    }

    const canonicalUrl = `${SITE_URL}${normalizedPath === '/' ? '/' : normalizedPath}`;

    document.title = meta.title;
    upsertMeta('name', 'description', meta.description);
    upsertMeta('name', 'robots', meta.robots || 'index, follow');
    upsertMeta('property', 'og:type', meta.ogType || 'website');
    upsertMeta('property', 'og:title', meta.title);
    upsertMeta('property', 'og:description', meta.description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', meta.image || DEFAULT_IMAGE);
    upsertMeta('name', 'twitter:title', meta.title);
    upsertMeta('name', 'twitter:description', meta.description);
    upsertMeta('name', 'twitter:image', meta.image || DEFAULT_IMAGE);
    upsertCanonical(canonicalUrl);
    upsertDynamicJsonLd(articleSchema);
  }, [currentPath]);
}
