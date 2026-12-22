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

  /* ---------- experience: older internships behind a button ---------- */
  const jobs = $('#experience .timeline');
  const older = jobs ? $$('.tl-item', jobs).slice(5) : [];   // the first 5 always stay open
  if (older.length) {
    older.forEach(el => el.classList.add('tl-older'));
    const btn = document.createElement('button');
    btn.className = 'tb-more tl-toggle'; btn.type = 'button';
    btn.innerHTML = '<span></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
    const setOpen = open => {
      jobs.classList.toggle('tl-collapsed', !open);
      btn.setAttribute('aria-expanded', open);
      btn.firstChild.textContent = open ? 'Show fewer internships' : `+ ${older.length} earlier internships`;
    };
    btn.addEventListener('click', () => {
      const open = jobs.classList.contains('tl-collapsed'), y = btn.getBoundingClientRect().top;
      setOpen(open);
      if (open) revealNear();
      else scrollBy({ top: btn.getBoundingClientRect().top - y, behavior: 'instant' });   // keep the button in place when closing
    });
    jobs.append(btn); setOpen(false);
  }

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

  /* ---------- background: twinkling stars and the odd shooting star ---------- */
  const cv = $('#bg');
  if (cv && !reduced) {
    const ctx = cv.getContext('2d');
    let W, H, stars = [], t = 0;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const P = [70, 120, 255], B = [110, 190, 255];
    const mix = k => P.map((c, i) => Math.round(c + (B[i] - c) * k)).join(',');
    const resize = () => {
      W = cv.width = innerWidth * dpr; H = cv.height = innerHeight * dpr;
      const area = innerWidth * innerHeight;
      stars = Array.from({ length: Math.round(Math.min(220, area / 6000)) }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        r: (Math.random() * .9 + .3) * dpr, z: Math.random() * .8 + .2,
        ph: Math.random() * 6.28, sp: Math.random() * .02 + .006,
        hue: Math.random()
      }));
    };
    resize(); addEventListener('resize', resize);
    const meteors = [];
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
  var root = document.documentElement, ring = document.querySelector('.to-top'), ticking = false;
  function upd() {
    var max = root.scrollHeight - innerHeight;
    var v = max > 0 ? (scrollY / max).toFixed(3) : 0;
    if (ring) ring.style.setProperty('--sp', v);
    if (!root.classList.contains('has-sky')) root.style.setProperty('--sp', v);   // page-wide only for the fallback tint, as it restyles everything
    ticking = false;
  }
  addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(upd); } }, { passive: true });
  addEventListener('resize', upd);
  upd();
})();

/* sky: flowing aurora curtains behind the whole page. One small canvas, stretched to fill the screen.
   The light changes shape and shade as the page scrolls. The older CSS glow stays as the fallback. */
(function () {
  var root = document.documentElement, cv = document.createElement('canvas');
  var gl = cv.getContext('webgl', { alpha: false, antialias: false, depth: false });
  if (!gl) return;
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var VS = 'attribute vec2 a; void main() { gl_Position = vec4(a, 0.0, 1.0); }';
  var FS = [
    '#ifdef GL_FRAGMENT_PRECISION_HIGH', 'precision highp float;', '#else', 'precision mediump float;', '#endif',
    'uniform vec2 res, m; uniform float t, sp, hm;',
    'float h(vec2 p) { p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }',
    'float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);',
    '  return mix(mix(h(i), h(i + vec2(1.0, 0.0)), f.x), mix(h(i + vec2(0.0, 1.0)), h(i + vec2(1.0, 1.0)), f.x), f.y); }',
    'float fbm(vec2 p) { float v = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { v += a * n(p); p = p * 2.03 + 17.1; a *= 0.5; } return v; }',
    // one curtain: a folded lower hem, light rising from it in fine vertical rays
    'float curtain(vec2 p, float base, float seed, float tall, float ray) {',
    '  float x = p.x + 0.32 * (n(vec2(p.x * 1.3 + seed, t * 0.055 + seed)) - 0.5) + 0.05 * sin(p.y * 5.0 + t * 0.12 + seed);',
    '  float hem = base + 0.30 * (n(vec2(x * 1.15 + seed * 3.1, t * 0.045)) - 0.5) + 0.07 * sin(x * 4.2 + t * 0.10 + seed);',
    '  float d = p.y - hem;',
    '  float body = smoothstep(-0.05, 0.05, d) * exp(-max(d, 0.0) / tall);',
    '  float rays = 0.40 + 0.75 * n(vec2(x * ray, t * 0.16 + seed)) * (0.50 + 1.0 * n(vec2(x * ray * 2.7 + 9.0, t * 0.22)));',
    '  rays += 0.55 * exp(-abs(d - 0.02) * 34.0);',      // a brighter thread of light along the hem
    '  float patchy = smoothstep(0.22, 0.75, n(vec2(x * 0.9 - t * 0.03, seed * 5.0 + sp * 2.0)));',
    '  return body * rays * patchy;',
    '}',
    'void main() {',
    '  vec2 uv = gl_FragCoord.xy / res; float asp = max(res.x / res.y, 0.75);',
    '  vec2 p = vec2((uv.x - 0.5) * asp, uv.y);',
    '  p.x += (m.x - 0.5) * 0.035 + sp * 1.6; p.y += (m.y - 0.5) * 0.02;',
    '  float mid = exp(-pow((sp - 0.5) * 3.4, 2.0)), end = smoothstep(0.55, 1.0, sp);',
    '  vec3 deep = mix(vec3(0.030, 0.150, 0.400), vec3(0.060, 0.115, 0.410), mid); deep = mix(deep, vec3(0.020, 0.180, 0.390), end);',
    '  vec3 lit = mix(vec3(0.26, 0.60, 0.98), vec3(0.36, 0.52, 0.98), mid); lit = mix(lit, vec3(0.22, 0.70, 0.96), end);',
    // the sky is blue, with a small touch of purple that drifts through it, mostly toward the right
    '  float vio = 0.62 * smoothstep(0.50, 0.86, 0.62 * n(vec2(p.x * 1.5 + t * 0.018 + 3.0, p.y * 1.1 + sp * 4.0)) + 0.38 * uv.x);',
    '  deep = mix(deep, vec3(0.185, 0.085, 0.420), vio * 0.92); lit = mix(lit, vec3(0.60, 0.40, 1.00), vio * 0.92);',
    '  vec3 col = mix(vec3(0.003, 0.008, 0.022), mix(vec3(0.008, 0.022, 0.062), vec3(0.022, 0.014, 0.062), vio), smoothstep(0.1, 1.0, uv.y));',
    // wide, soft drifts of light on a slant, so the lower sky has depth without looking patchy
    '  vec2 s = vec2(p.x * 0.80 + p.y * 0.55, p.y * 1.25 - p.x * 0.45);',
    '  float q = n(s * 1.3 + vec2(t * 0.020, sp * 1.5));',
    '  float silk = 0.65 * n(s * vec2(0.9, 2.1) + q * 1.1 + vec2(0.0, sp * 3.0 + t * 0.012)) + 0.35 * n(s * vec2(1.9, 4.4) + q * 1.6);',
    '  float fold = smoothstep(0.30, 0.95, silk);',
    '  float side = smoothstep(0.05, 0.62, abs(uv.x - 0.5) * 1.25);',
    '  col += deep * fold * (0.14 + 0.30 * side);',
    // three curtains, far to near. On the home screen they arch over the name; further down they rise and move to
    // alternating sides, so the light keeps changing place and stays off the reading column
    '  float arch = hm * (0.10 - 0.34 * p.x * p.x / (asp * asp) * 1.6);',
    '  float lift = (1.0 - hm) * 0.07; vec2 c = vec2(p.x, p.y - arch - lift);',
    '  float far = curtain(c * vec2(0.9, 1.0), 0.78, 2.3, 0.22, 11.0);',
    '  float midc = curtain(c, 0.69, 7.9, 0.24, 17.0);',
    '  float near = curtain(c * vec2(1.15, 1.0) + vec2(3.0, 0.0), 0.62, 13.7, 0.15, 24.0);',
    '  float lean = 0.5 + 0.5 * sin(sp * 34.0); float where = mix(1.0 - uv.x, uv.x, lean);',
    '  float place = mix(0.22 + 0.78 * smoothstep(0.25, 0.95, where), 1.0, hm);',
    '  float up = smoothstep(0.38, 0.95, uv.y);',
    '  col += deep * (far * 0.90 + midc * 0.95) * (0.45 + 0.55 * up) * place;',
    '  col += lit * (midc * midc * 0.34 + near * near * 0.30 + near * 0.08) * (0.35 + 0.65 * up) * place;',
    // home screen: the lit edge of a planet along the bottom. It rises a little as you scroll, then fades
    '  float pl = smoothstep(0.60, 0.95, hm); if (pl > 0.0) {',
    '    float R = 1.9; vec2 pc = vec2((uv.x - 0.5) * asp, uv.y - (0.065 + (1.0 - hm) * 0.25) + R);',
    '    float e = length(pc) - R; float sun = exp(-pow((uv.x - 0.5) * 2.3, 2.0));',
    '    col *= 1.0 - 0.80 * pl * smoothstep(0.004, -0.03, e);',
    '    float air = e > 0.0 ? exp(-e * 11.0) : exp(e * 34.0);',
    '    col += deep * pl * air * (0.22 + 0.75 * sun);',
    '    col += lit * pl * exp(-abs(e) * 120.0) * (0.10 + 0.75 * sun);',
    '  }',
    // darker corners, then a touch of grain so the gradients never band
    '  col *= 1.0 - 0.45 * smoothstep(0.55, 1.15, length((uv - vec2(0.5, 0.62)) * vec2(1.0, 1.25)));',
    '  col += (h(gl_FragCoord.xy + fract(t) * 61.0) - 0.5) / 160.0;',
    '  gl_FragColor = vec4(max(col, 0.0), 1.0);',
    '}'].join('\n');
  var pr = gl.createProgram();
  [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]].forEach(function (k) {
    var o = gl.createShader(k[0]); gl.shaderSource(o, k[1]); gl.compileShader(o); gl.attachShader(pr, o);
  });
  gl.linkProgram(pr);
  cv.className = 'sky'; cv.setAttribute('aria-hidden', 'true');
  whenBuilt(gl, [pr], function () {
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
    gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var a = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    var U = {}; ['res', 'm', 't', 'sp', 'hm'].forEach(function (k) { U[k] = gl.getUniformLocation(pr, k); });
    var mx = .5, my = .5, tx = .5, ty = .5, sp = null, hm = 1, last = 0, T = 40 + Math.random() * 200, raf = 0;
    function size() {
      var k = Math.min(1, 560 / Math.max(innerWidth, innerHeight));
      cv.width = Math.max(2, Math.round(innerWidth * k)); cv.height = Math.max(2, Math.round(innerHeight * k));
      gl.viewport(0, 0, cv.width, cv.height);
    }
    function goal() { var max = root.scrollHeight - innerHeight; return max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0; }
    function home() { return Math.max(0, 1 - scrollY / innerHeight); }   // 1 on the home screen, 0 below it
    function draw() {
      gl.uniform2f(U.res, cv.width, cv.height); gl.uniform2f(U.m, mx, my);
      gl.uniform1f(U.t, T); gl.uniform1f(U.sp, sp); gl.uniform1f(U.hm, hm); gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    function frame(now) {
      raf = requestAnimationFrame(frame);
      if (now - last < 30) return;                         // about 30 frames a second is plenty for something this slow
      var dt = Math.min(.1, (now - last) / 1000); last = now; T += dt;
      sp += (goal() - sp) * .08; hm += (home() - hm) * .1; mx += (tx - mx) * .05; my += (ty - my) * .05;
      draw();
    }
    size(); sp = goal(); hm = home(); draw();
    document.body.insertBefore(cv, document.body.firstChild);
    root.classList.add('has-sky');
    requestAnimationFrame(function () { cv.classList.add('on'); });
    addEventListener('resize', function () { size(); sp = goal(); hm = home(); draw(); });
    cv.addEventListener('webglcontextlost', function () { cancelAnimationFrame(raf); root.classList.remove('has-sky'); cv.remove(); });
    if (still) { addEventListener('scroll', function () { sp = goal(); hm = home(); draw(); }, { passive: true }); return; }
    addEventListener('pointermove', function (e) { tx = e.clientX / innerWidth; ty = 1 - e.clientY / innerHeight; }, { passive: true });
    raf = requestAnimationFrame(frame);
  });
})();

