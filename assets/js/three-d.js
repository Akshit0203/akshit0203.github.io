/* =========================================================
   3D layer - no libraries.
   1. Mouse-driven 3D tilt on cards
   2. Terminal parallax that follows the mouse
   ========================================================= */
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const hero = document.getElementById('home');

  if (reduced) return;

  /* ---------- 1. 3D tilt on cards ---------- */
  if (finePointer) {
    const cards = document.querySelectorAll('.proj, .skill, .aw, .cf, .stat, .talk, .vol, .tl-card, .cert, .wu-card');
    cards.forEach(el => {
      el.classList.add('tilt3d');
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        const max = r.width > 600 ? 3 : r.width > 360 ? 7 : 10;
        const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        el.style.setProperty('--rx', (-y * max).toFixed(2) + 'deg');
        el.style.setProperty('--ry', (x * max).toFixed(2) + 'deg');
        el.style.setProperty('--gx', ((x + .5) * 100).toFixed(1) + '%');
        el.style.setProperty('--gy', ((y + .5) * 100).toFixed(1) + '%');
        el.classList.add('tilting');
      });
      el.addEventListener('pointerleave', () => el.classList.remove('tilting'));
    });
  }

  /* ---------- 2. terminal parallax ---------- */
  const term = hero && hero.querySelector('.term');
  if (term && finePointer) {
    hero.addEventListener('pointermove', e => {
      const r = hero.getBoundingClientRect();
      term.style.setProperty('--hx', ((e.clientX - r.left) / r.width - .5).toFixed(3));
      term.style.setProperty('--hy', ((e.clientY - r.top) / r.height - .5).toFixed(3));
    });
    hero.addEventListener('pointerleave', () => { term.style.setProperty('--hx', 0); term.style.setProperty('--hy', 0); });
  }
})();
