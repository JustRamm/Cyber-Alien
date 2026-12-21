import { useEffect } from 'react';

/**
 * useScrollReveal — Lightweight IntersectionObserver Orchestration
 *
 * Orchestrates film-like mask reveals on headlines and staggered transitions
 * on bento cards without layout shifts or third-party animation libraries.
 *
 * @param {string} triggerKey - Re-runs observation when route or active filter changes
 */
export default function useScrollReveal(triggerKey) {
  useEffect(() => {
    const targets = document.querySelectorAll(
      '.reveal-headline, .reveal-card, .reveal-fade, .reveal-stagger, [data-reveal]'
    );

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    let observer = null;
    const rafId = requestAnimationFrame(() => {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-revealed');
              observer.unobserve(entry.target);
            }
          });
        },
        {
          root: null,
          rootMargin: '0px 0px 40px 0px',
          threshold: 0.01
        }
      );

      const viewportHeight = window.innerHeight || document.documentElement.clientHeight;

      targets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < viewportHeight + 60 && rect.bottom > -60) {
          el.classList.add('is-revealed');
        } else {
          observer.observe(el);
        }
      });
    });

    // Safety fallback for older mobile browsers / fast fling scrolling
    const fallbackTimer = setTimeout(() => {
      targets.forEach((el) => el.classList.add('is-revealed'));
    }, 1800);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(fallbackTimer);
      if (observer) observer.disconnect();
    };
  }, [triggerKey]);
}