/* star dust: thousands of fine, faint stars gathered in a slanted band, painted once and then only slid
   a little as the page scrolls, so it adds depth for almost no work */
(function () {
  var cv = document.createElement('canvas'), c = cv.getContext('2d'); if (!c) return;
  var SLIDE = 140, w = 0, h = 0, wait = 0, still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  function bell() { return (Math.random() + Math.random() + Math.random()) / 1.5 - 1; }
  function paint() {
    w = innerWidth; h = innerHeight + SLIDE;
    var d = Math.min(devicePixelRatio || 1, 1.5), many = Math.min(3200, Math.round(w * h / 520));
    cv.width = Math.round(w * d); cv.height = Math.round(h * d); cv.style.height = h + 'px';
    c.setTransform(d, 0, 0, d, 0, 0);
    for (var i = 0; i < many; i++) {
      var x = Math.random() * w, band = i % 4 !== 0;       // three in four sit in the band, the rest anywhere
      var y = band ? h * (.86 - .62 * x / w) + bell() * h * .30 : Math.random() * h;
      var calm = Math.min(1, .45 + Math.pow(Math.abs(x / w - .5) * 2, 2) * .9);   // fainter behind the text column
      var big = Math.random(), r = big > .985 ? 1.5 : big > .85 ? 1.1 : .75;
      c.fillStyle = ['#ffffff', '#cfe2ff', '#a9c0ff'][i % 3];
      c.globalAlpha = (.12 + Math.random() * .5) * calm; c.fillRect(x, y, r, r);
    }
  }
  function slide() {
    var max = document.documentElement.scrollHeight - innerHeight;
    cv.style.transform = 'translate3d(0,' + (max > 0 ? -SLIDE * Math.min(1, Math.max(0, scrollY / max)) : 0).toFixed(1) + 'px,0)';
  }
  cv.className = 'dust'; cv.setAttribute('aria-hidden', 'true');
  paint(); document.body.insertBefore(cv, document.getElementById('bg'));
  if (!still) { slide(); addEventListener('scroll', slide, { passive: true }); }
  addEventListener('resize', function () {                 // phones resize when the address bar hides: ignore that
    if (innerWidth === w && innerHeight + SLIDE - h < 90) return;
    clearTimeout(wait); wait = setTimeout(paint, 200);
  });
})();

/* mouse strands: a bundle of fine springy threads that chase the pointer, overshoot, and gather back into it
   (desktop, home screen only). Each thread is a chain of points: the first is pulled by the mouse, every other one by the
   point before it. It draws only while something is moving, so a resting mouse costs nothing. */
