const toggle = document.querySelector('.menu');
const nav = document.querySelector('#navigation');
function menu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  nav.classList.toggle('open', open);
}
toggle.addEventListener('click', () => menu(!nav.classList.contains('open')));
document.addEventListener('click', (e) => {
  if (!toggle.contains(e.target)) menu(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    menu(false);
    toggle.focus();
  }
});

const motion = document.querySelector('#motion-toggle');
const pause = document.querySelector('[data-pause]');
let stopped = navigator.connection?.saveData || false;
try {
  stopped ||= localStorage.getItem('motion-paused') === 'true';
} catch {}
function applyMotion() {
  document.body.classList.toggle('motion-paused', stopped);
  motion.setAttribute('aria-pressed', String(stopped));
  motion.textContent = stopped ? 'Resume motion' : 'Pause motion';
  pause?.setAttribute('aria-pressed', String(stopped));
  pause?.setAttribute('aria-label', stopped ? 'Resume animation' : 'Pause animation');
  document.dispatchEvent(new Event('motionchange'));
}
applyMotion();
for (const control of [motion, pause])
  control?.addEventListener('click', () => {
    stopped = !stopped;
    try {
      localStorage.setItem('motion-paused', String(stopped));
    } catch {}
    applyMotion();
  });

if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  document.body.classList.add('js-motion');
  const reveal = new IntersectionObserver(
    (entries) => {
      for (const entry of entries)
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          reveal.unobserve(entry.target);
        }
    },
    { threshold: 0.04 },
  );
  for (const el of document.querySelectorAll('[data-reveal],.card,.event,.phase,.milestone'))
    reveal.observe(el);
}

const filters = document.querySelectorAll('[data-filter]');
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
const contact = document.querySelector('#contact-dialog');
for (const a of document.querySelectorAll('[data-contact-open]'))
  a.addEventListener('click', (e) => {
    if (!contact.showModal) return;
    e.preventDefault();
    contact.showModal();
  });
contact.addEventListener('click', (e) => {
  if (e.target !== contact) return;
  const r = contact.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) contact.close();
});
