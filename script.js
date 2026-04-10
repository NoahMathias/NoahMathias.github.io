/* ═══════════════════════════════════════════
   PORTFOLIO — script.js
   ═══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  // ─────────────────────────────────────────
  // HERO ANIMATIONS — déclarée EN PREMIER
  // ─────────────────────────────────────────
  function triggerHeroAnimations() {
    document.querySelectorAll('.hero .reveal-up, .hero .reveal-right').forEach(el => {
      el.classList.add('visible');
    });
  }

  // Déclenche les animations hero directement au chargement
  triggerHeroAnimations();
  // Sécurité : re-déclenche après un court délai au cas où
  setTimeout(triggerHeroAnimations, 100);

  // ─────────────────────────────────────────
  // CUSTOM CURSOR
  // ─────────────────────────────────────────
  const cursor       = document.getElementById('cursor');
  const cursorFollow = document.getElementById('cursor-follower');

  if (cursor && window.matchMedia('(pointer: fine)').matches) {
    let mouseX = 0, mouseY = 0;
    let followX = 0, followY = 0;

    document.addEventListener('mousemove', e => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.left = mouseX + 'px';
      cursor.style.top  = mouseY + 'px';
      document.body.classList.add('cursor-active');
    });

    document.addEventListener('mouseleave', () => {
      document.body.classList.remove('cursor-active');
    });

    function animateCursor() {
      followX += (mouseX - followX) * 0.12;
      followY += (mouseY - followY) * 0.12;
      cursorFollow.style.left = followX + 'px';
      cursorFollow.style.top  = followY + 'px';
      requestAnimationFrame(animateCursor);
    }
    animateCursor();

    document.querySelectorAll('a, button, .project-card, .hero-photo-block').forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.style.width = '50px';
        cursor.style.height = '50px';
        cursorFollow.style.width = '60px';
        cursorFollow.style.height = '60px';
      });
      el.addEventListener('mouseleave', () => {
        cursor.style.width = '10px';
        cursor.style.height = '10px';
        cursorFollow.style.width = '40px';
        cursorFollow.style.height = '40px';
      });
    });
  }

  // ─────────────────────────────────────────
  // NAV SCROLL
  // ─────────────────────────────────────────
  const nav = document.getElementById('nav');
  if (nav) {
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 60);
    });
  }

  // ─────────────────────────────────────────
  // MOBILE MENU
  // ─────────────────────────────────────────
  const navMenu    = document.getElementById('navMenu');
  const mobileMenu = document.getElementById('mobileMenu');
  let menuOpen = false;

  if (navMenu && mobileMenu) {
    navMenu.addEventListener('click', () => {
      menuOpen = !menuOpen;
      mobileMenu.classList.toggle('open', menuOpen);
      const spans = navMenu.querySelectorAll('span');
      if (menuOpen) {
        spans[0].style.transform = 'rotate(45deg) translate(4px, 4px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(4px, -4px)';
      } else {
        spans[0].style.transform = '';
        spans[1].style.opacity = '1';
        spans[2].style.transform = '';
      }
    });

    document.querySelectorAll('.mobile-link').forEach(link => {
      link.addEventListener('click', () => {
        menuOpen = false;
        mobileMenu.classList.remove('open');
        const spans = navMenu.querySelectorAll('span');
        spans[0].style.transform = '';
        spans[1].style.opacity = '1';
        spans[2].style.transform = '';
      });
    });
  }

  // ─────────────────────────────────────────
  // SCROLL REVEAL
  // ─────────────────────────────────────────
  const revealEls = document.querySelectorAll('.reveal-up, .reveal-right');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

  revealEls.forEach(el => revealObserver.observe(el));

  // Pages projet : trigger les éléments du hero direct
  if (document.querySelector('.projet-hero')) {
    document.querySelectorAll('.projet-hero-content .reveal-up').forEach(el => {
      el.classList.add('visible');
    });
  }

  // ─────────────────────────────────────────
  // SKILL BARS
  // ─────────────────────────────────────────
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
        entry.target.classList.add('animated');
        entry.target.style.width = entry.target.dataset.width + '%';
      }
    });
  }, { threshold: 0.3 });

  document.querySelectorAll('.skill-fill[data-width]').forEach(el => skillObserver.observe(el));

  // ─────────────────────────────────────────
  // CONTACT FORM
  // ─────────────────────────────────────────
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const btnSpan = form.querySelector('.btn-primary span');
      const btn = form.querySelector('.btn-primary');
      btnSpan.textContent = 'Message envoyé ✓';
      btn.style.background = '#4ade80';
      setTimeout(() => {
        btnSpan.textContent = 'Envoyer le message';
        btn.style.background = '';
        form.reset();
      }, 3000);
    });
  }

  // ─────────────────────────────────────────
  // PARALLAX ORBS
  // ─────────────────────────────────────────
  if (window.matchMedia('(pointer: fine)').matches) {
    const orbs = document.querySelectorAll('.hero .orb');
    document.addEventListener('mousemove', e => {
      const cx = (e.clientX / window.innerWidth  - 0.5) * 2;
      const cy = (e.clientY / window.innerHeight - 0.5) * 2;
      orbs.forEach((orb, i) => {
        const factor = (i + 1) * 10;
        orb.style.transform = `translate(${cx * factor}px, ${cy * factor}px)`;
      });
    });
  }

});
