/* All writeups page (writeups/index.html): cards, topic filters and search.
   The list comes from writeups.js, the same file the home page uses. */
(function () {
  const box = document.getElementById('wul-cards'), bar = document.getElementById('wul-filters');
  const search = document.getElementById('wul-search'), count = document.getElementById('wul-count');
  const data = window.WRITEUPS;
  if (!box || !data) return;

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const LABEL = { ad: 'Active Directory', windows: 'Windows', linux: 'Linux', cloud: 'AWS' };
  const LOGO = {
    ad: ['active-directory', 393, 226, 'webp'],
    windows: ['windows', 300, 300, 'webp'],
    linux: ['linux', 253, 300, 'webp'],
    cloud: ['aws', 128, 80, 'svg']
  };
  const logo = w => {
    const o = LOGO[w.cat];
    return o ? `<img class="wu-os wu-os-${o[0]}" src="../assets/img/os/${o[0]}.${o[3]}" alt="" width="${o[1]}" height="${o[2]}">` : '';
  };
  const card = w => `
    <a class="wu-card" data-cat="${esc(w.cat)}" href="${esc(w.slug)}.html">
      <div class="wu-top"><span class="wu-plat">${esc(w.platform)}</span><span class="wu-dom" data-cat="${esc(w.cat)}">${esc(w.cat === 'ad' ? w.catLabel : w.os)}</span></div>
      <div class="wu-head"><h2>${esc(w.name)}</h2>${logo(w)}</div>
      <p class="wu-chain">${w.path.map(esc).join(' <b>\u2192</b> ')}</p>
      <div class="tags">${w.tags.slice(0, 5).map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>
      <div class="wu-foot-row">${w.read ? `<span class="wu-rt">~${esc(w.read)} min read</span>` : '<span></span>'}<span class="wu-read">read writeup <svg aria-hidden="true"><use href="#i-arrow"/></svg></span></div>
    </a>`;

  const text = new Map(data.map(w => [w, [w.name, w.platform, w.os, w.catLabel, ...w.path, ...w.tags].join(' ').toLowerCase()]));
  const cats = [...new Set(data.map(w => w.cat))];
  let cat = 'all';

  bar.innerHTML = ['all', ...cats].map(c =>
    `<button type="button" class="filter" data-c="${c}">${c === 'all' ? 'all' : LABEL[c] || c} <span>${c === 'all' ? data.length : data.filter(w => w.cat === c).length}</span></button>`).join('');

  function render() {
    const words = search.value.toLowerCase().split(/\s+/).filter(Boolean);
    const hits = data.filter(w => (cat === 'all' || w.cat === cat) && words.every(q => text.get(w).includes(q)));
    box.innerHTML = hits.map(card).join('');
    count.textContent = hits.length ? `${hits.length} writeup${hits.length === 1 ? '' : 's'}` : 'No writeups match. Try another word or topic.';
    bar.querySelectorAll('.filter').forEach(b => {
      b.classList.toggle('on', b.dataset.c === cat);
      b.setAttribute('aria-pressed', b.dataset.c === cat);
    });
  }
  bar.addEventListener('click', ev => {
    const b = ev.target.closest('.filter');
    if (b) { cat = b.dataset.c; render(); }
  });
  search.addEventListener('input', render);
  addEventListener('pageshow', render); // the browser may refill the search box after going back
  render();
})();
