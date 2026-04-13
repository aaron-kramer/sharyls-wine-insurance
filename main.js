'use strict';

// ── Mobile nav toggle ──────────────────────────────────────────
const navToggle = document.querySelector('.nav-toggle');
const navLinks  = document.querySelector('.nav-links');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('nav-open');
    navToggle.setAttribute('aria-expanded', open);
  });

  // Close on link click
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => navLinks.classList.remove('nav-open'));
  });
}

// ── Smooth nav background on scroll ───────────────────────────
const navWrap = document.querySelector('.nav-wrap');
window.addEventListener('scroll', () => {
  navWrap.classList.toggle('nav-scrolled', window.scrollY > 40);
}, { passive: true });

// ── Quote form submission ──────────────────────────────────────
const form = document.getElementById('quoteForm');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();

    const btn = form.querySelector('[type="submit"]');
    btn.disabled = true;
    btn.textContent = 'Sending…';

    // Simulate network request
    setTimeout(() => {
      form.innerHTML = `
        <div class="form-success">
          <div class="form-success-icon">&#10003;</div>
          <h3>Thank you! Your quote request was received.</h3>
          <p>Sharyl or a member of her team will reach out within 1 business day.</p>
        </div>
      `;
    }, 1200);
  });
}

// ── Animate elements into view ─────────────────────────────────
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.step, .coverage-card, .plan-card, .testimonial').forEach(el => {
  el.classList.add('fade-up');
  observer.observe(el);
});
