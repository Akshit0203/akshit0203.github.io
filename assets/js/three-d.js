/* =========================================================
   3D layer - no libraries.
   Mouse-driven 3D tilt on cards (border glow follows the pointer)
   ========================================================= */
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (reduced) return;

  /* ---------- 3D tilt on cards ---------- */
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
        el.style.setProperty('--mx', (e.clientX - r.left).toFixed(0) + 'px');
        el.style.setProperty('--my', (e.clientY - r.top).toFixed(0) + 'px');
        el.classList.add('tilting');
      });
      el.addEventListener('pointerleave', () => el.classList.remove('tilting'));
    });
  }
})();