(function () {
  if (!matchMedia('(hover:hover) and (pointer:fine)').matches || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  var cv = document.createElement('canvas'), c = cv.getContext('2d'); if (!c) return;
  cv.className = 'trail'; cv.setAttribute('aria-hidden', 'true'); document.body.appendChild(cv);

  var THREADS = 20, POINTS = 50, STEP = 1000 / 60;
  var HUE_MID = 222, HUE_SWING = 16;                        // the site's own shades: blue, with a hint of violet
  var dpr = Math.min(window.devicePixelRatio || 1, 1.5), mx = 0, my = 0, raf = 0, last = 0, owed = 0, hueT = -1.57, box = null;
  var X = [], Y = [], U = [], V = [];                      // position and speed of every point, one row per thread
  for (var i = 0; i < THREADS; i++) { X.push(new Float32Array(POINTS)); Y.push(new Float32Array(POINTS)); U.push(new Float32Array(POINTS)); V.push(new Float32Array(POINTS)); }

  function size() { cv.width = Math.round(innerWidth * dpr); cv.height = Math.round(innerHeight * dpr); box = null; }
  size(); addEventListener('resize', size);
  // home screen only: it fades out over the first part of the scroll and is off for the rest of the page
  var begun = false, show = 1;
  function fade() {
    var was = show; show = Math.max(0, Math.min(1, 1.25 - scrollY / (innerHeight * .4)));
    if (show !== was) cv.style.opacity = show;
    if (!show) begun = false;                              // coming back, the threads start fresh at the mouse
  }
  addEventListener('scroll', fade, { passive: true }); fade();
  addEventListener('pointermove', function (e) {
    if (!show || (e.pointerType && e.pointerType !== 'mouse')) return;
    mx = e.clientX; my = e.clientY;
    if (!begun) { begun = true; for (var i = 0; i < THREADS; i++) { X[i].fill(mx); Y[i].fill(my); } }
    if (!raf) { last = performance.now(); owed = 0; raf = requestAnimationFrame(frame); }
  }, { passive: true });

  // one tick of the springs; returns how much is still moving
  function tick() {
    var busy = 0;
    for (var i = 0; i < THREADS; i++) {
      var x = X[i], y = Y[i], u = U[i], v = V[i], f = i / (THREADS - 1);
      var pull = .34 + .13 * f + .02 * Math.sin(i * 7.3), drag = .505 - .02 * Math.abs(Math.sin(i * 2.1));   // every thread is tuned a little differently, which fans them out
      for (var n = 0; n < POINTS; n++) {
        if (n) { u[n] += (x[n - 1] - x[n]) * pull + u[n - 1] * .25; v[n] += (y[n - 1] - y[n]) * pull + v[n - 1] * .25; }
        else { u[0] += (mx - x[0]) * pull; v[0] += (my - y[0]) * pull; }
        u[n] *= drag; v[n] *= drag; x[n] += u[n]; y[n] += v[n]; pull *= .98;
      }
      busy = Math.max(busy, Math.abs(x[POINTS - 1] - mx) + Math.abs(y[POINTS - 1] - my), Math.abs(u[0]) + Math.abs(v[0]));
    }
    return busy;
  }

  function frame(now) {
    owed = Math.min(owed + now - last, STEP * 5); last = now;
    var busy = 1; while (owed >= STEP) { busy = tick(); owed -= STEP; hueT += .004; }
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (box) c.clearRect(box[0], box[1], box[2] - box[0], box[3] - box[1]);
    if (busy < .6 || !show) { box = null; raf = 0; return; }        // all gathered in: stop until the mouse moves again
    var x0 = 1e5, y0 = 1e5, x1 = -1e5, y1 = -1e5;
    c.globalCompositeOperation = 'lighter'; c.lineWidth = 1; c.lineJoin = 'round';
    c.strokeStyle = 'hsla(' + Math.round(HUE_MID + Math.sin(hueT) * HUE_SWING) + ',95%,70%,.27)';
    for (var i = 0; i < THREADS; i++) {
      var x = X[i], y = Y[i];
      c.beginPath(); c.moveTo(x[0], y[0]);
      for (var n = 1; n < POINTS - 1; n++) {
        c.quadraticCurveTo(x[n], y[n], (x[n] + x[n + 1]) / 2, (y[n] + y[n + 1]) / 2);
        if (x[n] < x0) x0 = x[n]; if (x[n] > x1) x1 = x[n]; if (y[n] < y0) y0 = y[n]; if (y[n] > y1) y1 = y[n];
      }
      c.stroke();
      x0 = Math.min(x0, x[0], x[POINTS - 1]); x1 = Math.max(x1, x[0], x[POINTS - 1]); y0 = Math.min(y0, y[0], y[POINTS - 1]); y1 = Math.max(y1, y[0], y[POINTS - 1]);
    }
    box = [x0 - 4, y0 - 4, x1 + 4, y1 + 4];
    raf = requestAnimationFrame(frame);
  }
})();

/* sections that are off screen rest: their looping animations pause until they are near again */
(function () {
  if (!('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function (en) {
    en.forEach(function (e) { e.target.classList.toggle('asleep', !e.isIntersecting); });
  }, { rootMargin: '150px' });
  document.querySelectorAll('main > section, main section[id]').forEach(function (s) { io.observe(s); });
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

/* waits for shaders to finish building in the background, so the page never freezes for them */
function whenBuilt(gl, programs, then) {
  var ext = gl.getExtension('KHR_parallel_shader_compile'), t0 = performance.now();
  (function poll() {
    var ready = !ext || performance.now() - t0 > 3000 || programs.every(function (p) { return gl.getProgramParameter(p, ext.COMPLETION_STATUS_KHR); });
    if (ready) then(); else setTimeout(poll, 16);
  })();
}

/* footer wave: a dense field of dots on a slowly evolving simplex-noise terrain, drawn with WebGL.
   The cursor pushes the dots up and aside; they spring back and the disturbance ripples outwards
   (a small spring and wave simulation on a coarse grid, sampled by the shader).
   Runs only while on screen; still frame for reduced motion. */
(function () {
  var box = document.querySelector('.foot-wave'); if (!box) return;
  if (!('IntersectionObserver' in window)) { setup(); return; }
  var near = new IntersectionObserver(function (en) {
    if (en[en.length - 1].isIntersecting) { near.disconnect(); setup(); }
  }, { rootMargin: '1500px' });
  near.observe(box);
  function setup() {
  var cv = box.querySelector('canvas');
  var gl = cv.getContext('webgl', { antialias: false, alpha: true, premultipliedAlpha: false });
  if (!gl) { box.style.display = 'none'; return; }
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  // the hover field is read in the vertex shader; a few GPUs cannot do that, so they just skip the hover
  var canField = gl.getParameter(gl.MAX_VERTEX_TEXTURE_IMAGE_UNITS) > 0;
  var hover = canField && !still && matchMedia('(hover: hover)').matches;

  var VS = [
    '#define FIELD ' + (canField ? 1 : 0),
    'attribute vec2 a;',             // a.x: -1..1 across, a.y: 0..1 near->far (a regular grid, lightly jittered)
    'uniform float t, asp, dpr, nz;',
    'uniform vec2 fe;',              // one hover-field cell, in texture units
    'uniform sampler2D fld;',
    'varying float vH, vD, vC, vA, vS;',
    // 3D simplex noise: after Ashima Arts and Stefan Gustavson, webgl-noise (MIT licence)
    'vec3 m289(vec3 x){ return x - floor(x * (1.0 / 289.0)) * 289.0; }',
    'vec4 m289(vec4 x){ return x - floor(x * (1.0 / 289.0)) * 289.0; }',
    'vec4 perm(vec4 x){ return m289(((x * 34.0) + 10.0) * x); }',
    'vec4 tis(vec4 r){ return 1.79284291400159 - 0.85373472095314 * r; }',
    'float snoise(vec3 v){',
    '  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0); const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);',
    '  vec3 i = floor(v + dot(v, C.yyy)); vec3 x0 = v - i + dot(i, C.xxx);',
    '  vec3 g = step(x0.yzx, x0.xyz); vec3 l = 1.0 - g; vec3 i1 = min(g.xyz, l.zxy); vec3 i2 = max(g.xyz, l.zxy);',
    '  vec3 x1 = x0 - i1 + C.xxx; vec3 x2 = x0 - i2 + C.yyy; vec3 x3 = x0 - D.yyy;',
    '  i = m289(i);',
    '  vec4 p = perm(perm(perm(i.z + vec4(0.0, i1.z, i2.z, 1.0)) + i.y + vec4(0.0, i1.y, i2.y, 1.0)) + i.x + vec4(0.0, i1.x, i2.x, 1.0));',
    '  vec3 ns = 0.142857142857 * D.wyz - D.xzx;',
    '  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);',
    '  vec4 xa = floor(j * ns.z); vec4 ya = floor(j - 7.0 * xa);',
    '  vec4 x = xa * ns.x + ns.yyyy; vec4 y = ya * ns.x + ns.yyyy; vec4 h = 1.0 - abs(x) - abs(y);',
    '  vec4 b0 = vec4(x.xy, y.xy); vec4 b1 = vec4(x.zw, y.zw);',
    '  vec4 s0 = floor(b0) * 2.0 + 1.0; vec4 s1 = floor(b1) * 2.0 + 1.0; vec4 sh = -step(h, vec4(0.0));',
    '  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy; vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;',
    '  vec3 p0 = vec3(a0.xy, h.x); vec3 p1 = vec3(a0.zw, h.y); vec3 p2 = vec3(a1.xy, h.z); vec3 p3 = vec3(a1.zw, h.w);',
    '  vec4 nm = tis(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));',
    '  p0 *= nm.x; p1 *= nm.y; p2 *= nm.z; p3 *= nm.w;',
    '  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0); m = m * m;',
    '  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3))); }',
    // terrain height: broad hills that swell, merge and sink in place while the whole field drifts
    'float H(float x, float z){',
    '  vec2 q = vec2(x, z) * 0.05;',
    '  return snoise(vec3(q * 0.9 + vec2(t * 0.025, -t * 0.045), t * 0.06)) * 3.6',
    '       + snoise(vec3(q * 2.0 + vec2(-t * 0.05, t * 0.03), t * 0.09 + 7.0)) * 1.3',
    '       + snoise(vec3(q * 4.2, t * 0.12 + 13.0)) * 0.35; }',
    'float Z(float v){ return 3.2 + pow(v, 1.5) * 32.0; }',
    'float F(vec2 uv){',
    '#if FIELD',
    '  return texture2D(fld, uv).r * 2.0 - 1.0;',
    '#else',
    '  return 0.0;',
    '#endif',
    '}',
    'void main(){',
    '  float camY = 4.2, k = 1.6, top = 0.78, wid = asp / k * 1.12;',
    '  float z = Z(a.y);',
    '  float x = a.x * (z * wid + 0.6);',
    '  float h = H(x, z);',
    '  float sx = x / z * k / asp;',
    '  float sy = (h - camY) / z * k + top;',
    // dots bunch up on slopes facing away; thin them out there so no bright seams form
    '  float z2 = Z(min(a.y + 1.0 / nz, 1.0)), x2 = x * (z2 * wid + 0.6) / (z * wid + 0.6);',
    '  float gap = ((H(x2, z2) - camY) / z2 - (h - camY) / z) * k;',
    '  vA = clamp(gap / (camY * k * (1.0 / z - 1.0 / z2)), 0.0, 1.0);',
    '  vC = snoise(vec3(x * 0.03 + t * 0.02, z * 0.035, t * 0.05)) * 0.5 + 0.5;',
    '  vH = clamp(h / 4.5 * 0.5 + 0.5, 0.0, 1.0); vD = a.y;',
    // hover: lift by the field, and slide down its slope so dots part around the cursor
    '  vec2 uv = vec2(sx, sy) * 0.5 + 0.5;',
    '  float u = F(uv);',
    '  float gx = F(uv + vec2(fe.x, 0.0)) - F(uv - vec2(fe.x, 0.0));',
    '  float gy = F(uv + vec2(0.0, fe.y)) - F(uv - vec2(0.0, fe.y));',
    '  float near = 1.0 - a.y * 0.6;',
    '  sy += u * 0.16 * near - gy * 0.05;',
    '  sx -= gx * 0.14 / asp * near;',
    '  gl_Position = vec4(sx, sy, 0.0, 1.0);',
    '  vS = mix(3.2, 1.8, sqrt(a.y)) * max(dpr, 1.0);',
    '  gl_PointSize = vS;',
    '}'
  ].join('\n');
  var FS = [
    'precision mediump float;',
    'varying float vH, vD, vC, vA, vS;',
    'void main(){',
    // round dots with a soft edge
    '  float r = length(gl_PointCoord - 0.5) * 2.0;',
    '  float edge = 1.0 - smoothstep(1.0 - 1.0 / vS, 1.0 + 1.0 / vS, r);',
    '  if (edge <= 0.0) discard;',
    '  vec3 cyan = vec3(0.16, 0.82, 0.98), blue = vec3(0.32, 0.50, 1.0), violet = vec3(0.58, 0.40, 1.0);',
    '  float p = smoothstep(0.2, 0.8, vC * 0.7 + vD * 0.4 + vH * 0.25);',
    '  vec3 c = p < 0.5 ? mix(cyan, blue, p * 2.0) : mix(blue, violet, p * 2.0 - 1.0);',
    '  float fog = (1.0 - smoothstep(0.6, 1.0, vD)) * smoothstep(0.0, 0.03, vD);',
    '  float a = (0.8 + 0.2 * vH) * mix(0.45, 1.0, vA) * fog;',
    '  gl_FragColor = vec4(c, a * edge);',
    '}'
  ].join('\n');
  function sh(type, src) { var o = gl.createShader(type); gl.shaderSource(o, src); gl.compileShader(o); return o; }
  var pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(pr);
  whenBuilt(gl, [pr], function () {
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { box.style.display = 'none'; return; }
  gl.useProgram(pr);
  var U = {}; ['t', 'asp', 'dpr', 'nz', 'fe', 'fld'].forEach(function (n) { U[n] = gl.getUniformLocation(pr, n); });

  var count = 0, NZc = 150, buf = gl.createBuffer();
  function build(small) {
    var NX = small ? 150 : 260, NZ = small ? 100 : 150, d = new Float32Array(NX * NZ * 2), s = 9, k = 0;
    function rnd() { s = (s * 16807) % 2147483647; return s / 2147483647; }
    for (var j = 0; j < NZ; j++) for (var i = 0; i < NX; i++) {
      d[k++] = ((i + 0.5 + (rnd() - 0.5) * 0.6) / NX) * 2 - 1;
      d[k++] = (j + 0.5 + (rnd() - 0.5) * 0.6) / NZ;
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    count = NX * NZ; NZc = NZ;
  }
  gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  // hover field: height u and velocity v per cell, square cells across the canvas
  var GW = 120, GH = 32, fu, fv, fb, tex = gl.createTexture(), active = false;
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  function fieldAlloc() {
    GH = Math.max(12, Math.round(GW / Math.max(.5, W / H)));
    fu = new Float32Array(GW * GH); fv = new Float32Array(GW * GH); fb = new Uint8Array(GW * GH);
    for (var i = 0; i < fb.length; i++) fb[i] = 128;
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, GW, GH, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, fb);
    gl.uniform1i(U.fld, 0); gl.uniform2f(U.fe, 1 / GW, 1 / GH);
  }

  var lastSmall = null, W = 0, H = 0;
  function size() {
    var r = box.getBoundingClientRect(), small = r.width < 700;
    W = cv.width = Math.max(1, Math.round(r.width * dpr)); H = cv.height = Math.max(1, Math.round(r.height * dpr));
    gl.viewport(0, 0, W, H);
    if (small !== lastSmall) { build(small); lastSmall = small; }
    fieldAlloc();
  }

  // pointer: the canvas sits under the footer, so track the window and map into field cells
  var cx = -99, cy = -99, px = -99, py = -99, inside = false;
  function point(e) {
    var r = box.getBoundingClientRect();
    var fx = (e.clientX - r.left) / r.width, fy = 1 - (e.clientY - r.top) / r.height;
    inside = fx > -.03 && fx < 1.03 && fy > -.03 && fy < 1.03;
    if (inside) { cx = fx * GW; cy = fy * GH; }
  }
  if (hover) {
    window.addEventListener('pointermove', point, { passive: true });
    document.addEventListener('pointerleave', function () { inside = false; });
  }

  var STEP = 1 / 60, C2 = 400, K = 38, DAMP = 3.2, R = 3.6, acc = 0;
  function simulate(dt) {
    acc = Math.min(acc + dt, STEP * 4);
    while (acc >= STEP) {
      acc -= STEP;
      // cursor force: a steady lift where it rests, much stronger while it moves
      var sp = px < -90 ? 0 : Math.hypot(cx - px, cy - py) / STEP;
      px = cx; py = cy;
      var push = inside ? 30 + Math.min(sp, 90) * 0.9 : 0;
      var x0 = Math.max(1, Math.floor(cx - R * 2.5)), x1 = Math.min(GW - 2, Math.ceil(cx + R * 2.5));
      var y0 = Math.max(1, Math.floor(cy - R * 2.5)), y1 = Math.min(GH - 2, Math.ceil(cy + R * 2.5));
      if (push) for (var y = y0; y <= y1; y++) for (var x = x0; x <= x1; x++) {
        var dx = x - cx, dy = y - cy;
        fv[y * GW + x] += push * Math.exp(-(dx * dx + dy * dy) / (R * R)) * STEP;
      }
      var energy = 0;
      for (var j = 0; j < GH; j++) for (var i = 0; i < GW; i++) {
        var n = j * GW + i, u = fu[n];
        var lap = fu[i > 0 ? n - 1 : n] + fu[i < GW - 1 ? n + 1 : n] + fu[j > 0 ? n - GW : n] + fu[j < GH - 1 ? n + GW : n] - 4 * u;
        fv[n] += (C2 * lap - K * u - DAMP * fv[n]) * STEP;
        energy += Math.abs(fv[n]) + Math.abs(u);
      }
      for (var q = 0; q < fu.length; q++) { var w = fu[q] + fv[q] * STEP; fu[q] = w > 1 ? 1 : w < -1 ? -1 : w; }
      active = push > 0 || energy > 0.02;
    }
    for (var b = 0; b < fu.length; b++) fb[b] = (fu[b] * .5 + .5) * 255;
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, GW, GH, gl.LUMINANCE, gl.UNSIGNED_BYTE, fb);
  }

  var t0 = performance.now(), last = t0, running = false, raf = 0;
  function draw(now) {
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    if (hover && (inside || active)) simulate(dt); else px = -99;
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(U.t, (now - t0) / 1000 + 4); gl.uniform1f(U.asp, W / H); gl.uniform1f(U.dpr, dpr);
    gl.uniform1f(U.nz, NZc);
    gl.drawArrays(gl.POINTS, 0, count);
  }
  function loop(now) { draw(now); if (running) raf = requestAnimationFrame(loop); }
  size(); draw(t0);
  if ('ResizeObserver' in window) new ResizeObserver(function () { size(); draw(performance.now()); }).observe(box);
  if (still || !('IntersectionObserver' in window)) return;
  new IntersectionObserver(function (en) {
    var on = en[0].isIntersecting;
    if (on && !running) { running = true; last = performance.now(); raf = requestAnimationFrame(loop); }
    else if (!on && running) { running = false; cancelAnimationFrame(raf); }
  }).observe(box);
  });
  }
})();

/* hero name: drawn on the graphics card as thousands of soft dots, like a faint signal coming in.
   The dots stream in from the edges of the screen, out of focus, and settle into the letters; the cursor bends them aside.
   A second pass adds glow, a slight red/blue fringe, grain, scan lines and the odd glitch.
   The real text stays in the page for screen readers and search. Without WebGL it simply shows as before. */
(function () {
  var h1 = document.querySelector('.hero h1'), span = h1 && h1.querySelector('.grad');
  if (!h1 || !span) return;
  var cv = document.createElement('canvas');
  var gl = cv.getContext('webgl', { antialias: false, alpha: true, premultipliedAlpha: true });
  if (!gl) return;
  cv.className = 'name-dots'; cv.setAttribute('aria-hidden', 'true');
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  h1.classList.add('dots-wait');                  // keep the plain text hidden until the dots take over
  function plain() { h1.classList.remove('dots-wait', 'dots-on'); settled(); }
  function settled() { if (!window.nameSettled) { window.nameSettled = true; window.dispatchEvent(new Event('name-settled')); } }
  var GATHER = 2.8;                               // seconds for the dots to settle

  // all positions below are in CSS pixels from the canvas top left
  var DOT_VS = [
    'attribute vec2 a; attribute vec4 s;',        // home position; four random numbers per dot
    'uniform vec2 res, m, org; uniform float t, away, dpr, rad, fine, show, wide;',
    'varying float vA, vB, vT;',
    'void main(){',
    '  vec2 h = a + org, p = h;',                    // org: where the word's own box sits inside the canvas
    // each dot starts settling at its own moment
    '  float order = s.w;',
    '  float raw = away * 2.5 - (1.0 - order) * 1.5, g = clamp(raw, 0.0, 1.0);',
    '  g = g * g * (3.0 - 2.0 * g);',
    '  vec2 q = a * 0.011 + s.x * 1.3;',
    '  vec2 swirl = vec2(sin(q.y * 2.1 + t * 0.5) + sin(q.y * 4.7 - q.x * 1.9 + t * 0.3),',
    '                    cos(q.x * 1.7 - t * 0.4) + sin(q.x * 3.9 + q.y * 2.3 + t * 0.6));',
    // each dot starts just past a random point on the screen's edge, some much further out, and flies straight in,
    // so they arrive as a stream from every side and never bunch into one shape
    '  float side = s.x * 2.0 * (res.x + res.y); vec2 e0;',
    '  if (side < res.x) e0 = vec2(side, 0.0);',
    '  else if (side < 2.0 * res.x) e0 = vec2(side - res.x, res.y);',
    '  else if (side < 2.0 * res.x + res.y) e0 = vec2(0.0, side - 2.0 * res.x);',
    '  else e0 = vec2(res.x, side - 2.0 * res.x - res.y);',
    '  p = mix(h, h + (e0 - h) * (1.05 + 0.9 * s.y), g) + swirl * 12.0 * g * (1.0 - g) * 4.0;',
    '  float blur = g * (2.5 + 11.0 * s.y * s.y);',   // far from home means out of focus
    // barely there movement once settled
    '  p += vec2(sin(t * (0.5 + s.y) + s.x * 40.0), cos(t * (0.4 + s.x) + s.y * 40.0)) * 0.45;',
    '  vec2 dv = p - m; float d = length(dv), f = 1.0 - smoothstep(0.0, rad, d);',
    '  p += dv / max(d, 0.001) * f * rad * 0.12;',
    '  float base = (1.35 + s.z * 2.1) * fine, size = base + blur;',
    '  vB = clamp(blur / 5.0, 0.0, 1.0); vT = s.y;',
    '  vA = clamp(pow(base / size, 2.0) * 1.7, 0.0, 1.0) * (0.74 + 0.26 * sin(t * (0.8 + s.w * 2.4) + s.x * 40.0));',
    '  vA *= show;',
    '  vec2 e = min(p, res - p); vA *= max(wide, smoothstep(0.0, 26.0, min(e.x, e.y)));',   // never cut off at the canvas edge
    '  gl_Position = vec4(p.x / res.x * 2.0 - 1.0, 1.0 - p.y / res.y * 2.0, 0.0, 1.0);',
    '  gl_PointSize = size * dpr;',
    '}'
  ].join('\n');
  var DOT_FS = [
    'precision mediump float; varying float vA, vB, vT;',
    'void main(){',
    '  float r = length(gl_PointCoord - 0.5) * 2.0;',
    '  float dot_ = 1.0 - smoothstep(0.25, 1.0, r), disc = (1.0 - smoothstep(0.84, 1.0, r)) * (0.7 + 0.3 * r);',
    '  float k = mix(dot_, disc, vB) * vA;',
    '  vec3 c = mix(vec3(0.95, 0.97, 1.0), vec3(0.50, 0.66, 1.0), smoothstep(0.5, 1.0, vT));',
    '  gl_FragColor = vec4(c * k, k);',
    '}'
  ].join('\n');
  var QUAD_VS = 'attribute vec2 a; varying vec2 uv; void main(){ uv = a * 0.5 + 0.5; gl_Position = vec4(a, 0.0, 1.0); }';
  var BLUR_FS = [
    'precision mediump float; varying vec2 uv; uniform sampler2D tex; uniform vec2 dir;',
    'void main(){ vec3 c = texture2D(tex, uv).rgb * 0.24;',
    '  c += (texture2D(tex, uv + dir).rgb + texture2D(tex, uv - dir).rgb) * 0.20;',
    '  c += (texture2D(tex, uv + dir * 2.2).rgb + texture2D(tex, uv - dir * 2.2).rgb) * 0.12;',
    '  c += (texture2D(tex, uv + dir * 3.6).rgb + texture2D(tex, uv - dir * 3.6).rgb) * 0.06;',
    '  gl_FragColor = vec4(c, 1.0); }'
  ].join('\n');
  var POST_FS = [
    'precision highp float; varying vec2 uv; uniform sampler2D tex, glow;',
    'uniform vec2 px; uniform float t, gli;',  // px: one CSS pixel in texture units
    'float rnd(vec2 p){ vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }',
    'void main(){',
    '  float fr = mod(floor(t * 24.0), 997.0); vec2 u = uv;',
    // glitch: whole bands of the picture jump sideways for a frame or two
    '  float band = floor(uv.y * 26.0), hit = step(1.0 - gli * 0.5, rnd(vec2(band, fr)));',
    '  u.x += (rnd(vec2(band, fr + 1.0)) - 0.5) * 46.0 * px.x * hit * gli;',
    '  vec2 ca = vec2((0.55 + 3.2 * gli) * px.x, 0.0);',
    '  vec3 c = vec3(texture2D(tex, u - ca).r, texture2D(tex, u).g, texture2D(tex, u + ca).b);',
    '  c += texture2D(glow, u).rgb * vec3(0.62, 0.74, 1.0) * 0.75;',
    '  vec2 cell = floor(uv / px);',
    '  c *= 0.92 + 0.36 * (rnd(cell + fr) - 0.35);',                              // grain
    '  c *= 1.0 - 0.13 * (0.5 + 0.5 * sin(uv.y / px.y * 2.0944));',            // scan lines, 3px apart
    '  c = clamp(c * 1.35, 0.0, 1.0);',
    '  gl_FragColor = vec4(c, clamp(max(c.r, max(c.g, c.b)), 0.0, 1.0));',
    '}'
  ].join('\n');

  function prog(vs, fs) {
    var p = gl.createProgram();
    [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].forEach(function (d) {
      var o = gl.createShader(d[0]); gl.shaderSource(o, d[1]); gl.compileShader(o);
      gl.attachShader(p, o);
    });
    gl.linkProgram(p);
    return p;
  }
  function info(p) {
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    var u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
    for (var i = 0; i < n; i++) { var nm = gl.getActiveUniform(p, i).name; u[nm] = gl.getUniformLocation(p, nm); }
    return { p: p, u: u, a: gl.getAttribLocation(p, 'a'), s: gl.getAttribLocation(p, 's') };
  }
  var dots, blur, post, made = [prog(DOT_VS, DOT_FS), prog(QUAD_VS, BLUR_FS), prog(QUAD_VS, POST_FS)];

  var dotBuf = gl.createBuffer(), quad = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, quad);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  function target() { return { tex: gl.createTexture(), fb: gl.createFramebuffer(), w: 0, h: 0 }; }
  function fit(o, w, h) {
    o.w = w; o.h = h;
    gl.bindTexture(gl.TEXTURE_2D, o.tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.bindFramebuffer(gl.FRAMEBUFFER, o.fb);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, o.tex, 0);
  }
  var scene = target(), ga = target(), gb = target();
  var cw = 0, ch = 0, N = 0, rad = 100, fine = 1;

  // the canvas covers the whole first screen while the dots fly in, then shrinks to just the word
  var box, ox = 0, oy = 0, wide = false, cdpr = dpr;
  function place(big) {
    wide = big;
    var vw = document.documentElement.clientWidth, vh = Math.max(window.innerHeight, box.py + box.h);
    ox = big ? box.px : 0; oy = big ? box.py : 0; cw = big ? vw : box.w; ch = big ? vh : box.h;
    cdpr = big ? Math.min(dpr, Math.sqrt(2400000 / (cw * ch))) : dpr;      // keep the big canvas affordable on large screens
    cv.style.left = (box.x - ox) + 'px'; cv.style.top = (box.y - oy) + 'px';
    cv.style.width = cw + 'px'; cv.style.height = ch + 'px';
    cv.width = Math.round(cw * cdpr); cv.height = Math.round(ch * cdpr);
    fit(scene, cv.width, cv.height);
    fit(ga, Math.max(1, cv.width >> 2), Math.max(1, cv.height >> 2)); fit(gb, ga.w, ga.h);
  }

  function build() {
    // layout positions, not on-screen ones: the heading is still tilted by its reveal at this point
    var sw = span.offsetWidth, sh = span.offsetHeight, sx = span.offsetLeft, sy = span.offsetTop, vw = document.documentElement.clientWidth;
    if (!sw) return false;
    for (var left = sx, top = sy, n = h1; n; n = n.offsetParent) { left += n.offsetLeft; top += n.offsetTop; }
    var cs = getComputedStyle(span), fs = parseFloat(cs.fontSize);
    // room for dust around the word, but never past the edge of the screen
    var pl = Math.max(0, Math.min(230, left)), pr = Math.max(0, Math.min(290, vw - left - sw)), py = Math.min(90, fs * .6);
    cw = Math.floor(sw + pl + pr); ch = Math.ceil(sh + py * 2);
    box = { x: sx - pl, y: sy - py, w: cw, h: ch, px: left - pl, py: top - py };
    place(!still && !window.nameSettled);

    // draw the word off screen exactly where the real text sits, then drop dots inside the letters
    var K = 2, off = document.createElement('canvas'); off.width = box.w * K; off.height = box.h * K;
    var o = off.getContext('2d', { willReadFrequently: true });
    o.scale(K, K); o.font = cs.fontWeight + ' ' + fs + 'px ' + cs.fontFamily; o.fillStyle = '#fff';
    var txt = span.textContent.trim(), ls = parseFloat(cs.letterSpacing) || 0, mt = o.measureText(txt);
    var base = py + (mt.fontBoundingBoxAscent || fs * .95), x = pl;
    if ('letterSpacing' in o) { o.letterSpacing = ls + 'px'; o.fillText(txt, x, base); }
    else for (var c = 0; c < txt.length; c++) { o.fillText(txt[c], x, base); x += o.measureText(txt[c]).width + ls; }
    var data = o.getImageData(0, 0, off.width, off.height).data, v = [], step = fs < 90 ? 1.25 : 1.6;
    for (var gy = 0; gy < box.h; gy += step) for (var gx = 0; gx < box.w; gx += step) {
      var jx = gx + Math.random() * step, jy = gy + Math.random() * step;
      var ix = jx * K | 0, iy = jy * K | 0;
      if (ix < off.width && iy < off.height && data[(iy * off.width + ix) * 4 + 3] > 128)
        v.push(jx, jy, Math.random(), Math.random(), Math.pow(Math.random(), 3), Math.random());   // mostly small dots, a few big
    }
    N = v.length / 6; fine = Math.max(.7, Math.min(1, fs / 120));      // finer dots for smaller letters
    rad = Math.max(60, Math.min(140, fs * .92));
    gl.bindBuffer(gl.ARRAY_BUFFER, dotBuf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW);
    return N > 0;
  }

  function pass(p, to, w, h) {
    gl.bindFramebuffer(gl.FRAMEBUFFER, to ? to.fb : null); gl.viewport(0, 0, w, h);
    gl.useProgram(p.p); gl.bindBuffer(gl.ARRAY_BUFFER, quad);
    gl.enableVertexAttribArray(p.a); gl.vertexAttribPointer(p.a, 2, gl.FLOAT, false, 0, 0);
  }
  function bind(unit, tex) { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, tex); }

  var FAR = -9999, mx = FAR, my = FAR, tx = FAR, ty = FAR, clock = 0, age = 0, last = 0, gli = 0, nextGli = 7, go = false, calm = 0, held = 0;
  function draw(now) {
    var dt = Math.min(.1, Math.max(0, (now - last) / 1000)); last = now; clock += dt;
    // wait for the page's own reveal and for a few smooth frames in a row, so the entrance never starts mid-stutter
    if (!go && h1.classList.contains('in')) {
      held += dt; calm = dt > 0 && dt < .04 ? calm + 1 : 0;
      if (calm >= 3 || held > .5) { go = true; }
    }
    if (go) age += Math.min(dt, .05);              // a slow frame pauses the motion briefly instead of making it jump
    var k = Math.min(1, age / GATHER), away = still ? 0 : Math.pow(1 - k, 2.2);
    if (tx === FAR) { mx = my = FAR; } else if (mx === FAR) { mx = tx; my = ty; }
    else { var e = 1 - Math.exp(-10 * dt); mx += (tx - mx) * e; my += (ty - my) * e; }
    gli *= Math.exp(-6 * dt);
    if (!still && age > nextGli) { gli = .55 + Math.random() * .35; nextGli = age + 6 + Math.random() * 7; }

    if (k >= 1) { settled(); if (wide) { place(false); mx = my = tx = ty = FAR; } }
    gl.bindFramebuffer(gl.FRAMEBUFFER, scene.fb); gl.viewport(0, 0, scene.w, scene.h);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(dots.p); gl.bindBuffer(gl.ARRAY_BUFFER, dotBuf);
    gl.enableVertexAttribArray(dots.a); gl.vertexAttribPointer(dots.a, 2, gl.FLOAT, false, 24, 0);
    gl.enableVertexAttribArray(dots.s); gl.vertexAttribPointer(dots.s, 4, gl.FLOAT, false, 24, 8);
    gl.uniform2f(dots.u.res, cw, ch); gl.uniform2f(dots.u.m, mx, my); gl.uniform1f(dots.u.t, clock);
    var sh = Math.min(1, age / .3); gl.uniform1f(dots.u.show, still ? 1 : sh * sh * (3 - 2 * sh));
    gl.uniform1f(dots.u.away, away); gl.uniform1f(dots.u.dpr, cdpr);
    gl.uniform2f(dots.u.org, ox, oy); gl.uniform1f(dots.u.wide, wide ? 1 : 0); gl.uniform1f(dots.u.rad, rad); gl.uniform1f(dots.u.fine, fine);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
    gl.drawArrays(gl.POINTS, 0, N);
    gl.disable(gl.BLEND); gl.disableVertexAttribArray(dots.s);

    pass(blur, ga, ga.w, ga.h); bind(0, scene.tex); gl.uniform1i(blur.u.tex, 0);
    gl.uniform2f(blur.u.dir, 1.5 / ga.w, 0); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    pass(blur, gb, gb.w, gb.h); bind(0, ga.tex);
    gl.uniform2f(blur.u.dir, 0, 1.5 / ga.h); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    pass(post, null, cv.width, cv.height); bind(0, scene.tex); bind(1, gb.tex);
    gl.uniform1i(post.u.tex, 0); gl.uniform1i(post.u.glow, 1);
    gl.uniform2f(post.u.px, 1 / cw, 1 / ch); gl.uniform1f(post.u.t, clock); gl.uniform1f(post.u.gli, gli);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  var running = false, raf = 0, dead = false;
  function loop(now) { if (!running) return; draw(now); raf = requestAnimationFrame(loop); }
  function run(on) {
    if (dead || on === running) return; running = on;
    if (on) { last = performance.now(); raf = requestAnimationFrame(loop); } else cancelAnimationFrame(raf);
  }
  function start() {
    try { dots = info(made[0]); blur = info(made[1]); post = info(made[2]); } catch (e) { plain(); return; }
    if (!build()) { plain(); return; }
    h1.appendChild(cv); h1.classList.add('dots-on'); h1.classList.remove('dots-wait'); draw(performance.now());
    // if the graphics card drops the canvas, fall back to the normal text
    cv.addEventListener('webglcontextlost', function () { run(false); dead = true; plain(); cv.remove(); });
    var rt = 0, seenW = window.innerWidth;
    window.addEventListener('resize', function () {
      if (dead || window.innerWidth === seenW) return; seenW = window.innerWidth;   // ignore phone address bar changes
      clearTimeout(rt); rt = setTimeout(function () { if (!dead && build()) draw(performance.now()); }, 150);
    });
    if (still) { settled(); return; }
    if (matchMedia('(hover: hover)').matches) {
      window.addEventListener('pointermove', function (e) {
        var r = cv.getBoundingClientRect(); tx = e.clientX - r.left; ty = e.clientY - r.top;
        if (tx < -rad || ty < -rad || tx > cw + rad || ty > ch + rad) tx = ty = FAR;
      }, { passive: true });
      document.documentElement.addEventListener('pointerleave', function () { tx = ty = FAR; });
    }
    if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { run(en[en.length - 1].isIntersecting); }).observe(cv);
    else run(true);
  }
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(function () { whenBuilt(gl, made, function () { requestAnimationFrame(start); }); });
})();

