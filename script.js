// ── Navigation ────────────────────────────────────────────
const PAGES = ['home', 'marketplaces', 'dashboard', 'institucional'];
let currentPage = 'home';

function goTo(id) {
  if (!PAGES.includes(id)) return;
  currentPage = id;

  // pages
  PAGES.forEach(p => {
    const el = document.getElementById('page-' + p);
    if (el) el.classList.toggle('active', p === id);
  });

  // nav links
  document.querySelectorAll('.nav-links a[data-page]').forEach(a => {
    a.classList.toggle('active', a.dataset.page === id);
  });

  // dots
  document.querySelectorAll('.page-dot').forEach((dot, i) => {
    dot.classList.toggle('active', PAGES[i] === id);
  });

  // scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // close mobile menu
  document.getElementById('navLinks').classList.remove('open');

  // trigger animations for newly visible page
  setTimeout(triggerFadeIns, 100);

  // animate bars if dashboard
  if (id === 'dashboard') setTimeout(animateBars, 300);
}

// ── Mobile menu ───────────────────────────────────────────
function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('open');
}

// ── Navbar scroll shadow ──────────────────────────────────
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 10);
});

// ── Fade-in on scroll ─────────────────────────────────────
function triggerFadeIns() {
  const els = document.querySelectorAll('.page.active .fade-in');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  els.forEach(el => observer.observe(el));
}

// ── Bar chart animation ───────────────────────────────────
function animateBars() {
  document.querySelectorAll('#barChart .bar-fill').forEach(bar => {
    const w = bar.dataset.w;
    bar.style.width = w + '%';
  });
}

// ── Init ──────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  triggerFadeIns();
});
