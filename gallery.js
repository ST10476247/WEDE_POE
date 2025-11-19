(function () {
  'use strict';

  /* ------------------------------------
   * Create Lightbox Element
   * ------------------------------------ */
  const lb = document.createElement('div');
  lb.id = 'lightbox';
  lb.style.cssText = `
    position: fixed;
    inset: 0;
    width: 100%;
    height: 100%;
    display: none;
    align-items: center;
    justify-content: center;
    background: rgba(0,0,0,0.85);
    z-index: 2000;
    padding: 20px;
    box-sizing: border-box;
  `;

  lb.innerHTML = `
    <div style="position:relative;max-width:90%;max-height:90%;">
      <img id="lightbox-img"
           style="max-width:100%;max-height:100%;display:block;border-radius:6px;">
      <button id="lb-close"
              style="position:absolute;top:-12px;right:-12px;padding:8px;
                     border-radius:50%;background:#fff;border:none;cursor:pointer;
                     font-size:16px;line-height:1;">✕</button>
    </div>
  `;

  document.body.appendChild(lb);

  const imgEl = lb.querySelector('#lightbox-img');
  const closeBtn = lb.querySelector('#lb-close');

  /* ------------------------------------
   * Close Lightbox
   * ------------------------------------ */
  function closeLightbox() {
    lb.style.display = 'none';
    imgEl.src = ''; // Prevents stale image flashing
  }

  closeBtn.addEventListener('click', closeLightbox);

  // Clicking the background closes the lightbox
  lb.addEventListener('click', (e) => {
    if (e.target === lb) closeLightbox();
  });

  /* ------------------------------------
   * Open Lightbox on Thumbnail Click
   * ------------------------------------ */
  document.querySelectorAll('img.thumb[data-full]').forEach(img => {
    img.style.cursor = 'zoom-in';

    img.addEventListener('click', function () {
      const fullSrc = img.getAttribute('data-full');

      if (!fullSrc) return; // safety check

      imgEl.src = fullSrc;
      imgEl.alt = img.alt || '';
      lb.style.display = 'flex';
    });
  });

})();