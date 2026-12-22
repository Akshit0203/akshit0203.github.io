(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- year ---------- */
  const yr = $('#yr'); if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- topbar, progress, back-to-top ---------- */
  const topbar = $('.topbar'), progress = $('.progress'), toTop = $('.to-top');
  const onScroll = () => {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    topbar.classList.toggle('scrolled', y > 20);
    progress.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
    toTop.classList.toggle('show', y > innerHeight * 0.8);
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }));

  /* ---------- mobile menu ---------- */
  const menuBtn = $('.menu-btn');
  const setMenu = open => {
    document.body.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', open);
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  menuBtn.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
  $$('.nav a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  /* ---------- active nav link ---------- */
  const links = $$('.nav a[href^="#"]');
  const spy = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + en.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach(s => spy.observe(s));

  /* ---------- reveal on scroll ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target;
      const sibs = $$('.reveal', el.parentElement).filter(x => !x.classList.contains('in'));
      el.style.transitionDelay = Math.min(sibs.indexOf(el), 6) * 70 + 'ms';
      el.classList.add('in');
      io.unobserve(el);
    });
  }, { threshold: 0, rootMargin: '0px 0px -12% 0px' });
  $$('.reveal').forEach(el => io.observe(el));
  /* safety net: reveal anything already on-screen or taller than the viewport, in case the observer misses it */
  const revealNear = () => $$('.reveal').forEach(el => {
    if (el.classList.contains('in')) return;
    const r = el.getBoundingClientRect();
    if (r.top < innerHeight * 0.92 && r.bottom > 0) { el.classList.add('in'); io.unobserve(el); }
  });
  addEventListener('load', revealNear);
  addEventListener('scroll', revealNear, { passive: true });

  /* ---------- counters ---------- */
  const cio = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target, end = +el.dataset.count, t0 = performance.now(), dur = reduced ? 1 : 1400;
      const tick = t => {
        const p = Math.min((t - t0) / dur, 1);
        el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      cio.unobserve(el);
    });
  }, { threshold: 0.6 });
  $$('[data-count]').forEach(el => cio.observe(el));

  /* ---------- role ticker: titles scroll side by side in an endless loop ---------- */
  const typed = $('.typed');
  if (typed && !reduced) {
    const words = JSON.parse(typed.dataset.words);
    const role = typed.closest('.role');
    const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const group = () => words.map(w => `<span class="tk-item">${esc(w)}</span><i class="tk-sep" aria-hidden="true">◆</i>`).join('');
    role.classList.add('ticker');
    role.setAttribute('aria-label', words.join(', '));
    role.innerHTML = `<span class="tk-track" aria-hidden="true"><span class="tk-group">${group()}</span><span class="tk-group">${group()}</span></span>`;
    /* start the loop so the first title sits just inside the left fade, fully readable on arrival */
    const track = $('.tk-track', role);
    const startAtFirst = () => {
      const gw = $('.tk-group', track).getBoundingClientRect().width;
      if (!gw) return;
      const dur = parseFloat(getComputedStyle(track).animationDuration) || 38;
      const lead = role.getBoundingClientRect().width * 0.16;
      const shift = ((gw - lead) % gw + gw) % gw;
      track.style.animationDelay = `${-(shift / gw) * dur}s`;
    };
    startAtFirst();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(startAtFirst);
  }

  /* ---------- spotlight on cards ---------- */
  $$('.skill, .proj').forEach(card => {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', e.clientX - r.left + 'px');
      card.style.setProperty('--my', e.clientY - r.top + 'px');
    });
  });

  /* ---------- filters ---------- */
  const filterGroup = (btnAttr, items, itemAttr) => {
    const btns = $$(`[${btnAttr}]`);
    btns.forEach(b => b.addEventListener('click', () => {
      btns.forEach(x => x.classList.toggle('on', x === b));
      const f = b.getAttribute(btnAttr);
      items.forEach(it => {
        const show = f === 'all' || it.getAttribute(itemAttr).split(' ').includes(f);
        it.classList.toggle('hide', !show);
        if (show) it.classList.add('in');
      });
    }));
  };

  /* ---------- experience: collapse long bullet lists ---------- */
  $$('.tl-card').forEach(card => {
    const items = $$('li', card), KEEP = 2;
    if (items.length <= KEEP + 1) return;
    items.slice(KEEP).forEach(li => li.classList.add('extra'));
    const btn = document.createElement('button');
    btn.className = 'more-btn'; btn.type = 'button';
    const label = () => card.classList.contains('open') ? '- show less' : `+ ${items.length - KEEP} more`;
    btn.textContent = label(); btn.setAttribute('aria-expanded', 'false');
    btn.addEventListener('click', () => {
      card.classList.toggle('open');
      btn.textContent = label(); btn.setAttribute('aria-expanded', card.classList.contains('open'));
    });
    $('ul', card).after(btn);
  });

  /* ---------- copy email ---------- */
  const copyBtn = $('#copy-email');
  if (copyBtn) copyBtn.addEventListener('click', async () => {
    const label = $('span', copyBtn);
    try {
      await navigator.clipboard.writeText(copyBtn.dataset.email);
      label.textContent = 'Copied!';
    } catch { label.textContent = copyBtn.dataset.email; }
    copyBtn.classList.add('copy-ok');
    setTimeout(() => { label.textContent = 'Copy email'; copyBtn.classList.remove('copy-ok'); }, 2000);
  });

  /* ---------- platform cards: fit the logo between the heading and the stats ---------- */
  const fitLogos = () => $$('.logo-bg').forEach(card => {
    const badge = $('.plat-badge', card), stats = $('.aw-stats', card);
    if (!badge || !stats) return;
    const top = badge.offsetTop + badge.offsetHeight + 10;
    const h = stats.offsetTop - 12 - top;
    // start the logo after the furthest text line that shares its band
    let left = 0;
    [...card.children].forEach(el => {
      if (el === badge || el === stats || el.offsetTop + el.offsetHeight <= top || el.offsetTop >= top + h) return;
      const rg = document.createRange(); rg.selectNodeContents(el);
      [...rg.getClientRects()].forEach(q => {
        const y = q.top - card.getBoundingClientRect().top;
        if (y + q.height > top && y < top + h) left = Math.max(left, q.right - card.getBoundingClientRect().left);
      });
    });
    const room = card.clientWidth - 24 - (left + 16);
    card.style.setProperty('--lk-top', top + 'px');
    card.style.setProperty('--lk-h', Math.max(h, 40) + 'px');
    card.style.setProperty('--lk-left', Math.max(left + 16, card.clientWidth * .4) + 'px');
    card.classList.toggle('lk-none', room < 90 || h < 40);
  });
  fitLogos();
  addEventListener('resize', fitLogos);
  if (document.fonts) document.fonts.ready.then(fitLogos);

  /* ---------- background: drifting network graph ---------- */
  const cv = $('#bg');
  if (cv && !reduced) {
    const ctx = cv.getContext('2d');
    let W, H, pts = [], stars = [], mouse = { x: -9999, y: -9999 }, t = 0;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const P = [70, 120, 255], B = [110, 190, 255];
    const mix = k => P.map((c, i) => Math.round(c + (B[i] - c) * k)).join(',');
    const resize = () => {
      W = cv.width = innerWidth * dpr; H = cv.height = innerHeight * dpr;
      const area = innerWidth * innerHeight;
      const n = Math.round(Math.min(80, area / 20000));
      pts = Array.from({ length: n }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - .5) * .22 * dpr, vy: (Math.random() - .5) * .22 * dpr
      }));
      stars = Array.from({ length: Math.round(Math.min(220, area / 6000)) }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        r: (Math.random() * .9 + .3) * dpr, z: Math.random() * .8 + .2,
        ph: Math.random() * 6.28, sp: Math.random() * .02 + .006,
        hue: Math.random()
      }));
    };
    resize(); addEventListener('resize', resize);
    addEventListener('pointermove', e => { mouse.x = e.clientX * dpr; mouse.y = e.clientY * dpr; });
    const D = 150 * dpr;
    let packets = [], meteors = [], edges = [];
    const frame = () => {
      t++;
      ctx.clearRect(0, 0, W, H);
      // shooting stars: rare, fast, faint
      if (meteors.length < 1 && Math.random() < .004) {
        const ang = .45 + Math.random() * .35, sp = (9 + Math.random() * 7) * dpr;
        meteors.push({ x: Math.random() * W * .8, y: Math.random() * H * .35, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, life: 1 });
      }
      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        m.x += m.vx; m.y += m.vy; m.life -= .018;
        if (m.life <= 0 || m.x > W || m.y > H) { meteors.splice(i, 1); continue; }
        const tx = m.x - m.vx * 12, ty = m.y - m.vy * 12;
        const g = ctx.createLinearGradient(m.x, m.y, tx, ty);
        g.addColorStop(0, `rgba(220,236,255,${.85 * m.life})`);
        g.addColorStop(1, 'rgba(110,170,255,0)');
        ctx.strokeStyle = g; ctx.lineWidth = 1.6 * dpr;
        ctx.beginPath(); ctx.moveTo(m.x, m.y); ctx.lineTo(tx, ty); ctx.stroke();
      }
      // twinkling star field with scroll parallax
      const sy = scrollY * dpr;
      for (const st of stars) {
        const y = ((st.y - sy * st.z * .12) % H + H) % H;
        const a = (.25 + .75 * Math.abs(Math.sin(t * st.sp + st.ph))) * st.z * .8;
        ctx.fillStyle = st.hue > .7 ? `rgba(${mix(st.hue)},${a})` : `rgba(225,235,255,${a})`;
        ctx.beginPath(); ctx.arc(st.x, y, st.r, 0, 6.283); ctx.fill();
      }
      // drifting constellation network
      for (const p of pts) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
      }
      ctx.lineWidth = dpr;
      edges.length = 0;
      for (let a = 0; a < pts.length; a++) {
        const p = pts[a], col = mix(p.x / W);
        for (let b = a + 1; b < pts.length; b++) {
          const q = pts[b], d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < D) {
            ctx.strokeStyle = `rgba(${col},${(1 - d / D) * .2})`;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
            if (d < D * .85) edges.push(a, b);
          }
        }
        const md = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        const near = md < D * 1.5 ? 1 - md / (D * 1.5) : 0;
        if (near) {
          ctx.strokeStyle = `rgba(120,170,255,${near * .5})`;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
        ctx.fillStyle = `rgba(${col},${.12 + near * .25})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, (5 + near * 5) * dpr, 0, 6.283); ctx.fill();
        ctx.fillStyle = 'rgba(220,234,255,.85)';
        ctx.beginPath(); ctx.arc(p.x, p.y, (1.5 + near) * dpr, 0, 6.283); ctx.fill();
      }
      // data packets travelling along live links
      if (packets.length < 14 && edges.length && Math.random() < .08) {
        const k = (Math.random() * (edges.length / 2) | 0) * 2;
        const fwd = Math.random() < .5;
        packets.push({ a: fwd ? edges[k] : edges[k + 1], b: fwd ? edges[k + 1] : edges[k], u: 0, sp: .008 + Math.random() * .012 });
      }
      for (let i = packets.length - 1; i >= 0; i--) {
        const k = packets[i], p = pts[k.a], q = pts[k.b];
        k.u += k.sp;
        if (!p || !q || k.u >= 1 || Math.hypot(p.x - q.x, p.y - q.y) > D) { packets.splice(i, 1); continue; }
        const x = p.x + (q.x - p.x) * k.u, y = p.y + (q.y - p.y) * k.u;
        const u0 = Math.max(0, k.u - .14), x0 = p.x + (q.x - p.x) * u0, y0 = p.y + (q.y - p.y) * u0;
        const g = ctx.createLinearGradient(x0, y0, x, y);
        g.addColorStop(0, 'rgba(120,190,255,0)'); g.addColorStop(1, 'rgba(170,215,255,.75)');
        ctx.strokeStyle = g; ctx.lineWidth = 1.4 * dpr;
        ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x, y); ctx.stroke();
        ctx.fillStyle = 'rgba(120,185,255,.28)';
        ctx.beginPath(); ctx.arc(x, y, 4.5 * dpr, 0, 6.283); ctx.fill();
        ctx.fillStyle = 'rgba(235,245,255,.95)';
        ctx.beginPath(); ctx.arc(x, y, 1.5 * dpr, 0, 6.283); ctx.fill();
      }
      ctx.lineWidth = dpr;
      requestAnimationFrame(frame);
    };
    frame();
  }

  /* ---------- machine writeups ---------- */
  const wuBox = $('#wu-cards'), wuFilters = $('#wu-filters');
  if (wuBox && window.WRITEUPS) {
    const e = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const fmt = d => d ? new Date(d + 'T00:00:00').toLocaleDateString('en-GB', { month: 'short', year: 'numeric' }) : '';
    const data = window.WRITEUPS;
    const OS = {
      ad: ['active-directory', 'Active Directory', 393, 226],
      windows: ['windows', 'Windows', 300, 300],
      linux: ['linux', 'Linux', 253, 300]
    };
    const osLogo = w => {
      const o = OS[w.cat] || OS[String(w.os).toLowerCase()];
      return o ? `<img class="wu-os wu-os-${o[0]}" src="assets/img/os/${o[0]}.webp" alt="${o[1]}" width="${o[2]}" height="${o[3]}" loading="lazy">` : '';
    };
    const card = w => `
      <a class="wu-card" data-cat="${w.cat}" href="writeups/${e(w.slug)}.html">
        <div class="wu-top"><span class="wu-plat">${e(w.platform)}</span><span class="wu-dom" data-cat="${e(w.cat)}">${e(w.cat === 'ad' ? w.catLabel : w.os)}</span></div>
        <div class="wu-head"><h3>${e(w.name)}</h3>${osLogo(w)}</div>
        <p class="wu-chain">${w.path.map(e).join(' <b>\u2192</b> ')}</p>
        <div class="tags">${w.tags.slice(0, 5).map(t => `<span class="tag">${e(t)}</span>`).join('')}</div>
        <div class="wu-foot-row">${w.read ? `<span class="wu-rt">~${e(w.read)} min read</span>` : '<span></span>'}<span class="wu-read">read writeup <svg><use href="#i-arrow"/></svg></span></div>
      </a>`;
    const render = cat => { wuBox.innerHTML = data.filter(w => cat === 'all' || w.cat === cat).map(card).join(''); };
    if (wuFilters) {
      const cats = [...new Set(data.map(w => w.cat))];
      const label = { ad: 'Active Directory', linux: 'Linux', windows: 'Windows' };
      const count = c => data.filter(w => w.cat === c).length;
      wuFilters.innerHTML = `<button class="filter on" data-wf="all">all <span>${data.length}</span></button>`
        + cats.map(c => `<button class="filter" data-wf="${c}">${label[c] || c} <span>${count(c)}</span></button>`).join('');
      wuFilters.addEventListener('click', ev => {
        const b = ev.target.closest('.filter'); if (!b) return;
        wuFilters.querySelectorAll('.filter').forEach(x => x.classList.toggle('on', x === b));
        render(b.dataset.wf);
      });
    }
    render('all');
  }
})();

/* cursor light: a soft glow that follows the pointer across the page (desktop only) */
(function () {
  if (!matchMedia('(hover:hover) and (pointer:fine)').matches) return;
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  var el = document.createElement('div');
  el.className = 'cursor-light';
  el.setAttribute('aria-hidden', 'true');
  document.body.appendChild(el);
  var x = innerWidth / 2, y = innerHeight / 3, tx = x, ty = y, raf = 0;
  function step() {
    x += (tx - x) * 0.12; y += (ty - y) * 0.12;
    el.style.transform = 'translate(' + (x - 350) + 'px,' + (y - 350) + 'px)';
    raf = (Math.abs(tx - x) > 0.5 || Math.abs(ty - y) > 0.5) ? requestAnimationFrame(step) : 0;
  }
  addEventListener('pointermove', function (e) {
    tx = e.clientX; ty = e.clientY; el.classList.add('on');
    if (!raf) raf = requestAnimationFrame(step);
  }, { passive: true });
  document.addEventListener('pointerleave', function () { el.classList.remove('on'); });
})();

/* scroll-linked tint: exposes page scroll progress (0 to 1) as --sp for the background */
(function () {
  var root = document.documentElement, ticking = false;
  function upd() {
    var max = root.scrollHeight - innerHeight;
    root.style.setProperty('--sp', max > 0 ? (scrollY / max).toFixed(3) : 0);
    ticking = false;
  }
  addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(upd); } }, { passive: true });
  addEventListener('resize', upd);
  upd();
})();

/* toolbox: collapsed to the first groups, with a show-all toggle */
(function () {
  var box = document.getElementById('toolbox'); if (!box) return;
  var btn = box.querySelector('.tb-more'), txt = box.querySelector('.tb-more-txt');
  if (!btn) return;
  var label = txt.textContent;
  box.classList.add('tb-collapsed');
  btn.addEventListener('click', function () {
    var open = box.classList.toggle('tb-collapsed') === false;
    btn.setAttribute('aria-expanded', open);
    txt.textContent = open ? 'Show fewer' : label;
    if (!open) box.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  });
})();

/* AI agent buddy: a small robot that follows the mouse (desktop only).
   It faces the way it is moving, swings its arms while travelling, sways when idle
   and waves when the pointer is over something clickable. */
(function () {
  if (!matchMedia('(hover:hover) and (pointer:fine)').matches) return;
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  var bot = document.createElement('div');
  bot.className = 'agent-bot';
  bot.setAttribute('aria-hidden', 'true');
  bot.innerHTML = '<div class="ab-face">' +
    '<img class="ab-body" src="assets/img/agent-body.webp" alt="" width="268" height="240" decoding="async">' +
    '<img class="ab-arm ab-arm-l" src="assets/img/agent-arm-l.webp" alt="" width="268" height="240" decoding="async">' +
    '<img class="ab-arm ab-arm-r" src="assets/img/agent-arm-r.webp" alt="" width="268" height="240" decoding="async">' +
    '</div>';
  document.body.appendChild(bot);
  var face = bot.firstChild, armL = bot.querySelector('.ab-arm-l'), armR = bot.querySelector('.ab-arm-r');
  /* the robot always faces into the page (toward the content): when the pointer is on the left half it sits
     just left of the pointer facing right; on the right half it sits just right of it facing left */
  var GAP = 14, OY = 18, BW = 52;
  var x = innerWidth / 2, y = innerHeight / 2, vx = 0, vy = 0, tx = x, ty = y;
  var raf = 0, phase = 0, dir = 1, alert = false;
  var overText = false, TEXTY = 'p,li,h1,h2,h3,h4,h5,h6,a,button,blockquote,figcaption,td,th,dt,dd,label,.tag,.chip,.name,.by,.kind,.when,.award,.eyebrow';
  var ARM0 = 15.5, raNow = -15.5;       /* the arm's natural angle is ~15.5deg below level */
  var clamp = function (v, a) { return Math.max(-a, Math.min(a, v)); };
  function step(now) {
    var gx = tx + (dir === 1 ? -(BW + GAP) : GAP), gy = ty + OY;
    vx = (vx + (gx - x) * 0.06) * 0.78;   /* spring toward the target, with damping */
    vy = (vy + (gy - y) * 0.06) * 0.78;
    x += vx; y += vy;
    var speed = Math.min(Math.hypot(vx, vy), 12);
    face.classList.toggle('flip', dir === -1);
    phase += 0.05 + speed * 0.07;
    var swing = Math.sin(phase) * Math.min(12, 2 + speed * 1.6);
    var idle = Math.sin(now / 650) * 3;
    var la = swing + idle;
    var bob = Math.sin(now / 520) * 3;
    var tilt = clamp(vx * 1.2, 14);
    /* the content-side arm points at the cursor (what you're reading): aim from its shoulder to the pointer */
    var BH = BW * 240 / 268;
    var sx = x + BW * (dir === 1 ? 0.699 : 0.301), sy = y + bob + BH * 0.546;
    /* on text: aim at the cursor (the line being read). in empty space: point straight across at the content */
    var aim = overText ? Math.atan2(ty - sy, (tx - sx) * dir) * 180 / Math.PI : 0;   /* in the robot's own (unflipped) frame */
    aim = Math.max(-80, Math.min(35, aim));
    var raTarget = aim - ARM0 - tilt * dir - swing * 0.35 + (alert ? Math.sin(now / 90) * 4 : 0);
    raNow += (raTarget - raNow) * 0.25;
    var ra = raNow;
    armL.style.transform = 'rotate(' + la.toFixed(2) + 'deg)';
    armR.style.transform = 'rotate(' + ra.toFixed(2) + 'deg)';
    bot.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + (y + bob).toFixed(1) + 'px,0) rotate(' + tilt.toFixed(2) + 'deg)';
    raf = requestAnimationFrame(step);
  }
  addEventListener('pointermove', function (e) {
    /* which half of the screen the pointer is on decides the side; a dead zone in the middle avoids flip-flopping */
    var mid = innerWidth / 2;
    if (e.clientX < mid - 60) dir = 1;
    else if (e.clientX > mid + 60) dir = -1;
    tx = e.clientX; ty = e.clientY;
    /* is the pointer over readable content? (the robot itself ignores the pointer, so it never gets in the way) */
    var el = document.elementFromPoint(tx, ty);
    overText = !!(el && el.closest(TEXTY));
    if (!bot.classList.contains('on')) { x = tx + (dir === 1 ? -(BW + GAP) : GAP); y = ty + OY; bot.classList.add('on'); }
    if (!raf) raf = requestAnimationFrame(step);
  }, { passive: true });
  document.addEventListener('pointerleave', function () { bot.classList.remove('on'); });
  document.addEventListener('visibilitychange', function () {
    if (document.hidden && raf) { cancelAnimationFrame(raf); raf = 0; }
  });
  document.addEventListener('pointerover', function (e) {
    alert = !!e.target.closest('a,button,.chip,.filter,[role="button"]');
    bot.classList.toggle('alert', alert);
  });
})();

/* image lightbox: open image attachments in an overlay on the page instead of a new tab.
   Works for any <a> whose href is an image file; keeps target="_blank" as a no-JS fallback. */
(function () {
  var IMG_RE = /\.(webp|jpe?g|png|gif|avif)(\?.*)?$/i;
  var box, imgEl, capEl, prevBtn, nextBtn, group = [], idx = 0;

  function build() {
    box = document.createElement('div');
    box.className = 'lb';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.innerHTML =
      '<button class="lb-nav lb-prev" type="button" aria-label="Previous image">\u2039</button>' +
      '<figure class="lb-fig"><button class="lb-close" type="button" aria-label="Close">\u00d7</button><img class="lb-img" alt=""><figcaption class="lb-cap"></figcaption></figure>' +
      '<button class="lb-nav lb-next" type="button" aria-label="Next image">\u203a</button>';
    document.body.appendChild(box);
    imgEl = box.querySelector('.lb-img');
    capEl = box.querySelector('.lb-cap');
    prevBtn = box.querySelector('.lb-prev');
    nextBtn = box.querySelector('.lb-next');
    box.querySelector('.lb-close').addEventListener('click', close);
    prevBtn.addEventListener('click', function (e) { e.stopPropagation(); step(-1); });
    nextBtn.addEventListener('click', function (e) { e.stopPropagation(); step(1); });
    box.addEventListener('click', function (e) {
      if (!e.target.closest('.lb-img') && !e.target.closest('.lb-nav')) close();
    });
  }

  function show(i) {
    idx = (i + group.length) % group.length;
    var a = group[idx], inner = a.querySelector('img');
    imgEl.src = a.getAttribute('href');
    var cap = a.getAttribute('aria-label') || (inner && inner.alt) || '';
    capEl.textContent = cap;
    capEl.style.display = cap ? '' : 'none';
    var multi = group.length > 1;
    prevBtn.style.display = nextBtn.style.display = multi ? '' : 'none';
  }
  function step(d) { show(idx + d); }

  function open(a) {
    if (!box) build();
    var scope = a.closest('.tl-card, .talk, .vol, .report-card, article, section') || document;
    group = [].slice.call(scope.querySelectorAll('a[href]')).filter(function (x) {
      return IMG_RE.test(x.getAttribute('href') || '');
    });
    if (group.indexOf(a) < 0) group = [a];
    show(group.indexOf(a));
    box.classList.add('on');
    document.documentElement.style.overflow = 'hidden';
  }
  function close() {
    box.classList.remove('on');
    document.documentElement.style.overflow = '';
    setTimeout(function () { if (!box.classList.contains('on')) imgEl.src = ''; }, 250);
  }

  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest('a[href]');
    if (!a || !IMG_RE.test(a.getAttribute('href') || '')) return;
    e.preventDefault();
    open(a);
  });
  document.addEventListener('keydown', function (e) {
    if (!box || !box.classList.contains('on')) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') step(-1);
    else if (e.key === 'ArrowRight') step(1);
  });
})();

/* visitor stats (GoatCounter, cookie-free): key clicks, plus which sections
   people reach and which they stay on for 10+ seconds. Counts only, no timing data. */
(function () {
  var queue = [];
  function send(path, title) {
    var gc = window.goatcounter;
    if (gc && gc.count) gc.count({ path: path, title: title, event: true });
    else queue.push([path, title]);
  }
  var flush = setInterval(function () {
    var gc = window.goatcounter;
    if (gc && gc.count) { clearInterval(flush); queue.splice(0).forEach(function (q) { send(q[0], q[1]); }); }
  }, 1000);
  setTimeout(function () { clearInterval(flush); }, 30000);

  // clicks
  var RULES = [
    [/akshit-resume\.pdf/, 'click-resume', 'Opened resume'],
    [/sample-pentest-report\.pdf/, 'click-report', 'Opened pentest report'],
    [/mail\.google\.com|^mailto:/, 'click-email', 'Clicked Email me'],
    [/topmate\.io/, 'click-call', 'Clicked 1:1 call'],
    [/linkedin\.com/, 'click-linkedin', 'Clicked LinkedIn'],
    [/github\.com\/Akshit0203\/?$/i, 'click-github', 'Clicked GitHub profile'],
    [/github\.com/, 'click-github-repo', 'Opened a GitHub repo'],
    [/writeups\//, 'click-writeup', 'Opened a write-up'],
    [/credly\.com|credentials\.|certified\.tcm-sec|certs\.ine\.com|verify/i, 'click-verify', 'Opened a credential'],
    [/tryhackme\.com|hackthebox\.com|offsec\.com|hackerblueprint\.com|hacksmarter\.org|neetcode\.io/, 'click-profile', 'Opened a platform profile']
  ];
  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('a,button');
    if (!el) return;
    if (el.id === 'copy-email') { send('click-copy-email', 'Copied email'); return; }
    var href = el.getAttribute('href') || '';
    if (!href || href.charAt(0) === '#') return;
    for (var i = 0; i < RULES.length; i++) {
      if (RULES[i][0].test(href)) { send(RULES[i][1], RULES[i][2]); return; }
    }
  }, true);

  // sections: reached, and read for 10+ seconds
  if (!('IntersectionObserver' in window)) return;
  var READ_MS = 10000;
  var state = {};
  document.querySelectorAll('main section[id]').forEach(function (sec) {
    state[sec.id] = { reached: false, read: false, ms: 0, since: 0 };
  });
  function tick(id, on) {
    var s = state[id]; if (!s || s.read) return;
    var now = Date.now();
    if (s.since) { s.ms += now - s.since; s.since = 0; }
    if (s.ms >= READ_MS) { s.read = true; send('section-' + id + '-read', 'Read ' + id + ' (10s+)'); return; }
    if (on && !document.hidden) s.since = now;
  }
  var visible = {};
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      var id = en.target.id, s = state[id];
      var need = Math.min(innerHeight * 0.5, en.boundingClientRect.height * 0.5);
      var on = en.isIntersecting && en.intersectionRect.height >= need;
      if (on && !s.reached) { s.reached = true; send('section-' + id + '-reached', 'Reached ' + id); }
      visible[id] = on; tick(id, on);
    });
  }, { threshold: [0, .1, .2, .3, .4, .5, .6, .7, .8, .9, 1] });
  Object.keys(state).forEach(function (id) { io.observe(document.getElementById(id)); });
  setInterval(function () { Object.keys(visible).forEach(function (id) { if (visible[id]) tick(id, true); }); }, 1000);
  document.addEventListener('visibilitychange', function () {
    Object.keys(visible).forEach(function (id) { if (visible[id]) tick(id, !document.hidden); });
  });
})();