/* about: a bust drawn in small hex characters and fine dust. It holds still while
   the characters change, and dissolves at the base.
   assets/img/bust-map.webp holds two grey maps side by side: depth and tone. The tone shows
   through the characters, so features stay readable even though each character is several pixels wide.
   The light comes from both sides, so the figure is drawn by its edges and shadows.
   Decorative; without WebGL the section is just text. */
(function () {
  var grid = document.querySelector('.about-grid'); if (!grid || !('IntersectionObserver' in window)) return;
  if (!window.WebGLRenderingContext) return;
  var cv = document.createElement('canvas'), gl;       // the drawing surface is only created when the section is near
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches, dpr = Math.min(window.devicePixelRatio || 1, 2);
  var fig = document.createElement('div'); fig.className = 'bust'; fig.setAttribute('aria-hidden', 'true');
  fig.appendChild(cv); grid.insertBefore(fig, grid.firstChild); grid.classList.add('has-bust');

  // shared camera: turn about the upright axis, tilt, then a long lens so a face seen head on keeps its true proportions
  var CAM = [
    'uniform vec2 rot;',
    'vec3 turn(vec3 q){ float c = cos(rot.x), s = sin(rot.x), d = cos(rot.y), e = sin(rot.y);',
    '  q = vec3(q.x * c + q.z * s, q.y, q.z * c - q.x * s); return vec3(q.x, q.y * d - q.z * e, q.z * d + q.y * e); }',
    'vec4 cam(vec3 q){ float k = 40.0 / (40.0 - q.z); return vec4(q.x * k * 1.74, (q.y * k - 0.535) * 1.74, -q.z * 0.5, 1.0); }'
  ].join('\n');
  // one shader for both layers: GLYPH 1 draws the characters, GLYPH 0 the dust
  function vert(glyph) { return '#define GLYPH ' + glyph + '\n' + CAM + '\n' + [
    'attribute vec3 p, n; attribute vec3 r;',      // place, facing, (tone, two random numbers)
    'uniform float t, away, dpr, cell; varying vec4 v; varying vec2 ch, uv; uniform vec2 msize;',
    'void main(){',
    '  vec3 nn = turn(n);',
    '  float right = pow(max(dot(nn, normalize(vec3(0.82, 0.34, 0.40))), 0.0), 1.5), left = pow(max(dot(nn, normalize(vec3(-0.95, 0.18, 0.12))), 0.0), 1.4);',
    '  float edge = pow(1.0 - clamp(nn.z, 0.0, 1.0), 2.0);',
    '  float lit = (0.14 + 0.90 * right + 0.62 * left + 0.26 * edge) * r.x * 1.75;',
    '  float low = smoothstep(0.0, 0.32, p.y + (r.z - 0.5) * 0.07);',          // the base thins out into loose dust
    '  lit *= 0.12 + 0.88 * low;',
    // the dust drifts in from a loose cloud and settles from the shoulders up
    '  float g = clamp(away * 1.8 - (1.0 - clamp(p.y, 0.0, 1.0)) * 0.8, 0.0, 1.0); g = g * g * (3.0 - 2.0 * g);',
    '  float a = r.y * 60.0 + g * 2.5, u = r.z * 2.0 - 1.0, d = 0.30 + 0.22 * fract(r.y * 37.0);',
    '  vec3 q = mix(p, vec3(cos(a) * sqrt(1.0 - u * u) * d, 0.52 + u * d, sin(a) * sqrt(1.0 - u * u) * d), g);',
    '  q += 0.004 * vec3(sin(t * 0.7 + r.y * 40.0), cos(t * 0.6 + r.z * 50.0), 0.0) * 6.0 * (1.0 - low);',
    '#if GLYPH',
    '  q = mix(p, q, step(0.001, g));',
    '#endif',
    '  gl_Position = cam(turn(q));',
    '#if GLYPH',
    '  float show = step(0.03, lit) * step(0.02, nn.z);',
    '  gl_PointSize = cell * (1.0 - 0.5 * g);',
    // every character changes now and then, each at its own moment
    '  float id = floor(fract(sin(dot(vec2(r.y, floor(t * 0.35 + r.z * 9.0)), vec2(127.1, 311.7))) * 43758.5) * 16.0);',
    '  ch = vec2(mod(id, 4.0), floor(id / 4.0));',
    '  uv = vec2(p.x * msize.x + 332.0, 695.0 - p.y * msize.x) / msize;',
    '  float soft = 0.46 + 0.58 * max(dot(nn, normalize(vec3(-0.42, 0.28, 0.86))), 0.0) + 0.30 * right + 0.12 * left;',
    '  soft *= low; show = step(0.02, nn.z);',
    '#else',
    '  float show = step(r.y, lit * (0.02 + 0.16 * edge * edge)) * step(-0.10, nn.z);',
    '  gl_PointSize = show * max(1.0, dpr * (0.56 + 0.26 * r.z)); ch = vec2(0.0); uv = vec2(0.0);',
    '#endif',
    '  if (show < 0.5) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);',
    '  float br = smoothstep(0.05, 0.60, lit);',
    '#if GLYPH',
    '  v = vec4(0.0, 0.0, 0.0, soft * (1.0 - g * 0.6));',
    '#else',
    '  v = vec4(mix(vec3(0.38, 0.54, 0.96), vec3(0.80, 0.88, 1.0), br), 0.40 + 0.35 * br);',
    '#endif',
    '}'
  ].join('\n'); }
  var FS = 'precision mediump float; varying vec4 v; void main(){ gl_FragColor = v; }';
  var FSG = [
    'precision mediump float; varying vec4 v; varying vec2 ch, uv; uniform sampler2D font, map; uniform vec2 span;',
    'void main(){',
    '  float a = texture2D(font, (ch + gl_PointCoord) / 4.0).a;',
    '  float m = texture2D(map, uv + (gl_PointCoord - 0.5) * span).r;',             // tone of this exact spot, not of the whole character
    '  float b = mix(pow(m, 0.70), m * 1.04, smoothstep(0.12, 0.42, m)) * v.a;',    // lift hair and shirt, leave the face alone
    '  vec3 c = mix(vec3(0.25, 0.44, 1.0), vec3(0.78, 0.88, 1.0), smoothstep(0.18, 0.95, b));',
    '  float o = clamp(b * 1.12, 0.0, 1.0) * mix(0.17, 1.0, a);',                   // a faint fill between strokes keeps the shapes whole
    '  if (o < 0.015) discard; gl_FragColor = vec4(c, o);',
    '}'
  ].join('\n');
  // the solid shape itself is never seen, it only hides the dust behind it
  var SOLID = CAM + '\nattribute vec3 p; void main(){ vec4 q = cam(turn(p)); q.z += 0.020; gl_Position = q; }';

  function prog(vs, fs) {
    var pr = gl.createProgram();
    [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].forEach(function (d) {
      var s = gl.createShader(d[0]); gl.shaderSource(s, d[1]); gl.compileShader(s);
      gl.attachShader(pr, s);
    });
    gl.linkProgram(pr); return pr;
  }
  function drop() { fig.remove(); grid.classList.remove('has-bust'); }

  // the setup below is heavy, so it runs in short slices between frames (each yield is a place to pause)
  function begin(src) {
    var job = steps(src);
    (function next() {
      var t = performance.now(), res;
      do { res = job.next(); } while (!res.done && performance.now() - t < 5);
      if (!res.done) setTimeout(next, 12);
    })();
  }
  function* steps(src) {
    gl = cv.getContext('webgl', { antialias: false, alpha: true, premultipliedAlpha: true });
    if (!gl) { drop(); return; }
    yield;
    var w = src.naturalWidth / 2, h = src.naturalHeight, off = document.createElement('canvas'); off.width = w * 2; off.height = h;
    var o = off.getContext('2d', { willReadFrequently: true }), px, dust, solid, text;
    o.drawImage(src, 0, 0);
    yield;
    try { px = o.getImageData(0, 0, w * 2, h).data; dust = prog(vert(0), FS); text = prog(vert(1), FSG); solid = prog(SOLID, 'precision mediump float; void main(){ gl_FragColor = vec4(1.0); }'); } catch (e) { drop(); return; }
    yield;

    // unpack the two maps
    var Z = new Float32Array(w * h), T = new Float32Array(w * h), Q = new Float32Array(w * h), i, j, k, n;
    for (j = 0; j < h; j++) for (i = 0; i < w; i++) {
      var dv = px[(j * w * 2 + i) * 4], tv = px[(j * w * 2 + i + w) * 4];
      Z[j * w + i] = dv > 24 ? Math.max(0, dv - 40) / 215 * .33 : -1; T[j * w + i] = dv > 24 ? Math.max(0, tv - 12) / 243 : 0;
      if (i === 0 && j % 60 === 0) yield;
    }
    var IN = new Uint8Array(w * h); for (n = 0; n < IN.length; n++) { IN[n] = Z[n] >= 0 ? 1 : 0; if (Z[n] < 0) Z[n] = 0; }
    // running-average blur, used lightly for the surface and strongly for the light
    function blur(A, r) {
      var a, x, y, s, o = w * h, win = r * 2 + 1;
      for (y = 0; y < h; y++) { s = 0; for (x = -r; x <= r; x++) s += A[y * w + Math.max(0, Math.min(w - 1, x))];
        for (x = 0; x < w; x++) { Q[y * w + x] = s / win; s += A[y * w + Math.min(w - 1, x + r + 1)] - A[y * w + Math.max(0, x - r)]; } }
      for (x = 0; x < w; x++) { s = 0; for (y = -r; y <= r; y++) s += Q[Math.max(0, Math.min(h - 1, y)) * w + x];
        for (y = 0; y < h; y++) { A[y * w + x] = s / win; s += Q[Math.min(h - 1, y + r + 1) * w + x] - Q[Math.max(0, y - r) * w + x]; } }
    }
    blur(Z, 2); yield; blur(Z, 2); yield;
    var S = Z.slice(); blur(S, 4); yield; blur(S, 4); yield;
    var CX = 332, BASE = 695, MID = .13;
    function soft(i, j) { return S[Math.max(0, Math.min(h - 1, j)) * w + Math.max(0, Math.min(w - 1, i))]; }
    function at(i, j) { return Z[Math.max(0, Math.min(h - 1, j)) * w + Math.max(0, Math.min(w - 1, i))]; }

    var want = window.innerWidth < 700 ? 50000 : 110000, d = new Float32Array(want * 9), dn = 0, tries = 0, got = 0;
    function jt() { return (Math.random() + Math.random() - 1) * fz; }   // a little fuzz
    var fz;
    while (got < want && tries++ < want * 30) {
      if (tries % 1500 === 0) yield;
      var fx = Math.random() * w, fy = Math.random() * h; i = fx | 0; j = fy | 0; n = j * w + i;
      if (!IN[n]) continue;
      var back = Math.random() < .10, tone = back ? .3 : T[n];
      var e = 3, gx = (soft(i + e, j) - soft(i - e, j)) * w / (2 * e), gy = (soft(i, j + e) - soft(i, j - e)) * w / (2 * e), len = Math.sqrt(gx * gx + gy * gy + 1);
      if (Math.random() > .9 * Math.min(2, len) / 2) continue;   // steep places hold more surface, so they get more dust
      var z = at(i, j);
      fz = Math.random() < .14 ? .022 : .006;
      d[dn++] = (fx - CX) / w + jt(); d[dn++] = (BASE - fy) / w + jt(); d[dn++] = (back ? -z * .8 : z) - MID + jt();
      d[dn++] = -gx / len; d[dn++] = gy / len; d[dn++] = (back ? -1 : 1) / len;
      d[dn++] = Math.min(.99, tone); d[dn++] = Math.random(); d[dn++] = Math.random();
      got++;
    }
    // characters sit on an even grid over the same surface
    yield;
    var GS = 8, c = [];
    for (j = GS >> 1; j < h; j += GS) for (i = GS >> 1; i < w; i += GS) {
      if (!IN[j * w + i]) continue;
      var hx = (soft(i + 3, j) - soft(i - 3, j)) * w / 6, hy = (soft(i, j + 3) - soft(i, j - 3)) * w / 6, hl = Math.sqrt(hx * hx + hy * hy + 1);
      c.push((i - CX) / w, (BASE - j) / w, at(i, j) - MID, -hx / hl, hy / hl, 1 / hl, T[j * w + i], Math.random(), Math.random());
    }
    yield;
    var CN = c.length / 9, cbuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, cbuf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(c), gl.STATIC_DRAW);
    var fc = document.createElement('canvas'); fc.width = fc.height = 256;
    var fx2 = fc.getContext('2d'); fx2.font = '700 58px ' + (getComputedStyle(document.documentElement).getPropertyValue('--mono') || 'monospace'); fx2.textAlign = 'center'; fx2.textBaseline = 'middle'; fx2.fillStyle = '#fff';
    for (k = 0; k < 16; k++) fx2.fillText('0123456789ABCDEF'[k], (k % 4) * 64 + 32, (k >> 2) * 64 + 35);
    var ftex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, ftex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, fc); gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    yield;
    // the tone map, read once per pixel by the character shader
    var tb = new Uint8Array(w * h); for (n = 0; n < tb.length; n++) tb[n] = Math.min(255, T[n] * 255);
    var ttex = gl.createTexture(); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, ttex); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, w, h, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, tb);
    [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]].forEach(function (q) { gl.texParameteri(gl.TEXTURE_2D, q[0], q[1]); });
    gl.activeTexture(gl.TEXTURE0);
    yield;
    var N = got, dbuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, dbuf); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW);
    yield;

    var ST = 8, cw = Math.floor((w - 1) / ST) + 1, chh = Math.floor((h - 1) / ST) + 1, mv = [], mi = [];
    for (j = 0; j < chh; j++) for (i = 0; i < cw; i++) mv.push((i * ST - CX) / w, (BASE - j * ST) / w, at(i * ST, j * ST) - MID);
    function inside(i, j) { return IN[j * ST * w + i * ST]; }
    for (j = 0; j < chh - 1; j++) for (i = 0; i < cw - 1; i++) if (inside(i, j) && inside(i + 1, j) && inside(i, j + 1) && inside(i + 1, j + 1)) { n = j * cw + i; mi.push(n, n + 1, n + cw, n + 1, n + cw + 1, n + cw); }
    var mb = gl.createBuffer(), ib = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, mb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(mv), gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(mi), gl.STATIC_DRAW);

    // give the shaders time to finish in the background before first use
    var built = false; whenBuilt(gl, [dust, text, solid], function () { built = true; });
    while (!built) yield;
    if (![dust, text, solid].every(function (q) { return gl.getProgramParameter(q, gl.LINK_STATUS); })) { drop(); return; }

    function layer(pr, buf, count) {
      var u = {}; ['rot', 't', 'away', 'dpr', 'cell', 'font', 'map', 'span', 'msize'].forEach(function (k) { u[k] = gl.getUniformLocation(pr, k); });
      return { pr: pr, buf: buf, n: count, u: u, a: ['p', 'n', 'r'].map(function (k) { return gl.getAttribLocation(pr, k); }) };
    }
    var layers = [layer(dust, dbuf, N), layer(text, cbuf, CN)];
    var SR = gl.getUniformLocation(solid, 'rot'), sp = gl.getAttribLocation(solid, 'p');
    gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.enable(gl.BLEND);
    gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.clearColor(0, 0, 0, 0);

    var age = 0, last = 0, running = false, raf = 0, dead = false;
    function size() { var s = Math.max(1, Math.round(fig.clientWidth * dpr)); if (cv.width !== s) { cv.width = cv.height = s; } gl.viewport(0, 0, s, s); }
    function draw(now) {
      age += Math.min(.1, Math.max(0, (now - last) / 1000)); last = now;
      var away = still ? 0 : Math.pow(1 - Math.min(1, age / 3.2), 1.6), yaw = 0;
      gl.depthMask(true); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      [0, 1, 2, 3, 4, 5].forEach(function (a) { gl.disableVertexAttribArray(a); });
      if (away < .02) {
        gl.useProgram(solid); gl.uniform2f(SR, yaw, 0); gl.colorMask(false, false, false, false);
        gl.bindBuffer(gl.ARRAY_BUFFER, mb); gl.enableVertexAttribArray(sp); gl.vertexAttribPointer(sp, 3, gl.FLOAT, false, 0, 0);
        gl.drawElements(gl.TRIANGLES, mi.length, gl.UNSIGNED_SHORT, 0); gl.colorMask(true, true, true, true); gl.disableVertexAttribArray(sp);
      }
      gl.depthMask(false);
      layers.forEach(function (L) {
        gl.useProgram(L.pr); gl.uniform2f(L.u.rot, yaw, 0); gl.uniform1f(L.u.t, age); gl.uniform1f(L.u.away, away); gl.uniform1f(L.u.dpr, dpr);
        gl.uniform1f(L.u.cell, cv.width * .87 * GS / w * 1.18); gl.uniform1i(L.u.font, 0); gl.uniform1i(L.u.map, 1);
        gl.uniform2f(L.u.span, GS * 1.09 / w, GS * 1.09 / h); gl.uniform2f(L.u.msize, w, h);
        gl.bindBuffer(gl.ARRAY_BUFFER, L.buf);
        L.a.forEach(function (a, q) { gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 3, gl.FLOAT, false, 36, q * 12); });
        gl.drawArrays(gl.POINTS, 0, L.n);
      });
    }
    function loop(now) { if (!running) return; draw(now); raf = requestAnimationFrame(loop); }
    function run(on) { if (dead || still || on === running) return; running = on; if (on) { last = performance.now(); raf = requestAnimationFrame(loop); } else cancelAnimationFrame(raf); }
    size(); last = performance.now(); draw(last);
    window.addEventListener('resize', function () { if (!dead) { size(); draw(performance.now()); } });
    cv.addEventListener('webglcontextlost', function () { run(false); dead = true; drop(); });
    new IntersectionObserver(function (en) { run(en[en.length - 1].isIntersecting); }, { threshold: .12 }).observe(fig);
  }

  // load the shape when the section is near, but let the hero name finish first; if the section itself is on screen, go now
  var asked = false;
  function load() {
    if (asked) return; asked = true; io.disconnect(); seen.disconnect();
    var src = new Image(); src.onload = function () { begin(src); }; src.onerror = drop; src.src = 'assets/img/bust-map.webp';
  }
  var io = new IntersectionObserver(function (en) {
    if (!en[en.length - 1].isIntersecting) return;
    if (window.nameSettled || !document.querySelector('.hero h1.dots-on, .hero h1.dots-wait')) load();
    else { window.addEventListener('name-settled', load, { once: true }); setTimeout(load, 5000); }
  }, { rootMargin: '400px' });
  var seen = new IntersectionObserver(function (en) { if (en[en.length - 1].isIntersecting) load(); }, { threshold: .05 });
  io.observe(fig); seen.observe(fig);
})();
