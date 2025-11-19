(function () {
  'use strict';

  const form = document.querySelector('#player-form');
  if (!form) return;

  function showError(field, message) {
    let el = field.nextElementSibling;

    // Create error element if missing
    if (!el || !el.classList.contains('error')) {
      el = document.createElement('div');
      el.className = 'error';
      el.style.color = '#ffcc00';
      el.style.marginTop = '6px';
      field.parentNode.insertBefore(el, field.nextSibling);
    }

    el.textContent = message;
  }

  function clearErrors() {
    form.querySelectorAll('.error').forEach(el => el.remove());
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    clearErrors();

    const name = form.querySelector('[name="name"]');
    const age = form.querySelector('[name="age"]');
    const email = form.querySelector('[name="email"]');

    let ok = true;

    if (!name.value.trim()) {
      showError(name, 'Name is required');
      ok = false;
    }

    const ageVal = Number(age.value);
    if (!age.value || ageVal < 6 || ageVal > 40) {
      showError(age, 'Enter a valid age');
      ok = false;
    }

    if (!email.value || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
      showError(email, 'Valid email required');
      ok = false;
    }

    if (!ok) return;

    // Prepare data once
    const data = new FormData(form);

    // Submit to Formspree (replace with your form ID)
    const endpoint = 'https://formspree.io/f/{your-id}';

    fetch(endpoint, {
      method: 'POST',
      body: data,
      headers: { 'Accept': 'application/json' }
    })
      .then(async (r) => {
        if (!r.ok) throw await r.json();
        return r.json();
      })
      .then(() => {
        alert('Registration submitted — thank you!');
        form.reset();
      })
      .catch(() => {
        // fallback: mailto if server unavailable
        const body = [...data].map(pair => pair.join(': ')).join('\n');
        const mailto = `mailto:info@roadtogreatness.org?subject=Player Registration&body=${encodeURIComponent(body)}`;
        window.location.href = mailto;
      });

  });
})();