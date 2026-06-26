/* =========================================================
   ANAGATA COFFEE — script.js
   Vanilla JS — No frameworks, no libraries
   KAIZEN Studio Portfolio Sample
   ========================================================= */

'use strict';

/* ---------------------------------------------------------
   1. IG STORY REMINDER BANNER (sessionStorage dismiss)
   --------------------------------------------------------- */
(function initIGReminder() {
  const banner   = document.getElementById('ig-reminder');
  const closeBtn = document.getElementById('ig-reminder-close');
  if (!banner) return;

  // Tampilkan jika belum di-dismiss di sesi ini
  if (!sessionStorage.getItem('ig-dismissed')) {
    banner.style.display = 'flex';
  }

  closeBtn?.addEventListener('click', () => {
    banner.style.display = 'none';
    sessionStorage.setItem('ig-dismissed', '1');
  });
})();


/* ---------------------------------------------------------
   2. NAVBAR SCROLL EFFECT
   --------------------------------------------------------- */
(function initNavbarScroll() {
  const nav = document.querySelector('.navbar');
  if (!nav) return;
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 50);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();


/* ---------------------------------------------------------
   3. HAMBURGER MOBILE MENU
   --------------------------------------------------------- */
(function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const menu      = document.getElementById('mobile-menu');
  const closeBtn  = document.getElementById('mobile-close');
  if (!hamburger || !menu) return;

  function openMenu() {
    menu.classList.add('open');
    hamburger.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    menu.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', () => {
    menu.classList.contains('open') ? closeMenu() : openMenu();
  });

  if (closeBtn) closeBtn.addEventListener('click', closeMenu);

  menu.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeMenu();
  });
})();


/* ---------------------------------------------------------
   4. TAB MENU
   --------------------------------------------------------- */
(function initTabs() {
  const buttons = document.querySelectorAll('.tab-btn');
  const panels  = document.querySelectorAll('.menu-panel');
  if (!buttons.length) return;

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.target;
      const target   = document.getElementById(targetId);
      if (!target) return;

      buttons.forEach(b => { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); });
      panels.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      target.classList.add('active');

      // Re-trigger fade-in untuk items di panel baru
      target.querySelectorAll('.fade-in').forEach(el => {
        el.classList.remove('visible');
        requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('visible')));
      });
    });
  });
})();


/* ---------------------------------------------------------
   5. SMOOTH SCROLL (offset untuk sticky navbar + banner)
   --------------------------------------------------------- */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();

      const navH   = document.querySelector('.navbar')?.offsetHeight || 70;
      const banner = document.getElementById('ig-reminder');
      const bannerH = (banner && banner.style.display !== 'none') ? banner.offsetHeight : 0;
      const offset  = navH + bannerH;
      const top     = target.getBoundingClientRect().top + window.scrollY - offset;

      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();


/* ---------------------------------------------------------
   6. INTERSECTION OBSERVER — FADE IN ON SCROLL
   --------------------------------------------------------- */
(function initFadeIn() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.fade-in, .fade-left').forEach(el => io.observe(el));
})();


/* ---------------------------------------------------------
   7. SCROLLSPY — AKTIF LINK NAVBAR
   --------------------------------------------------------- */
(function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  if (!sections.length || !navLinks.length) return;

  const navH = document.querySelector('.navbar')?.offsetHeight || 70;

  function update() {
    let current = '';
    sections.forEach(s => {
      if (s.getBoundingClientRect().top <= navH + 80) current = s.id;
    });
    navLinks.forEach(link => {
      const isActive = link.getAttribute('href') === '#' + current;
      link.style.color = isActive ? 'var(--krem)' : '';
    });
  }

  window.addEventListener('scroll', update, { passive: true });
  update();
})();


/* ---------------------------------------------------------
   8. TAHUN FOOTER OTOMATIS
   --------------------------------------------------------- */
(function initYear() {
  const el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
})();


/* ---------------------------------------------------------
   9. MENU CARD HOVER — subtle amber glow animation
   --------------------------------------------------------- */
(function initMenuCards() {
  document.querySelectorAll('.menu-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.boxShadow = '0 0 20px rgba(200, 134, 42, 0.1)';
    });
    card.addEventListener('mouseleave', function() {
      this.style.boxShadow = '';
    });
  });
})();
