(function () {
  'use strict';

  const input = document.getElementById('site-search');
  if (!input) return;

  const items = Array.from(document.querySelectorAll('[data-searchable]'));

  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();

    items.forEach(item => {
      const raw = item.getAttribute('data-searchable') || '';
      const text = raw.toLowerCase();

      // Show item if search is empty OR text includes query
      item.style.display = (!q || text.includes(q)) ? '' : 'none';
    });
  });

})();