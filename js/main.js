/* ============================================================
   PORTFOLIO — main.js
   Scroll reveal · Active nav · Skill bars · Mobile menu · Form
   ============================================================ */

'use strict';

// ── Mobile Nav ─────────────────────────────────────────────────
const hamburger = document.querySelector('.hamburger');
const navLinks  = document.querySelector('.nav-links');

hamburger?.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const isOpen = navLinks.classList.contains('open');
  hamburger.setAttribute('aria-expanded', isOpen);
});

// Close menu on link click
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ── Active nav link on scroll ───────────────────────────────────
const sections  = document.querySelectorAll('section[id], div[id]');
const navItems  = document.querySelectorAll('.nav-links a');

function setActiveNav() {
  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 100;
    if (window.scrollY >= top) current = sec.getAttribute('id');
  });

  navItems.forEach(a => {
    a.style.color = '';
    if (a.getAttribute('href') === `#${current}`) {
      a.style.color = 'var(--cyan)';
    }
  });
}

window.addEventListener('scroll', setActiveNav, { passive: true });

// ── Scroll Reveal ──────────────────────────────────────────────
const revealEls = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, idx) => {
    if (entry.isIntersecting) {
      // Stagger children
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, idx * 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => observer.observe(el));

// ── Skill Bars ─────────────────────────────────────────────────
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fills = entry.target.querySelectorAll('.skill-bar-fill');
      fills.forEach(fill => {
        const pct = fill.getAttribute('data-pct');
        fill.style.width = pct + '%';
      });
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.skill-card').forEach(card => barObserver.observe(card));

// ── Smooth scroll for CTA buttons ─────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ── Contact Form (demo) ────────────────────────────────────────
const form    = document.getElementById('contactForm');
const formMsg = document.getElementById('formMsg');

form?.addEventListener('submit', (e) => {
  e.preventDefault();

  const name  = form.querySelector('[name="name"]').value.trim();
  const email = form.querySelector('[name="email"]').value.trim();
  const msg   = form.querySelector('[name="message"]').value.trim();

  if (!name || !email || !msg) {
    formMsg.style.color = '#f87171';
    formMsg.textContent = '⚠ Please fill in all fields.';
    return;
  }

  // Simulate send
  const btn = form.querySelector('button[type="submit"]');
  btn.disabled = true;
  btn.textContent = 'Sending…';

  setTimeout(() => {
    formMsg.style.color = 'var(--cyan)';
    formMsg.textContent = `✓ Thanks, ${name}! I'll be in touch soon.`;
    form.reset();
    btn.disabled = false;
    btn.textContent = 'Send Message';
  }, 1200);
});

// ── Year auto-update ───────────────────────────────────────────
const yearEl = document.getElementById('currentYear');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ── Typing effect for hero subtitle ───────────────────────────
const typingEl = document.getElementById('typingText');
if (typingEl) {
  const phrases = [
    'Frontend Developer',
    'JavaScript Enthusiast',
    'UI/UX Explorer',
    'Open Source Contributor',
  ];

  let phrase = 0;
  let char   = 0;
  let del    = false;

  function type() {
    const current = phrases[phrase];

    if (!del) {
      typingEl.textContent = current.slice(0, char + 1);
      char++;
      if (char === current.length) {
        del = true;
        setTimeout(type, 1800);
        return;
      }
    } else {
      typingEl.textContent = current.slice(0, char - 1);
      char--;
      if (char === 0) {
        del = false;
        phrase = (phrase + 1) % phrases.length;
      }
    }
    setTimeout(type, del ? 55 : 95);
  }

  type();
}
