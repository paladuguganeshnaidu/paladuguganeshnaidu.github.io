const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
const navRoot = document.querySelector('#floating-nav');

function setMenu(open) {
  if (!toggle || !nav) return;
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  nav.hidden = !open;
}

if (toggle && nav) {
  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    setMenu(nav.hidden);
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
  });

  document.addEventListener('click', (e) => {
    if (navRoot && !navRoot.contains(e.target)) setMenu(false);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !nav.hidden) {
      setMenu(false);
      toggle.focus();
    }
  });
}

// Motion pause control
const motion = document.querySelector('#motion-toggle');
let stopped = navigator.connection?.saveData || false;
try {
  stopped ||= localStorage.getItem('motion-paused') === 'true';
} catch {}

function applyMotion() {
  document.body.classList.toggle('motion-paused', stopped);
  if (!motion) return;
  motion.setAttribute('aria-pressed', String(stopped));
  motion.textContent = stopped ? 'Resume motion' : 'Pause motion';
}

applyMotion();
if (motion) {
  motion.addEventListener('click', () => {
    stopped = !stopped;
    try {
      localStorage.setItem('motion-paused', String(stopped));
    } catch {}
    applyMotion();
  });
}

// Subtle scroll settle without hiding elements
if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  document.body.classList.add('js-motion');
  const reveal = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          reveal.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.01, rootMargin: '140px 0px' },
  );
  for (const el of document.querySelectorAll('[data-reveal]')) {
    reveal.observe(el);
  }
}

// Project filters on /work/
const filters = document.querySelectorAll('[data-filter]');
if (filters.length) filters[0].closest('.filters').hidden = false;
for (const button of filters) {
  button.setAttribute('aria-pressed', String(button.classList.contains('active')));
  button.addEventListener('click', () => {
    for (const b of filters) {
      b.classList.toggle('active', b === button);
      b.setAttribute('aria-pressed', String(b === button));
    }
    for (const project of document.querySelectorAll('[data-type]')) {
      project.hidden = button.dataset.filter !== 'all' && project.dataset.type !== button.dataset.filter;
    }
  });
}
