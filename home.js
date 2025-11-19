(function () {
  'use strict';

  // Pulse Animation on CTA
  const cta = document.querySelector('.hero .btn');
  if (cta) {
    setInterval(() => {
      cta.classList.toggle('pulse');
    }, 2800);
  }

  // Panel Switching
  const nextBtns = document.querySelectorAll('[data-next-panel]');
  const panels = document.querySelectorAll('.panel');

  nextBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const current = document.querySelector('.panel.active');

      if (!current) return;

      let next = current.nextElementSibling;

      // Skip non-panels
      while (next && !next.classList.contains('panel')) {
        next = next.nextElementSibling;
      }

      // Loop back to first panel if no next exists
      if (!next) {
        next = panels[0];
      }

      current.classList.remove('active');
      next.classList.add('active');
    });
  });
})();