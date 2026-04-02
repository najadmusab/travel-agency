/* ══════════════════════════════════════════════
   LUMIÈRE TRAVEL — SHARED JS
   ══════════════════════════════════════════════ */

// ─── THEME ───
(function() {
  const saved = localStorage.getItem('lumiere-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
})();

document.addEventListener('DOMContentLoaded', function() {

  const html = document.documentElement;
  const toggle = document.getElementById('themeToggle');
  const themeIcon = toggle ? toggle.querySelector('.theme-icon') : null;

  function setTheme(t) {
    html.setAttribute('data-theme', t);
    localStorage.setItem('lumiere-theme', t);
    if (themeIcon) themeIcon.textContent = t === 'dark' ? '☀️' : '🌙';
  }
  setTheme(html.getAttribute('data-theme') || 'dark');
  if (toggle) toggle.addEventListener('click', () => {
    setTheme(html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
  });

  // ─── NAVBAR ───
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });

  // ─── HAMBURGER ───
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
      });
    });
  }

  // ─── SCROLL PROGRESS ───
  const progress = document.getElementById('scrollProgress');
  window.addEventListener('scroll', () => {
    if (!progress) return;
    const scrollTop = window.scrollY;
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (docH > 0 ? (scrollTop / docH) * 100 : 0) + '%';
  }, { passive: true });

  // ─── AOS (Intersection Observer) ───
  const aosEls = document.querySelectorAll('[data-aos]');
  const aosObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('aos-animate');
        aosObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  aosEls.forEach(el => aosObs.observe(el));

  // ─── SMOOTH SCROLL ───
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ─── LAZY IMAGES ───
  const lazyImgs = document.querySelectorAll('img[loading="lazy"]');
  if ('loading' in HTMLImageElement.prototype) {
    // native lazy loading
  } else {
    const imgObs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          const img = e.target;
          img.src = img.dataset.src || img.src;
          imgObs.unobserve(img);
        }
      });
    });
    lazyImgs.forEach(img => imgObs.observe(img));
  }
});
