// Typed text animation
const phrases = [
  'AI Engineer',
  'LLM Systems Architect',
  'DocumentAI Builder',
  'Healthcare AI Developer',
  'Research & Patent Holder',
];
const el = document.getElementById('typed');
// The first phrase is already in the HTML, so start fully typed
let phraseIdx = 0, charIdx = phrases[0].length, deleting = true;

function type() {
  const current = phrases[phraseIdx];
  if (deleting) {
    el.textContent = current.slice(0, --charIdx);
    if (charIdx === 0) { deleting = false; phraseIdx = (phraseIdx + 1) % phrases.length; }
    setTimeout(type, 60);
  } else {
    el.textContent = current.slice(0, ++charIdx);
    if (charIdx === current.length) { deleting = true; setTimeout(type, 1800); return; }
    setTimeout(type, 80);
  }
}
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) setTimeout(type, 1800);

// Navbar scroll style
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.style.background = window.scrollY > 50
    ? 'rgba(13,17,23,0.97)'
    : 'rgba(13,17,23,0.85)';
});

// Mobile hamburger
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

function setMenu(open) {
  navLinks.classList.toggle('open', open);
  hamburger.setAttribute('aria-expanded', String(open));
}

hamburger.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
navLinks.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && navLinks.classList.contains('open')) { setMenu(false); hamburger.focus(); }
});

// Scroll fade-up animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.12 });

document.querySelectorAll(
  '.timeline-card, .project-card, .patent-card, .pub-card, .edu-card, .stat-card, .skill-group'
).forEach(el => {
  el.classList.add('fade-up');
  observer.observe(el);
});
