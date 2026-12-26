const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const reveals = document.querySelectorAll('.reveal');
if (reduced || !('IntersectionObserver' in window)) {
  reveals.forEach((element) => element.classList.add('seen'));
} else {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('seen');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  reveals.forEach((element) => observer.observe(element));
}

const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');
const confirmation = document.getElementById('contact-confirmation');
const button = form.querySelector('button[type="submit"]');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (button.disabled) return;
  button.disabled = true;
  confirmation.hidden = true;
  status.textContent = 'Sending…';

  try {
    const response = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) throw new Error('Form submission failed');

    form.reset();
    status.textContent = '';
    form.closest('details').open = false;
    confirmation.hidden = false;
    confirmation.focus();
  } catch {
    status.textContent = 'Your message couldn’t be sent. Please try again.';
  } finally {
    button.disabled = false;
  }
});

