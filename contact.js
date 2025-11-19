(function () {
  'use strict';

  const form = document.querySelector('#contact-form');
  if (!form) return;

  /* -------------------------------
   * Error Handling
   * ------------------------------- */
  function showError(field, message) {
    let el = field.nextElementSibling;

    if (!el || !el.classList.contains('error')) {
      el = document.createElement('div');
      el.className = 'error';
      el.style.color = '#ffcc00';
      el.style.marginTop = '6px';
      field.insertAdjacentElement('afterend', el);
    }

    el.textContent = message;
  }

  function clearErrors() {
    form.querySelectorAll('.error').forEach(e => e.remove());
  }

  /* -------------------------------
   * Form Submission
   * ------------------------------- */
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    clearErrors();

    const name = form.querySelector('[name="name"]');
    const email = form.querySelector('[name="email"]');
    const message = form.querySelector('[name="message"]');

    let ok = true;

    // Validation
    if (!name.value.trim()) {
      showError(name, 'Please enter your name');
      ok = false;
    }

    if (!/^\S+@\S+\.\S+$/.test(email.value.trim())) {
      showError(email, 'Valid email required');
      ok = false;
    }

    if (!message.value.trim()) {
      showError(message, 'Please enter a message');
      ok = false;
    }

    if (!ok) return;

    const endpoint = 'https://formspree.io/f/{your-id}'; // replace with actual Formspree ID
    const data = new FormData(form);

    fetch(endpoint, {
      method: 'POST',
      body: data,
      headers: { 'Accept': 'application/json' }
    })
      .then(async r => {
        if (!r.ok) throw await r.json();
        return r.json();
      })
      .then(() => {
        alert('Thank you — your message was sent.');
        form.reset();
      })
      .catch(() => {
        // Fallback to mailto if request fails
        const bodyText =
          `Name: ${name.value}\nEmail: ${email.value}\n\nMessage:\n${message.value}`;

        const mailto =
          `mailto:info@roadtogreatness.org` +
          `?subject=${encodeURIComponent('Contact from ' + (name.value || 'Visitor'))}` +
          `&body=${encodeURIComponent(bodyText)}`;

        window.location.href = mailto;
      });
  });
})();