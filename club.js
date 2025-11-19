(function () {
  'use strict';

  const form = document.querySelector('#player-form');
  if (!form) return;

  function showError(field, message) {
    let el = field.nextElementSibling;

    // Create .error element if it doesn't exist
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

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    clearErrors();

    const name = form.querySelector('[name="name"]');
    const age = form.querySelector('[name="age"]');
    const email = form.querySelector('[name="email"]');

    let ok = true;

    // Validation
    if (!name.value.trim()) {
      showError(name, 'Name is required');
      ok = false;
    }

    const ageValue = Number(age.value);
    if (!age.value || ageValue < 6 || ageValue > 40) {
      showError(age, 'Enter a valid age (6–40)');
      ok = false;
    }

    if (!email.value || !/^\S+@\S+\.\S+$/.test(email.value)) {
      showError(email, 'Valid email required');
      ok = false;
    }

    if (!ok) return;

    // Replace with your real Formspree ID
    const endpoint = 'https://formspree.io/f/{your-id}';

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
      .then(json => {
        alert('Registration submitted — thank you!');
        form.reset();
      })
      .catch(err => {
        // Mailto fallback
        const bodyText = [...data]
          .map(pair => `${pair[0]}: ${pair[1]}`)
          .join('\n');

        const mailto = `mailto:info@roadtogreatness.org?subject=Player Registration&body=${encodeURIComponent(bodyText)}`;

        window.location.href = mailto;
      });
  });
})();
