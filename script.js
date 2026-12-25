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

// Keep the native Formspree submission so its hosted reCAPTCHA still works.
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  const returnKey = 'northstarter:contact-submit-attempt';
  let attempted = false;

  contactForm.addEventListener('submit', () => {
    attempted = true;
    try {
      sessionStorage.setItem(returnKey, '1');
    } catch {
      // The in-memory flag still works when the browser preserves this page.
    }
  });

  window.addEventListener('pageshow', () => {
    let shouldReset = attempted;
    try {
      shouldReset = shouldReset || sessionStorage.getItem(returnKey) === '1';
      if (shouldReset) sessionStorage.removeItem(returnKey);
    } catch {
      // Storage may be unavailable in some browser settings.
    }
    if (!shouldReset) return;
    attempted = false;

    // Wait until the browser has finished restoring the form's fields.
    setTimeout(() => {
      contactForm.reset();
      contactForm.closest('details')?.removeAttribute('open');
      if (window.location.hash === '#contact') {
        window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search);
      }
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }, 0);
  });
}
