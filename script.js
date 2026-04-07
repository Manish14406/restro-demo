/* ===== THE SECRET PLACE RESTO BAR – JAVASCRIPT ===== */

(function () {
  'use strict';

  // ─── CUSTOM CURSOR ──────────────────────────────────────────────────────────
  const cursorGlow = document.getElementById('cursor-glow');
  const cursorDot  = document.getElementById('cursor-dot');

  let mouseX = 0, mouseY = 0;
  let glowX  = 0, glowY  = 0;
  let dotX   = 0, dotY   = 0;
  let raf;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function animateCursor() {
    // Glow follows mouse lazily
    glowX += (mouseX - glowX) * 0.12;
    glowY += (mouseY - glowY) * 0.12;
    // Dot follows mouse tightly
    dotX  += (mouseX - dotX) * 0.45;
    dotY  += (mouseY - dotY) * 0.45;

    if (cursorGlow) {
      cursorGlow.style.left = glowX + 'px';
      cursorGlow.style.top  = glowY + 'px';
    }
    if (cursorDot) {
      cursorDot.style.left = dotX + 'px';
      cursorDot.style.top  = dotY + 'px';
    }
    raf = requestAnimationFrame(animateCursor);
  }
  raf = requestAnimationFrame(animateCursor);

  // Cursor hover expansion on interactive elements
  const hoverTargets = 'a, button, input, select, textarea, .drink-card, .food-card, .event-card, .gallery-item';
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(hoverTargets)) {
      document.body.classList.add('cursor-hover');
    }
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(hoverTargets)) {
      document.body.classList.remove('cursor-hover');
    }
  });

  // ─── NAVBAR SCROLL BEHAVIOUR ────────────────────────────────────────────────
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link:not(.nav-cta)');
  const sections = document.querySelectorAll('section[id]');

  function onScroll() {
    // Sticky style
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Active link tracking
    let current = '';
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });
    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load

  // ─── HAMBURGER MENU ─────────────────────────────────────────────────────────
  const hamburger = document.getElementById('hamburger');
  const navMenu   = document.getElementById('nav-links');

  hamburger.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
    // Prevent body scroll when menu is open
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close mobile menu when a link is clicked
  navMenu.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // ─── HERO PARTICLES ─────────────────────────────────────────────────────────
  const particleContainer = document.getElementById('particles');

  function createParticle() {
    if (!particleContainer) return;
    const p = document.createElement('div');
    p.classList.add('particle');
    const x = Math.random() * 100;
    const delay = Math.random() * 6;
    const duration = 5 + Math.random() * 8;
    const size = 1 + Math.random() * 3;

    p.style.cssText = `
      left: ${x}%;
      bottom: ${10 + Math.random() * 30}%;
      width: ${size}px;
      height: ${size}px;
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
    `;
    particleContainer.appendChild(p);

    // Remove after a few cycles to avoid DOM bloat
    setTimeout(() => p.remove(), (delay + duration * 3) * 1000);
  }

  // Create initial set
  for (let i = 0; i < 30; i++) createParticle();
  // Keep spawning
  setInterval(() => { for (let i = 0; i < 4; i++) createParticle(); }, 3000);

  // ─── INTERSECTION OBSERVER – SCROLL ANIMATIONS ──────────────────────────────
  const aosElements = document.querySelectorAll('[data-aos]');

  if ('IntersectionObserver' in window) {
    const aosObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Stagger siblings
          const siblings = Array.from(entry.target.parentElement.querySelectorAll('[data-aos]'));
          const index = siblings.indexOf(entry.target);
          entry.target.style.transitionDelay = (index * 0.1) + 's';
          entry.target.classList.add('is-visible');
          aosObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    aosElements.forEach((el) => aosObserver.observe(el));
  } else {
    // Fallback — show everything
    aosElements.forEach((el) => el.classList.add('is-visible'));
  }

  // ─── RESERVATION FORM ───────────────────────────────────────────────────────
  const form        = document.getElementById('reservation-form');
  const submitBtn   = document.getElementById('submit-btn');
  const formSuccess = document.getElementById('form-success');

  // Set minimum date for date picker to today
  const dateInput = document.getElementById('res-date');
  if (dateInput) {
    const today = new Date();
    const yyyy  = today.getFullYear();
    const mm    = String(today.getMonth() + 1).padStart(2, '0');
    const dd    = String(today.getDate()).padStart(2, '0');
    dateInput.setAttribute('min', `${yyyy}-${mm}-${dd}`);
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      // Animate button
      submitBtn.disabled = true;
      submitBtn.querySelector('.btn-text').textContent = 'Confirming...';

      setTimeout(() => {
        submitBtn.style.display = 'none';
        formSuccess.classList.add('show');
        form.reset();
        setTimeout(() => {
          formSuccess.classList.remove('show');
          submitBtn.style.display = '';
          submitBtn.disabled = false;
          submitBtn.querySelector('.btn-text').textContent = 'Confirm Reservation';
        }, 5000);
      }, 1400);
    });
  }

  // ─── SMOOTH ANCHOR SCROLL ──────────────────────────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      e.preventDefault();
      const navH = navbar ? navbar.offsetHeight : 0;
      const top  = targetEl.getBoundingClientRect().top + window.scrollY - navH;

      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  // ─── PARALLAX – hero image ──────────────────────────────────────────────────
  const heroImg = document.querySelector('.hero-img');

  function parallaxHero() {
    if (!heroImg || window.scrollY > window.innerHeight) return;
    heroImg.style.transform = `scale(1.07) translateY(${window.scrollY * 0.2}px)`;
  }

  window.addEventListener('scroll', parallaxHero, { passive: true });

  // ─── SECTION ENTRANCE – gold border glow on scroll ──────────────────────────
  const cards = document.querySelectorAll('.drink-card, .food-card, .event-card');
  if ('IntersectionObserver' in window) {
    const cardObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.borderColor = 'rgba(212,175,55,0.25)';
        }
      });
    }, { threshold: 0.1 });
    cards.forEach((c) => cardObserver.observe(c));
  }

  // ─── YEAR IN FOOTER ─────────────────────────────────────────────────────────
  const yearEls = document.querySelectorAll('.footer-bottom p');
  yearEls.forEach((el) => {
    el.innerHTML = el.innerHTML.replace('2026', new Date().getFullYear());
  });

  // ─── CURSOR: hide when leaving window ───────────────────────────────────────
  document.addEventListener('mouseleave', () => {
    if (cursorGlow) cursorGlow.style.opacity = '0';
    if (cursorDot)  cursorDot.style.opacity  = '0';
  });
  document.addEventListener('mouseenter', () => {
    if (cursorGlow) cursorGlow.style.opacity = '';
    if (cursorDot)  cursorDot.style.opacity  = '';
  });

})();
