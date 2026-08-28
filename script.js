/* ═══════════════════════════════════════════
   BETADEV – Interactive Behaviors
   ═══════════════════════════════════════════ */

'use strict';

/* ── Header: scroll shadow ── */
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
  if (window.scrollY > 16) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
}, { passive: true });


/* ── Mobile Nav Drawer ── */
const navToggle = document.getElementById('nav-toggle');
const navDrawer = document.getElementById('nav-drawer');

function openDrawer() {
  navDrawer.classList.add('open');
  navToggle.classList.add('active');
  navToggle.setAttribute('aria-expanded', 'true');
  navDrawer.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeDrawer() {
  navDrawer.classList.remove('open');
  navToggle.classList.remove('active');
  navToggle.setAttribute('aria-expanded', 'false');
  navDrawer.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

navToggle.addEventListener('click', () => {
  const isOpen = navDrawer.classList.contains('open');
  if (isOpen) {
    closeDrawer();
  } else {
    openDrawer();
  }
});

// Close on outside click
document.addEventListener('click', (e) => {
  if (
    navDrawer.classList.contains('open') &&
    !navDrawer.contains(e.target) &&
    !navToggle.contains(e.target)
  ) {
    closeDrawer();
  }
});

// Close on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && navDrawer.classList.contains('open')) {
    closeDrawer();
    navToggle.focus();
  }
});

// Smooth scroll nav links (desktop)
document.querySelectorAll('.nav-links a, .nav-drawer a:not(.btn)').forEach(link => {
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href');
    if (href && href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const offset = 80; // height of sticky header
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }
  });
});


/* ── FAQ Accordion ── */
function toggleFaq(button) {
  const item = button.closest('.faq-item');
  const answerId = button.getAttribute('aria-controls');
  const answer = document.getElementById(answerId);
  const isActive = item.classList.contains('active');

  // Close all open items first
  document.querySelectorAll('.faq-item.active').forEach(openItem => {
    openItem.classList.remove('active');
    const openBtn = openItem.querySelector('.faq-question');
    openBtn.setAttribute('aria-expanded', 'false');
  });

  // If the clicked item was not active, open it
  if (!isActive) {
    item.classList.add('active');
    button.setAttribute('aria-expanded', 'true');
    // Smooth scroll to item
    setTimeout(() => {
      const top = item.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top, behavior: 'smooth' });
    }, 50);
  }
}

// Keyboard support for FAQ buttons
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleFaq(btn);
    }
  });
});


/* ── Scroll-triggered Fade-in Animations ── */
const fadeElements = document.querySelectorAll('.fade-in');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: '0px 0px -48px 0px',
    }
  );

  fadeElements.forEach(el => observer.observe(el));
} else {
  // Fallback: show all elements immediately
  fadeElements.forEach(el => el.classList.add('visible'));
}


/* ── Animated Counter (Hero stats) ── */
function animateCounter(el, target, duration = 1400) {
  const start = performance.now();
  const startVal = 0;

  function update(timestamp) {
    const elapsed = timestamp - start;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(startVal + (target - startVal) * eased);
    el.textContent = current;
    if (progress < 1) requestAnimationFrame(update);
  }

  requestAnimationFrame(update);
}

// Observe hero stats section
const heroStats = document.querySelector('.hero-stats');
let statsAnimated = false;

if (heroStats && 'IntersectionObserver' in window) {
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !statsAnimated) {
        statsAnimated = true;
        // Animate counters — these match HTML values
        const statNumbers = document.querySelectorAll('.hero-stat-number');
        if (statNumbers[0]) animateCounter(
          statNumbers[0].childNodes[0],
          80
        );
        if (statNumbers[2]) animateCounter(
          statNumbers[2].childNodes[0],
          12
        );
        statsObserver.disconnect();
      }
    });
  }, { threshold: 0.5 });

  statsObserver.observe(heroStats);
}


/* ── Active nav link highlighting on scroll ── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.style.color = '';
    link.style.fontWeight = '';
    const href = link.getAttribute('href');
    if (href === `#${current}`) {
      link.style.color = 'var(--color-navy)';
      link.style.fontWeight = '600';
    }
  });
}, { passive: true });


/* ── Smooth hash links for page load ── */
if (window.location.hash) {
  setTimeout(() => {
    const target = document.querySelector(window.location.hash);
    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  }, 300);
}
