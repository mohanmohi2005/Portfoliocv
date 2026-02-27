/* ─────────────────────────────────────────────
   Mohan K Portfolio · JavaScript
───────────────────────────────────────────── */

(function () {
  'use strict';

  /* ── Sticky Nav ── */
  const nav = document.getElementById('nav');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y > 30) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
    lastScroll = y;
  }, { passive: true });

  /* ── Mobile Toggle ── */
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
      navNavChanged(mobileMenu.classList.contains('open'));
    });

    // Close on link click
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        navNavChanged(false);
      });
    });
  }

  function navNavChanged(isOpen) {
    const spans = mobileToggle.querySelectorAll('span');
    if (isOpen) {
      spans[0].style.cssText = 'transform: rotate(45deg) translate(5px, 5px)';
      spans[1].style.cssText = 'opacity: 0; transform: scaleX(0)';
      spans[2].style.cssText = 'transform: rotate(-45deg) translate(5px, -5px)';
    } else {
      spans.forEach(s => (s.style.cssText = ''));
    }
  }

  /* ── Smooth Scroll for CTAs ── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ── IntersectionObserver — Fade in elements ── */
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  // Project cards fade-in
  document.querySelectorAll('.proj-card, .vp-card').forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `opacity 0.6s ${i * 0.12}s ease, transform 0.6s ${i * 0.12}s ease`;
    observer.observe(card);
  });


  /* ── Stack Reveal Box — touch toggle ── */
  const srbBox = document.getElementById('srb-box');
  if (srbBox) {
    // Touch start toggles revealed state (for mobile)
    srbBox.addEventListener('touchstart', function (e) {
      e.preventDefault();
      this.classList.toggle('revealed');
    }, { passive: false });

    // Keyboard accessibility
    srbBox.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        this.classList.toggle('revealed');
      }
    });
  }


  // Section headers
  document.querySelectorAll('.section-header').forEach(el => {
    el.classList.add('fade-up');
    observer.observe(el);
  });

  // Contact card
  const contactCard = document.querySelector('.contact-card');
  if (contactCard) {
    contactCard.classList.add('fade-up');
    observer.observe(contactCard);
  }

  // Timeline items
  document.querySelectorAll('.timeline-item').forEach((item, i) => {
    item.style.transitionDelay = `${i * 0.12}s`;
    observer.observe(item);
  });

  /* ── Skill Bars Animation ── */
  const skillBarObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('.comp-fill').forEach(bar => {
            bar.classList.add('animate');
          });
          skillBarObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  const compPanel = document.querySelector('.competencies-panel');
  if (compPanel) skillBarObserver.observe(compPanel);

  /* ── Card hover parallax effect ── */
  document.querySelectorAll('.bento-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const dx = (x - cx) / cx * 6;
      const dy = (y - cy) / cy * 4;
      card.style.transform = `translateY(-4px) rotateX(${-dy}deg) rotateY(${dx}deg)`;
      card.style.transformOrigin = 'center center';
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transformOrigin = '';
    });
  });

  /* ── Resume button ripple effect ── */
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const ripple = document.createElement('span');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;

      ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        border-radius: 50%;
        background: rgba(255,255,255,0.15);
        transform: scale(0);
        animation: ripple-anim 0.5s ease;
        pointer-events: none;
      `;

      this.style.position = 'relative';
      this.style.overflow = 'hidden';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });

  // Inject ripple animation once
  const style = document.createElement('style');
  style.textContent = `@keyframes ripple-anim { to { transform: scale(2.5); opacity: 0; } }`;
  document.head.appendChild(style);

  /* ── Typing cursor effect on hero title ── */
  const heroTitle = document.querySelector('.hero-title .line-3');
  if (heroTitle) {
    setTimeout(() => {
      const cursor = document.createElement('span');
      cursor.style.cssText = `
        display: inline-block;
        width: 3px;
        height: 0.8em;
        background: #a78bfa;
        margin-left: 6px;
        vertical-align: middle;
        border-radius: 2px;
        animation: blink 1.1s step-end infinite;
      `;
      heroTitle.appendChild(cursor);

      const blinkStyle = document.createElement('style');
      blinkStyle.textContent = `@keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }`;
      document.head.appendChild(blinkStyle);
    }, 900);
  }

  /* ── Active nav link highlighting ── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  const navObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => {
            link.style.color = '';
            if (link.getAttribute('href') === `#${entry.target.id}`) {
              link.style.color = '#a78bfa';
            }
          });
        }
      });
    },
    { threshold: 0.4 }
  );

  sections.forEach(s => navObserver.observe(s));

})();
