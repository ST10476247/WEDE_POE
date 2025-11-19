(function () {
  'use strict';

  /* ------------------------------------
   * Smooth Scroll for Anchor Links
   * ------------------------------------ */
  document.addEventListener('click', function (e) {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;

    const targetId = a.getAttribute('href').slice(1);
    if (!targetId) return;

    const el = document.getElementById(targetId);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth' });
    }
  });

  /* ------------------------------------
   * Mobile Menu Toggle
   * ------------------------------------ */
  const menuBtn = document.querySelector('.menu-button');
  const navUl = document.querySelector('nav ul');

  if (menuBtn && navUl) {
    menuBtn.addEventListener('click', () => {
      navUl.classList.toggle('open');
      menuBtn.classList.toggle('open'); // optional: add animation class
    });
  }

  /* ------------------------------------
   * Auto-load HTML Snippets
   * ------------------------------------ */
  document.querySelectorAll('[data-load-html]').forEach(node => {
    const url = node.getAttribute('data-load-html');
    if (!url) return;

    fetch(url)
      .then(response => {
        if (!response.ok) {
          throw new Error(`Failed to load: ${url}`);
        }
        return response.text();
      })
      .then(html => {
        node.innerHTML = html;
      })
      .catch(err => {
        console.error(err);
        node.innerHTML = '<p style="color: #ffcc00;">Content failed to load.</p>';
      });
  });

})();
