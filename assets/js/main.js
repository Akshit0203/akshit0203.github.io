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
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach(el => io.observe(el));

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
    const frame = () => {
      t++;
      ctx.clearRect(0, 0, W, H);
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
      for (let a = 0; a < pts.length; a++) {
        const p = pts[a], col = mix(p.x / W);
        for (let b = a + 1; b < pts.length; b++) {
          const q = pts[b], d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < D) {
            ctx.strokeStyle = `rgba(${col},${(1 - d / D) * .2})`;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
        const md = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        if (md < D * 1.5) {
          ctx.strokeStyle = `rgba(120,160,255,${(1 - md / (D * 1.5)) * .45})`;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
        ctx.fillStyle = `rgba(${col},.12)`;
        ctx.beginPath(); ctx.arc(p.x, p.y, 5 * dpr, 0, 6.283); ctx.fill();
        ctx.fillStyle = 'rgba(220,234,255,.85)';
        ctx.beginPath(); ctx.arc(p.x, p.y, 1.5 * dpr, 0, 6.283); ctx.fill();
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
    const card = w => `
      <a class="wu-card" data-cat="${w.cat}" href="writeups/${e(w.slug)}.html">
        <div class="wu-top"><span class="wu-plat">${e(w.platform)}</span><span class="wu-dom" data-cat="${e(w.cat)}">${e(w.cat === 'ad' ? w.catLabel : w.os)}</span><span class="wu-when">${fmt(w.date)}</span></div>
        <h3>${e(w.name)}</h3>
        <p class="wu-chain">${w.path.map(e).join(' <b>\u2192</b> ')}</p>
        <div class="tags">${w.tags.slice(0, 5).map(t => `<span class="tag">${e(t)}</span>`).join('')}</div>
        <span class="wu-read">read writeup <svg><use href="#i-arrow"/></svg></span>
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

  /* ---------- interactive terminal ---------- */
  const body = $('#term-body');
  if (!body) return;
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const PROMPT = '<span class="p"><b>akshit</b>@kali:~$</span> ';
  const print = (html, cls = 'o') => {
    const d = document.createElement('div'); d.className = 'ln ' + cls; d.innerHTML = html;
    body.insertBefore(d, inputRow); body.scrollTop = body.scrollHeight;
  };
  const go = id => { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' }); };

  const cmds = {
    help: () => [
      '<span class="k">available commands</span>',
      '  <span class="hl">neofetch</span>    profile at a glance',
      '  <span class="hl">whoami</span>      who is this guy',
      '  <span class="hl">certs</span>       professional certifications',
      '  <span class="hl">projects</span>    things I\'ve built',
      '  <span class="hl">experience</span>  where I\'ve worked',
      '  <span class="hl">skills</span>      what I do',
      '  <span class="hl">contact</span>     how to reach me',
      '  <span class="hl">awards</span>      honors & speaking',
      '  <span class="hl">volunteer</span>   giving back',
      '  <span class="hl">profiles</span>    THM / HTB / OffSec stats',
      '  <span class="hl">nmap</span>        scan this portfolio',
      '  <span class="hl">clear</span>       clear the screen'
    ].join('\n'),
    neofetch: () => {
      const C = (window.CERTS || []).length, P = (window.PROJECTS || []).length;
      const row = (k, v) => `<span class="k">${k.padEnd(9)}</span>${v}`;
      return [
        '<span class="hl">akshit</span>@<span class="hl">kali</span>',
        '<span class="o">-----------</span>',
        row('role', 'Penetration Tester · AI Security'),
        row('edu', "B.Tech CSE · VIT Vellore '26 · 8/10"),
        row('certs', `OSCP+ · PNPT · eCPPT · CEH <span class="o">+${Math.max(C - 4, 0)} more</span>`),
        row('exp', '10 internships incl. Indian Army'),
        row('wins', '<span class="y">★</span> National Winner · CloudSEK'),
        row('', '<span class="y">★</span> 3rd of 15,000+ · Gurugram Police'),
        row('ranks', 'TryHackMe Top 1% · HTB Lvl 35'),
        row('projects', `${P} repos on GitHub`),
        row('status', '<span class="g">●</span> open to full-time roles'),
        '<span class="sw"><i></i><i></i><i></i><i></i><i></i><i></i></span>'
      ].join('\n');
    },
    whoami: () => 'Akshit — penetration tester. B.Tech CS @ VIT Vellore (2022-26), 8/10 CGPA.\nNetworks · Active Directory · web apps · AI security.',
    awards: () => '<span class="k">[★]</span> Top 1% globally · TryHackMe (Platinum League)\n<span class="k">[★]</span> #1 Diamond League · TryHackMe\n<span class="k">[★]</span> Sponsored C|PENT AI · EC-Council Hackers4Humanity\n<span class="k">[★]</span> National Winner · CloudSEK Student Challenge\n<span class="k">[🎤]</span> Keynote · UP Cyber Cell (800+ attendees)\n→ <span class="hl">cd awards</span>',
    profiles: () => '<span class="k">THM</span>     Top 1% · 250+ rooms · 24K+ pts · 377-day streak\n<span class="k">OffSec</span>  PG #850 / 6,440+ (India) · 42 labs · 80 flags\n<span class="k">HTB</span>     Level 35 (Skilled) · 15K+ XP · 17 badges\n<span class="k">NeetCode</span> 71 solved · top 12.2% (Python, DSA)\n→ <span class="hl">cd profiles</span>',
    volunteer: () => '<span class="k">now</span>     Cyber Volunteer · NCCRP, Ministry of Home Affairs (GoI)\n<span class="k">now</span>     Global Cybersecurity Volunteer · ISACA\n<span class="k">2024</span>    E-Summit · E-Cell, IIT Bombay\n<span class="k">2023</span>    Squad Member · Mood Indigo, IIT Bombay\n→ <span class="hl">cd volunteering</span>',
    certs: () => '<span class="k">[+]</span> OSCP+  · OffSec\n<span class="k">[+]</span> PNPT   · TCM Security\n<span class="k">[+]</span> eCPPT  · INE Security\n<span class="o">... and 100+ more (' + ((window.CERTS || []).length) + ' listed) →</span> <span class="hl">cd certifications</span>',
    projects: () => (window.PROJECTS || []).slice(0, 8).map((p, i) => `<span class="k">${String(i + 1).padStart(2, '0')}</span> ${esc(p.repo)}`).join('\n') + `\n<span class="o">... ${(window.PROJECTS || []).length} total →</span> <span class="hl">cd projects</span>`,
    experience: () => [['Jun 2026', 'Cyber Security Intern · Gurugram Cyber Police (ranked 3rd)'], ['2026', 'Security Analyst · CloudSEK'], ['2025', 'Security Analyst · Craw Security'], ['2025', 'SDR & RF Security Researcher · Indian Army'], ['2025', 'Jr Cybersecurity Analyst · DATADEFEND'], ['2024-25', '+5 more: Slash Mark, ShadowFox, The Red Users, Craw Security, CFSS'], ['2022-26', 'B.Tech CSE · VIT Vellore']].map(([d, t]) => `<span class="k">${d.padEnd(8)}</span> ${esc(t)}`).join('\n') + '\n→ <span class="hl">cd experience</span>',
    skills: () => 'network pentesting · active directory · web app security\nprivilege escalation · AI/LLM security · splunk & ATT&amp;CK',
    contact: () => 'email    <a href="mailto:contactakshit5@gmail.com">contactakshit5@gmail.com</a>\nlinkedin <a href="https://www.linkedin.com/in/akshit023/" target="_blank" rel="noopener">in/akshit023</a>\ngithub   <a href="https://github.com/Akshit0203" target="_blank" rel="noopener">Akshit0203</a>',
    nmap: () => 'Starting Nmap against portfolio.local\nPORT     STATE  SERVICE\n22/tcp   <span class="k">open</span>   curiosity\n80/tcp   <span class="k">open</span>   projects\n443/tcp  <span class="k">open</span>   hire-me\n3389/tcp <span class="e">closed</span> excuses\nNmap done: 1 host up — recommend: <span class="hl">contact</span>',
    sudo: () => '<span class="e">akshit is not in the sudoers file. This incident will be reported.</span>',
    ls: () => 'about  skills  experience  projects  certifications  awards  volunteering  profiles  contact',
    pwd: () => '/home/akshit',
    date: () => new Date().toString(),
    echo: a => esc(a.join(' ')),
    clear: () => { $$('.ln', body).forEach(l => l.remove()); return null; },
    cd: a => {
      const t = (a[0] || '').replace(/^~?\/?/, '').replace(/\/$/, '');
      const map = { about: 'about', skills: 'skills', experience: 'experience', projects: 'projects', certifications: 'certifications', certs: 'certifications', contact: 'contact', awards: 'awards', volunteering: 'volunteering', volunteer: 'volunteering', profiles: 'profiles', '': 'home', '~': 'home' };
      if (t in map) { go(map[t]); return null; }
      return `<span class="e">cd: ${esc(t)}: No such file or directory</span>`;
    },
    exit: () => 'nice try. there is no escape — only <span class="hl">contact</span>.'
  };
  cmds.cat = cmds.cd;

  const inputRow = document.createElement('div');
  inputRow.className = 'term-input';
  inputRow.innerHTML = PROMPT + '<input aria-label="Terminal input" autocomplete="off" autocapitalize="off" spellcheck="false">';
  body.appendChild(inputRow);
  const input = $('input', inputRow);
  const hist = []; let hi = 0;

  const run = raw => {
    const line = raw.trim();
    print(PROMPT + '<span class="hl">' + esc(line) + '</span>', '');
    if (!line) return;
    hist.push(line); hi = hist.length;
    const [c, ...args] = line.split(/\s+/);
    const fn = cmds[c.toLowerCase()];
    const out = fn ? fn(args) : `<span class="e">command not found: ${esc(c)}</span> — try <span class="hl">help</span>`;
    if (out) print(out);
  };

  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') { run(input.value); input.value = ''; }
    else if (e.key === 'ArrowUp') { if (hi > 0) input.value = hist[--hi]; e.preventDefault(); }
    else if (e.key === 'ArrowDown') { hi = Math.min(hi + 1, hist.length); input.value = hist[hi] || ''; e.preventDefault(); }
    else if (e.key === 'Tab') {
      e.preventDefault();
      const m = Object.keys(cmds).filter(k => k.startsWith(input.value.toLowerCase()));
      if (m.length === 1) input.value = m[0] + ' ';
      else if (m.length > 1) print(m.join('  '));
    }
    else if (e.key === 'l' && e.ctrlKey) { e.preventDefault(); cmds.clear(); }
  });
  body.addEventListener('click', () => { if (!getSelection().toString()) input.focus({ preventScroll: true }); });

  // boot sequence
  const boot = ['neofetch'];
  const typeCmd = (cmd, done) => {
    if (reduced) { run(cmd); return done(); }
    let k = 0;
    const t = setInterval(() => {
      input.value = cmd.slice(0, ++k);
      if (k === cmd.length) { clearInterval(t); setTimeout(() => { run(cmd); input.value = ''; done(); }, 250); }
    }, 70);
  };
  const next = i => { if (i < boot.length) setTimeout(() => typeCmd(boot[i], () => next(i + 1)), i ? 500 : 900); else print('type <span class="hl">help</span> for commands · try <span class="hl">nmap</span>'); };
  next(0);
})();
