// Interactivity for the live deck
(function () {
  // --- Toggle Tenpo / Mach / Both -----------------------------------
  document.querySelectorAll('.q-toggle').forEach((tg) => {
    const id = tg.dataset.toggle;
    const vs = document.querySelector(`.vs[data-vs="${id}"]`);
    tg.addEventListener('click', (e) => {
      const btn = e.target.closest('.q-toggle__btn');
      if (!btn) return;
      tg.querySelectorAll('.q-toggle__btn').forEach((b) => b.classList.remove('is-on'));
      btn.classList.add('is-on');
      const side = btn.dataset.side;
      if (side === 'both') vs.removeAttribute('data-show');
      else vs.dataset.show = side;
    });
  });

  // --- Lightbox for evidence imagery --------------------------------
  const lb = document.getElementById('lightbox');
  const lbImg = lb.querySelector('img');
  function openLB(src, alt) {
    lbImg.src = src; lbImg.alt = alt || '';
    lb.hidden = false;
  }
  function closeLB() {
    lb.hidden = true; lbImg.src = '';
  }
  document.addEventListener('click', (e) => {
    const z = e.target.closest('.evidence__zoom');
    const img = e.target.closest('.evidence img');
    if (z) { const i = z.parentElement.querySelector('img'); openLB(i.src, i.alt); return; }
    if (img) { openLB(img.src, img.alt); return; }
    if (e.target === lb || e.target.classList.contains('lightbox__close')) closeLB();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !lb.hidden) closeLB(); });

  // --- Agenda click-to-jump -----------------------------------------
  document.querySelectorAll('.agenda__item[data-go]').forEach((it) => {
    it.addEventListener('click', () => {
      const stage = document.querySelector('deck-stage');
      const n = parseInt(it.dataset.go, 10) - 1; // labels are 1-indexed
      if (stage && typeof stage.goTo === 'function') stage.goTo(n);
    });
  });
})();
