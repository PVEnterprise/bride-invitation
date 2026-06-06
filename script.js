/* ============================================================
   Srinivas & Padmavathi — interactions & animations
   ============================================================ */

/* ============ Scroll to top on every load ============ */
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
window.scrollTo(0, 0);

/* ============ Background Music ============ */
(function () {
  const bgm = document.getElementById('bgm');
  const btn = document.getElementById('music-btn');
  if (!bgm || !btn) return;

  bgm.volume = 0.45;

  function startMusic() {
    bgm.play().then(() => btn.classList.remove('is-paused')).catch(() => {});
  }

  // Try immediately on load
  startMusic();

  // Fallback: first interaction unlocks audio if browser blocked it
  ['click','touchstart','scroll','keydown'].forEach(ev =>
    window.addEventListener(ev, function h() {
      startMusic();
      ['click','touchstart','scroll','keydown'].forEach(e => window.removeEventListener(e, h));
    }, { once: true, passive: true })
  );

  // Toggle button
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (bgm.paused) {
      startMusic();
    } else {
      bgm.pause();
      btn.classList.add('is-paused');
    }
  });
})();

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Loader ---------- */
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => loader && loader.classList.add('hide'), 700);
  });
  // Fallback in case load already fired
  setTimeout(() => loader && loader.classList.add('hide'), 2200);

  /* ---------- Navbar scroll state + progress ---------- */
  const navbar = document.getElementById('navbar');
  const progress = document.getElementById('scroll-progress');
  const onScroll = () => {
    const y = window.scrollY;
    navbar.classList.toggle('scrolled', y > 60);
    const h = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
    })
  );

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll('.reveal-up');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -8% 0px' });
  revealEls.forEach(el => io.observe(el));

  /* ---------- Countdown ---------- */
  // Wedding muhurtham: 24 June 2026, 8:55 PM IST
  const target = new Date('2026-06-24T20:55:00+05:30').getTime();
  const elDays = document.getElementById('cd-days');
  const elHours = document.getElementById('cd-hours');
  const elMins = document.getElementById('cd-mins');
  const elSecs = document.getElementById('cd-secs');
  const pad = n => String(n).padStart(2, '0');

  function tick() {
    const diff = target - Date.now();
    if (diff <= 0) {
      elDays.textContent = elHours.textContent = elMins.textContent = elSecs.textContent = '00';
      return;
    }
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    elDays.textContent = pad(d);
    elHours.textContent = pad(h);
    elMins.textContent = pad(m);
    elSecs.textContent = pad(s);
  }
  tick();
  setInterval(tick, 1000);

  /* ---------- Falling petals ---------- */
  const petalLayer = document.getElementById('petals');
  if (petalLayer && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const glyphs = ['🌸', '🪔', '🌼', '✦', '🟡'];
    const count = window.innerWidth < 700 ? 12 : 22;
    for (let i = 0; i < count; i++) {
      const p = document.createElement('span');
      p.className = 'petal';
      p.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
      p.style.left = Math.random() * 100 + '%';
      p.style.fontSize = 12 + Math.random() * 16 + 'px';
      p.style.animationDuration = 7 + Math.random() * 9 + 's';
      p.style.animationDelay = -Math.random() * 12 + 's';
      petalLayer.appendChild(p);
    }
  }

  /* ---------- Hero parallax ---------- */
  const heroBg = document.querySelector('[data-parallax]');
  if (heroBg) {
    let ticking = false;
    const updateParallax = () => {
      const y = window.scrollY;
      if (y < window.innerHeight) heroBg.style.transform = `translate3d(0,${y * 0.25}px,0) scale(1.05)`;
      ticking = false;
    };
    window.addEventListener('scroll', () => {
      if (!ticking) { ticking = true; requestAnimationFrame(updateParallax); }
    }, { passive: true });
  }

});
