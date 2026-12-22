// ============ NAVIGATION ============
const nav = document.getElementById('nav');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

// Scroll effect
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
});

// Mobile menu toggle
navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  navToggle.classList.toggle('active');
});

// Close menu on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.classList.remove('active');
  });
});

// ============ STAT COUNTERS ============
const stats = document.querySelectorAll('.stat-number');
let statsAnimated = false;

function animateStats() {
  if (statsAnimated) return;
  const hero = document.querySelector('.hero-stats');
  if (!hero) return;
  const rect = hero.getBoundingClientRect();
  if (rect.top < window.innerHeight && rect.bottom > 0) {
    statsAnimated = true;
    stats.forEach(stat => {
      const target = parseInt(stat.dataset.count, 10);
      const duration = 1500;
      const start = performance.now();
      function update(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        stat.textContent = Math.floor(eased * target);
        if (progress < 1) requestAnimationFrame(update);
        else stat.textContent = target;
      }
      requestAnimationFrame(update);
    });
  }
}
window.addEventListener('scroll', animateStats);
window.addEventListener('load', animateStats);

// ============ SCROLL REVEAL ============
const revealElements = document.querySelectorAll(
  '.section-header, .about-text, .about-card, .project-card, .skill-card, .cert-card, .contact-info, .contact-form'
);
revealElements.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }, i * 60);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

revealElements.forEach(el => observer.observe(el));

// ============ CONTACT FORM ============
const form = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const phone = form.phone.value.trim();
  const subject = form.subject.value.trim();
  const message = form.message.value.trim();

  if (!name || !email || !phone || !subject || !message) {
    formStatus.textContent = 'Please fill in all fields.';
    formStatus.className = 'form-status error';
    return;
  }

  const submitButton = form.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  submitButton.textContent = 'Sending...';
  formStatus.textContent = '';
  formStatus.className = 'form-status';

  const formData = new FormData(form);
  formData.set('_subject', subject + ' — from ' + name);

  try {
    const response = await fetch(form.action, {
      method: 'POST',
      body: formData,
      headers: { Accept: 'application/json' }
    });

    const result = await response.json();
    if (!response.ok || result.success === false || result.success === 'false') {
      throw new Error(result.message || 'Unable to send your message.');
    }

    form.reset();
    formStatus.textContent = 'Thanks! Your message has been sent.';
    formStatus.className = 'form-status success';
  } catch (error) {
    formStatus.textContent = 'Sorry, your message could not be sent. Please try again.';
    formStatus.className = 'form-status error';
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = 'Send Message <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>';
  }
});

// ============ YEAR ============
document.getElementById('year').textContent = new Date().getFullYear();