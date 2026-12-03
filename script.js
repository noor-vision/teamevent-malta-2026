/**
 * Noor Vision team event sites: menu, active section, print, search, and GSAP reveals.
 * Markup comes from scripts/build.mjs. Anything that should fade in on scroll carries [data-reveal].
 */
document.addEventListener('DOMContentLoaded', () => {
  'use strict';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Mobile menu (CSS shows/hides it; this only toggles the state)
  const nav = document.getElementById('main-nav');
  const toggle = document.getElementById('menu-toggle');
  if (nav && toggle) {
    const set = (open) => { nav.classList.toggle('open', open); toggle.setAttribute('aria-expanded', String(open)); };
    toggle.addEventListener('click', () => set(!nav.classList.contains('open')));
    nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => set(false)));
  }

  // Highlight the section in view (native IntersectionObserver)
  const links = [...document.querySelectorAll('.nav-link[data-section]')];
  if (links.length) {
    const io = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach((e) =>
        links.forEach((l) => l.classList.toggle('active', l.dataset.section === e.target.id)));
    }, { rootMargin: '-40% 0px -55% 0px' });
    links.forEach((l) => { const s = document.getElementById(l.dataset.section); if (s) io.observe(s); });
  }

  // Print / save as PDF
  document.getElementById('btn-print')?.addEventListener('click', () => window.print());

  // Search: browser find on Enter
  const search = document.getElementById('site-search');
  search?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && search.value.trim() && typeof window.find === 'function') window.find(search.value.trim());
  });

  // GSAP: hero entrance + scroll reveals
  if (reduce || !window.gsap) return;
  gsap.registerPlugin(ScrollTrigger);

  gsap.from('.hero-copy > *', { y: 24, opacity: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out' });
  gsap.from('.hero-media img', { y: 24, opacity: 0, scale: 0.98, duration: 1, ease: 'power3.out', delay: 0.2 });

  gsap.set('[data-reveal]', { opacity: 0, y: 28 });
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 88%',
    once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out', overwrite: true }),
  });

  // Nothing may stay hidden in print
  window.addEventListener('beforeprint', () => gsap.set('[data-reveal]', { opacity: 1, y: 0 }));
});
