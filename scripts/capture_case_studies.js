import puppeteer from 'puppeteer-core';
import fs from 'fs';
import path from 'path';
import { projects } from '../src/data/projects.js';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const OUTPUT_ROOT = path.join(process.cwd(), 'public', 'work');
const TELEMETRY_PATH = path.join(process.cwd(), 'scripts', 'captured_telemetry.json');

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function captureProject(browser, project) {
  const projectDir = path.join(OUTPUT_ROOT, project.id);
  fs.mkdirSync(projectDir, { recursive: true });

  const page = await browser.newPage();
  page.setDefaultTimeout(25000);

  const record = {
    id: project.id,
    title: project.title,
    url: project.url,
    finalUrl: project.url,
    httpStatus: null,
    hostingHints: [],
    loadMs: null,
    error: null,
    screens: [],
    meta: {},
    detectedStack: [],
    fontsLoaded: [],
    content: {},
    metrics: {},
    capturedAt: new Date().toISOString()
  };

  let responseHeaders = {};
  page.on('response', (res) => {
    if (res.request().resourceType() === 'document' && res.frame() === page.mainFrame()) {
      record.httpStatus = res.status();
      responseHeaders = res.headers();
    }
  });

  try {
    await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
    const startTime = Date.now();

    await page
      .goto(project.url, { waitUntil: 'networkidle2', timeout: 25000 })
      .catch(async () => {
        await page.goto(project.url, { waitUntil: 'domcontentloaded', timeout: 25000 });
      });

    // Allow fonts, animations, and lazy images to settle
    await sleep(2200);
    record.loadMs = Date.now() - startTime;
    record.finalUrl = page.url();

    if (responseHeaders['server']) record.hostingHints.push(`Server: ${responseHeaders['server']}`);
    if (responseHeaders['x-vercel-id']) record.hostingHints.push('Vercel Edge');
    if (responseHeaders['cf-ray']) record.hostingHints.push('Cloudflare');
    if (responseHeaders['x-powered-by']) record.hostingHints.push(responseHeaders['x-powered-by']);

    // Extract real DOM content & technical signals
    const extracted = await page.evaluate(() => {
      const clean = (s) => (s || '').replace(/\s+/g, ' ').trim();
      const html = document.documentElement.outerHTML;
      const scripts = Array.from(document.querySelectorAll('script[src]')).map((s) => s.getAttribute('src') || '');
      const styles = Array.from(document.querySelectorAll('link[rel="stylesheet"]')).map((l) => l.getAttribute('href') || '');
      const generator = document.querySelector('meta[name="generator"]')?.content || '';

      const stack = new Set();
      const scriptStr = scripts.join(' ').toLowerCase();
      const styleStr = styles.join(' ').toLowerCase();
      const htmlLow = html.toLowerCase();

      if (generator.toLowerCase().includes('wordpress') || htmlLow.includes('wp-content')) stack.add('WordPress');
      if (htmlLow.includes('elementor')) stack.add('Elementor');
      if (htmlLow.includes('__next') || scriptStr.includes('_next/')) stack.add('Next.js');
      if (htmlLow.includes('__nuxt') || scriptStr.includes('_nuxt/')) stack.add('Nuxt');
      if (document.querySelector('#root') && (scriptStr.includes('/assets/index-') || scriptStr.includes('vite'))) stack.add('React + Vite');
      else if (document.querySelector('[data-reactroot]') || htmlLow.includes('react')) stack.add('React');
      if (scriptStr.includes('tailwind') || /class="[^"]*(?:flex|grid|bg-|text-|px-|py-)/.test(html)) stack.add('Tailwind CSS');
      if (styleStr.includes('bootstrap') || scriptStr.includes('bootstrap')) stack.add('Bootstrap');
      if (scriptStr.includes('jquery')) stack.add('jQuery');
      if (scriptStr.includes('gsap') || htmlLow.includes('gsap')) stack.add('GSAP');
      if (htmlLow.includes('framer-motion') || htmlLow.includes('data-framer')) stack.add('Framer Motion');
      if (scriptStr.includes('three') || document.querySelectorAll('canvas').length > 0) stack.add('Canvas / WebGL');
      if (scriptStr.includes('gtag') || scriptStr.includes('googletagmanager')) stack.add('Google Analytics');
      if (htmlLow.includes('lucide')) stack.add('Lucide Icons');
      if (styleStr.includes('font-awesome') || styleStr.includes('fontawesome')) stack.add('Font Awesome');
      if (styleStr.includes('material+symbols') || styleStr.includes('material-icons')) stack.add('Material Symbols');
      if (styleStr.includes('fonts.googleapis.com')) stack.add('Google Fonts');
      if (htmlLow.includes('woocommerce')) stack.add('WooCommerce');
      if (htmlLow.includes('yoast') || htmlLow.includes('rank-math')) stack.add('SEO Plugin');
      if (htmlLow.includes('lottie')) stack.add('Lottie');
      if (htmlLow.includes('swiper')) stack.add('Swiper');
      if (htmlLow.includes('aos')) stack.add('AOS Animations');

      const fonts = Array.from(document.fonts || [])
        .filter((f) => f.status === 'loaded')
        .map((f) => f.family.replace(/['"]/g, ''));

      const navLinks = Array.from(document.querySelectorAll('header a, nav a'))
        .map((a) => clean(a.innerText))
        .filter((t) => t && t.length < 36);

      const h1s = Array.from(document.querySelectorAll('h1')).map((el) => clean(el.innerText)).filter(Boolean);
      const h2s = Array.from(document.querySelectorAll('h2')).map((el) => clean(el.innerText)).filter(Boolean);
      const paragraphs = Array.from(document.querySelectorAll('p'))
        .map((el) => clean(el.innerText))
        .filter((t) => t.length >= 30);

      const buttons = Array.from(document.querySelectorAll('button, a[role="button"]'))
        .map((el) => clean(el.innerText))
        .filter((t) => t && t.length < 40);

      const allLinks = Array.from(document.querySelectorAll('a[href]'));
      const origin = window.location.origin;
      const internalLinks = allLinks.filter((a) => {
        try {
          return new URL(a.href).origin === origin;
        } catch {
          return false;
        }
      }).length;

      return {
        meta: {
          pageTitle: document.title || '',
          description: document.querySelector('meta[name="description"]')?.content || '',
          ogTitle: document.querySelector('meta[property="og:title"]')?.content || '',
          ogDescription: document.querySelector('meta[property="og:description"]')?.content || '',
          generator,
          lang: document.documentElement.lang || ''
        },
        detectedStack: Array.from(stack),
        fontsLoaded: Array.from(new Set(fonts)).slice(0, 8),
        content: {
          h1: h1s.slice(0, 3),
          h2: Array.from(new Set(h2s)).slice(0, 12),
          navLinks: Array.from(new Set(navLinks)).slice(0, 12),
          buttons: Array.from(new Set(buttons)).slice(0, 10),
          paragraphs: Array.from(new Set(paragraphs)).slice(0, 8).map((p) => p.slice(0, 260)),
          bodySnippet: clean(document.body?.innerText || '').slice(0, 1200)
        },
        metrics: {
          docHeight: document.documentElement.scrollHeight,
          docWidth: document.documentElement.scrollWidth,
          domNodes: document.querySelectorAll('*').length,
          imagesCount: document.querySelectorAll('img').length,
          svgCount: document.querySelectorAll('svg').length,
          scriptsCount: scripts.length,
          stylesheetsCount: styles.length,
          totalLinks: allLinks.length,
          internalLinks,
          externalLinks: allLinks.length - internalLinks,
          hasCanvas: document.querySelectorAll('canvas').length > 0,
          hasVideo: document.querySelectorAll('video, iframe[src*="youtube"], iframe[src*="vimeo"]').length > 0,
          hasAudio: document.querySelectorAll('audio').length > 0,
          formCount: document.querySelectorAll('form').length,
          inputCount: document.querySelectorAll('input, textarea, select').length,
          hasViewportMeta: Boolean(document.querySelector('meta[name="viewport"]')),
          hasMetaDescription: Boolean(document.querySelector('meta[name="description"]')?.content),
          hasOgTags: Boolean(document.querySelector('meta[property^="og:"]')),
          hasCanonical: Boolean(document.querySelector('link[rel="canonical"]')),
          isHttps: window.location.protocol === 'https:'
        }
      };
    });

    record.meta = extracted.meta;
    record.detectedStack = extracted.detectedStack;
    record.fontsLoaded = extracted.fontsLoaded;
    record.content = extracted.content;
    record.metrics = extracted.metrics;

    // 1. Desktop Hero Screenshot
    const heroFile = '01-desktop-hero.jpg';
    await page.screenshot({ path: path.join(projectDir, heroFile), type: 'jpeg', quality: 84 });
    record.screens.push({
      file: `/work/${project.id}/${heroFile}`,
      label: 'Desktop Hero View (1440×900)',
      viewport: 'desktop'
    });

    const docHeight = extracted.metrics.docHeight || 900;

    // 2. Desktop Mid-Page Section
    if (docHeight > 1200) {
      const midY = Math.min(Math.round(docHeight * 0.38), docHeight - 900);
      await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), midY);
      await sleep(900);
      const midFile = '02-desktop-mid.jpg';
      await page.screenshot({ path: path.join(projectDir, midFile), type: 'jpeg', quality: 82 });
      record.screens.push({
        file: `/work/${project.id}/${midFile}`,
        label: 'Mid-Page Architecture & Content Flow',
        viewport: 'desktop'
      });
    }

    // 3. Desktop Lower Section
    if (docHeight > 2200) {
      const lowY = Math.min(Math.round(docHeight * 0.72), docHeight - 900);
      await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), lowY);
      await sleep(900);
      const lowFile = '03-desktop-low.jpg';
      await page.screenshot({ path: path.join(projectDir, lowFile), type: 'jpeg', quality: 82 });
      record.screens.push({
        file: `/work/${project.id}/${lowFile}`,
        label: 'Lower Sections & Conversion Surface',
        viewport: 'desktop'
      });
    }

    // 4. Mobile Hero Screenshot (390×844)
    await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await sleep(1000);
    const mobileFile = '04-mobile-hero.jpg';
    await page.screenshot({ path: path.join(projectDir, mobileFile), type: 'jpeg', quality: 84 });
    record.screens.push({
      file: `/work/${project.id}/${mobileFile}`,
      label: 'Mobile Responsive Viewport (390×844)',
      viewport: 'mobile'
    });

    console.log(`✓ [${project.id}] ${record.httpStatus} | ${record.loadMs}ms | ${record.screens.length} screens | Stack: ${record.detectedStack.join(', ') || 'Custom HTML/JS'}`);
  } catch (err) {
    record.error = err.message;
    console.error(`✗ [${project.id}] ERROR: ${err.message}`);
  } finally {
    await page.close();
  }

  return record;
}

async function run() {
  fs.mkdirSync(OUTPUT_ROOT, { recursive: true });
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
      '--disable-gpu-sandbox',
      '--ignore-certificate-errors',
      '--window-size=1440,900'
    ]
  });

  const results = [];
  for (const project of projects) {
    const rec = await captureProject(browser, project);
    results.push(rec);
  }

  await browser.close();
  fs.writeFileSync(TELEMETRY_PATH, JSON.stringify(results, null, 2), 'utf8');
  console.log(`\nDone! Captured ${results.length} projects -> ${TELEMETRY_PATH}`);
}

run().catch((err) => {
  console.error('Fatal error:', err);
  process.exit(1);
});
