/* ============================================================
   Tree Pros + Odds & Ends — Main JS
   ============================================================ */

(function () {
  'use strict';

  // ── Sticky Header ──────────────────────────────────────────
  const header = document.getElementById('site-header');

  function handleScroll() {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // ── Mobile Nav Toggle ──────────────────────────────────────
  const navToggle = document.getElementById('nav-toggle');
  const navLinks  = document.getElementById('nav-links');

  navToggle.addEventListener('click', function () {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close nav on link click
  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('open');
      navToggle.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // Close nav on outside click
  document.addEventListener('click', function (e) {
    if (
      navLinks.classList.contains('open') &&
      !navLinks.contains(e.target) &&
      !navToggle.contains(e.target)
    ) {
      navLinks.classList.remove('open');
      navToggle.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });

  // ── Active Nav Link on Scroll ──────────────────────────────
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-links li a[href^="#"]');

  function highlightNavLink() {
    let current = '';
    sections.forEach(function (section) {
      const top = section.offsetTop - 120;
      if (window.scrollY >= top) {
        current = section.getAttribute('id');
      }
    });
    navItems.forEach(function (link) {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', highlightNavLink, { passive: true });

  // ── Scroll Reveal ──────────────────────────────────────────
  const revealEls = document.querySelectorAll(
    '.service-card, .testimonial-card, .gallery-item, .about-perks li, .area-group'
  );

  revealEls.forEach(function (el) {
    el.classList.add('reveal');
  });

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealEls.forEach(function (el) {
    observer.observe(el);
  });

  // Staggered reveal for grids
  document.querySelectorAll('.services-grid, .testimonials-grid, .gallery-grid').forEach(function (grid) {
    const children = grid.querySelectorAll('.reveal');
    children.forEach(function (child, i) {
      child.style.transitionDelay = (i * 0.08) + 's';
    });
  });

  // ── Contact Form ───────────────────────────────────────────
  const form        = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success');

  if (form) {
    form.addEventListener('submit', function (e) {
      // Netlify handles submission; this handles the success UI
      const formData = new FormData(form);

      // Basic client-side validation
      const name  = formData.get('name') || '';
      const phone = formData.get('phone') || '';

      if (!name.trim() || !phone.trim()) {
        e.preventDefault();
        showFormError('Please fill in your name and phone number.');
        return;
      }

      // For Netlify forms, allow default submission but show success state
      // If JS fetch approach preferred (SPA-style):
      e.preventDefault();

      const submitBtn = form.querySelector('.btn-submit');
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';

      fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formData).toString(),
      })
        .then(function () {
          form.hidden = true;
          formSuccess.hidden = false;
          formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
        })
        .catch(function () {
          // Fallback — let form submit normally
          form.submit();
        });
    });
  }

  function showFormError(msg) {
    let err = form.querySelector('.form-error');
    if (!err) {
      err = document.createElement('p');
      err.className = 'form-error';
      err.style.cssText = 'color:#E76F51;font-size:.875rem;margin-bottom:8px;font-weight:600;';
      form.prepend(err);
    }
    err.textContent = msg;
    err.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  // ── Footer Year ────────────────────────────────────────────
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // ── Phone Number Click Tracking ────────────────────────────
  document.querySelectorAll('a[href^="tel:"]').forEach(function (link) {
    link.addEventListener('click', function () {
      // Placeholder for analytics (Google Analytics, etc.)
      if (typeof gtag === 'function') {
        gtag('event', 'phone_call', {
          event_category: 'contact',
          event_label: 'phone_click',
        });
      }
    });
  });

  // ── Smooth scroll polyfill for older iOS ──────────────────
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  console.log('%c🌲 Tree Pros + Odds & Ends', 'color:#40916C;font-size:1.2rem;font-weight:bold;');
})();
