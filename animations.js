import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

function prefersReducedMotion() {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;
}

function qsa(selector, root = document) {
  return Array.from(root.querySelectorAll(selector));
}

function createBouncyReveal(elements, opts = {}) {
  const {
    y = 24,
    duration = 0.9,
    stagger = 0.08,
    ease = 'back.out(1.7)',
    start = 'top 85%'
  } = opts;

  const els = Array.isArray(elements) ? elements : [elements];
  if (!els.length) return;

  els.forEach((el) => {
    const targets = el.matches?.('[data-reveal-child]')
      ? [el]
      : qsa('[data-reveal-child]', el);

    const items = targets.length ? targets : [el];

    gsap.fromTo(
      items,
      { opacity: 0, y, rotate: 0.001 },
      {
        opacity: 1,
        y: 0,
        duration,
        ease,
        stagger,
        scrollTrigger: {
          trigger: el,
          start,
          once: true
        }
      }
    );
  });
}

function initHero() {
  const hero = document.querySelector('[data-animate="hero"]');
  if (!hero) return;

  const headline = hero.querySelector('[data-hero="headline"]');
  const subhead = hero.querySelector('[data-hero="subhead"]');
  const buttons = qsa('[data-hero="cta"]', hero);

  const tl = gsap.timeline({ defaults: { ease: 'back.out(1.7)' } });
  tl.fromTo(
    hero,
    { opacity: 0 },
    { opacity: 1, duration: 0.2, ease: 'power1.out' }
  );

  if (headline) {
    tl.fromTo(
      headline,
      { y: 26, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9 },
      0.05
    );
  }
  if (subhead) {
    tl.fromTo(
      subhead,
      { y: 18, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
      0.18
    );
  }
  if (buttons.length) {
    tl.fromTo(
      buttons,
      { y: 14, opacity: 0, scale: 0.96 },
      { y: 0, opacity: 1, scale: 1, duration: 0.6, stagger: 0.08 },
      0.28
    );
  }
}

function initNav() {
  const nav = document.querySelector('nav');
  if (!nav) return;
  gsap.fromTo(
    nav,
    { y: -14, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }
  );
}

function initSectionReveals() {
  const sections = qsa('[data-animate="section"]');
  createBouncyReveal(sections, { y: 22, stagger: 0.07 });

  const cards = qsa('[data-animate="card"]');
  cards.forEach((card) => {
    gsap.fromTo(
      card,
      { opacity: 0, y: 18, scale: 0.98 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 88%',
          once: true
        }
      }
    );
  });
}

function initMarquee() {
  const track = document.querySelector('.marquee-track');
  if (!track) return;

  // Smooth infinite marquee without CSS keyframes.
  // Uses transform-only animation for performance.
  const distance = track.scrollWidth / 2;
  if (!distance) return;

  gsap.to(track, {
    x: -distance,
    duration: 18,
    ease: 'none',
    repeat: -1
  });
}

export function initAnimations() {
  if (prefersReducedMotion()) {
    // Keep everything readable but avoid bouncy motion.
    qsa('[data-animate]').forEach((el) => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  initNav();
  initHero();
  initSectionReveals();
  initMarquee();
}

