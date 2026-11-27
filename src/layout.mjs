import { existsSync } from 'node:fs';
import { identity } from './content.mjs';
import { renderSections } from './sections.mjs';
import { renderContact, renderThanks } from './contact.mjs';
import { renderScene } from './scene.mjs';

const icons = {
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
  file: '<path d="M14 2H6a1 1 0 0 0-1 1v18a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V7z"/><path d="M14 2v6h5M8 13h8M8 17h6"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  expand: '<path d="M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6"/>',
  close: '<path d="m5 5 14 14M19 5 5 19"/>',
  menu: '<path d="M3 7h18M3 12h18M3 17h18"/>'
};
export function icon(name) {
  return '<svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + icons[name] + '</svg>';
}
const brand = '<img class="brand-symbol" src="/favicon.svg" width="39" height="39" alt=""><span>' + identity.shortName + '</span>';
const links = [['projects','Work'], ['about','About'], ['experience','Experience'], ['education','Education'], ['certificates','Certifications'], ['skills','Skills']];
const cvExists = existsSync('.' + identity.cv);
const portraitExists = existsSync('Portfolio.jpg');

function header(isHome) {
  const base = isHome ? '' : '/';
  return `<header class="masthead"><div class="container masthead-inner">
    <a class="brand" href="${base}#home" aria-label="Dhyan Patel, home">${brand}</a>
    <nav id="site-nav" class="site-nav" aria-label="Main navigation">
      ${links.map(([id, label]) => `<a href="${base}#${id}">${label}</a>`).join('')}
      <a class="mobile-extra" href="${base}#contact">Contact</a>
    </nav>
    <div class="header-actions"><a class="header-contact" href="${base}#contact">${icon('mail')}Get in touch</a>
    <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Open navigation" hidden>${icon('menu')}</button></div>
  </div></header>`;
}
function footer() {
  return `<footer class="site-footer"><div class="container">
    <div class="footer-main"><a class="brand" href="/#home">${brand}</a><nav aria-label="Footer navigation">
    ${links.map(([id,label]) => `<a href="/#${id}">${label}</a>`).join('')}<a href="/#contact">Contact</a></nav></div>
    <div class="footer-bottom"><span>© 2026 ${identity.name}</span><a href="${identity.source}">Portfolio source code</a></div>
  </div></footer>`;
}

function hero() {
  const separator = identity.name.lastIndexOf(' ');
  const portrait = portraitExists ? `<a class="portrait-print" href="/Portfolio.jpg" aria-label="Dhyan Patel — enlarge portrait" id="portrait-trigger">
      <img src="/media/portrait-220.webp" srcset="/media/portrait-220.webp 220w, /media/portrait-440.webp 440w" sizes="(max-width: 540px) 108px, 148px" width="220" height="234" alt="Dhyan in a suit outdoors">
      <span class="print-caption"><span>Dhyan Patel</span>${icon('expand')}</span></a>` : '';
  return `<section class="hero" id="home" aria-labelledby="hero-title"><div class="container hero-grid">
    <div class="hero-copy">
      <p class="hero-eyebrow"><span aria-hidden="true"></span>${identity.headline.replaceAll('&','&amp;')}</p>
      <h1 id="hero-title">${identity.name.slice(0,separator)}<br><em>${identity.name.slice(separator+1)}<span>.</span></em></h1>
      <p class="hero-location">${icon('pin')}${identity.location}</p>
      <p class="hero-intro">${identity.introduction}</p>
      <div class="hero-actions"><a class="button button-primary" href="#projects">${icon('grid')}View my work</a>
      ${cvExists ? `<a class="button button-outline" href="${identity.cv}">${icon('file')}View CV</a>` : ''}</div>
    </div>
    <div class="hero-visual">${renderScene()}${portrait}</div>
  </div></section>`;
}
function dialog() {
  if (!portraitExists) return '';
  return `<dialog id="portrait-dialog" aria-labelledby="portrait-title"><div class="dialog-heading">
      <h2 id="portrait-title">${identity.name}</h2><button class="dialog-close" type="button" aria-label="Close portrait">${icon('close')}</button></div>
    <img data-src="/media/portrait-full.webp" width="3008" height="4000" alt="Full portrait of Dhyan Nilesh Patel standing outdoors in a suit">
    <a class="original-portrait" href="/Portfolio.jpg">Open original photograph</a></dialog>`;
}
export function renderPage(isHome) {
  const title = isHome ? 'Dhyan Nilesh Patel — AI Engineer in London' : 'Thank you — Dhyan Nilesh Patel';
  const canonical = identity.portfolio;
  const description = 'Explore Dhyan Nilesh Patel’s work on recommendation systems, NLP and mobile apps, his AI engineering experience in London, and his CV.';
  const person = { '@context': 'https://schema.org', '@type': 'Person', name: identity.name, jobTitle: identity.role,
    url: canonical, email: identity.email, sameAs: [identity.github, identity.linkedin],
    address: { '@type': 'PostalAddress', addressLocality: 'London', addressCountry: 'GB' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'University of Hertfordshire' },
    knowsAbout: ['Recommendation systems','Natural language processing','Machine learning','Mobile app development'],
    ...(portraitExists ? { image: new URL('Portfolio.jpg', canonical).href } : {}) };
  return `<!doctype html>
<html lang="en-GB"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title><meta name="description" content="${description}"><meta name="theme-color" content="#faf9f6">
<link rel="icon" type="image/svg+xml" href="/favicon.svg"><link rel="canonical" href="${isHome ? canonical : new URL('thank-you.html', canonical).href}">
${isHome ? `<meta property="og:type" content="profile"><meta property="og:title" content="${title}"><meta property="og:description" content="${description}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${canonical}media/social-preview.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Dhyan Nilesh Patel, AI Engineer, with a TripMate-inspired globe of travel routes"><meta name="twitter:card" content="summary_large_image"><script type="application/ld+json">${JSON.stringify(person).replaceAll('<','\\u003c')}</script>` : '<meta name="robots" content="noindex">'}
<link rel="preload" href="/fonts/fraunces-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/style.css">${isHome ? '<link rel="stylesheet" href="/scene.css">' : ''}
<script type="module" src="/site.js"></script>${isHome ? '<script type="module" src="/contact.js"></script>' : '<script type="module" src="/thank-you.js"></script>'}
</head><body><a class="skip-link" href="#main">Skip to content</a>${header(isHome)}<main id="main" tabindex="-1">
${isHome ? hero() + renderSections() + renderContact() : renderThanks()}</main>${footer()}${isHome ? dialog() : ''}</body></html>`;
}
