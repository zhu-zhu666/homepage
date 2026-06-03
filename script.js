// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Nav shrink on scroll + progress bar
const nav = document.getElementById('nav');
const progress = document.getElementById('scrollProgress');
function onScroll(){
  const y = window.scrollY;
  nav.classList.toggle('scrolled', y > 40);
  const h = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Reveal on scroll
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
document.querySelectorAll('.reveal').forEach((el, i) => {
  el.style.transitionDelay = Math.min(i % 4, 3) * 60 + 'ms';
  revealObserver.observe(el);
});

// Animated counters
function animateCount(el){
  const target = parseFloat(el.dataset.count);
  const decimals = parseInt(el.dataset.decimals || '0', 10);
  const suffix = el.dataset.suffix || '';
  const dur = 1400;
  const start = performance.now();
  function tick(now){
    const p = Math.min((now - start) / dur, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    const val = target * eased;
    el.textContent = val.toFixed(decimals) + suffix;
    if (p < 1) requestAnimationFrame(tick);
    else el.textContent = target.toFixed(decimals) + suffix;
  }
  requestAnimationFrame(tick);
}
const countObserver = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) { animateCount(e.target); countObserver.unobserve(e.target); }
  });
}, { threshold: 0.6 });
document.querySelectorAll('.stat-num').forEach((el) => countObserver.observe(el));

// Active nav link via section observer
const navLinks = [...document.querySelectorAll('.nav-links a')];
const sections = navLinks
  .map((a) => document.querySelector(a.getAttribute('href')))
  .filter(Boolean);
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      const id = '#' + e.target.id;
      navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === id));
    }
  });
}, { threshold: 0.4, rootMargin: '-20% 0px -50% 0px' });
sections.forEach((s) => sectionObserver.observe(s));

// Course score data attributes (keeps HTML clean)
document.querySelectorAll('.course').forEach((c) => {
  const m = c.textContent.match(/(\d+)\s*$/);
  if (m){
    const score = m[1];
    const name = c.querySelector('b');
    c.innerHTML = '';
    c.appendChild(name);
    c.setAttribute('data-score', score);
  }
});

// Pointer-follow glow on focus cards
document.querySelectorAll('.focus-card').forEach((card) => {
  card.addEventListener('pointermove', (ev) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', (ev.clientX - r.left) + 'px');
    card.style.setProperty('--my', (ev.clientY - r.top) + 'px');
  });
});

// Subtle parallax on hero glows
const g1 = document.querySelector('.glow-1');
const g2 = document.querySelector('.glow-2');
window.addEventListener('pointermove', (e) => {
  const x = (e.clientX / window.innerWidth - 0.5);
  const y = (e.clientY / window.innerHeight - 0.5);
  if (g1) g1.style.transform = `translate(${x * 40}px, ${y * 40}px)`;
  if (g2) g2.style.transform = `translate(${x * -50}px, ${y * -30}px)`;
}, { passive: true });
