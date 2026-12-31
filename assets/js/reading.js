/* How far people read (Umami, cookie-free): 25%, 50%, 75% and finished.
   A mark counts once per visit to the page, after staying at or past it for 3 seconds. */
(function () {
  var body = document.querySelector('.wu-body'), h1 = document.querySelector('h1');
  if (!body || !h1) return;
  var name = h1.textContent.trim();
  var marks = [
    { at: .25, title: 'Write-up 25% read', held: 0 },
    { at: .5, title: 'Write-up 50% read', held: 0 },
    { at: .75, title: 'Write-up 75% read', held: 0 },
    { at: .98, title: 'Write-up finished', held: 0 }
  ];
  var timer = setInterval(function () {
    if (document.hidden || !window.umami || !window.umami.track) return;
    var r = body.getBoundingClientRect(), depth = (innerHeight - r.top) / r.height;
    marks = marks.filter(function (m) {
      m.held = depth >= m.at ? m.held + 1 : 0;
      if (m.held < 3) return true;
      window.umami.track(m.title, { name: name });
      return false;
    });
    if (!marks.length) clearInterval(timer);
  }, 1000);
})();

/* Contents scroll spy: highlight the section currently being read. */
(function () {
  var toc = document.querySelector('.wu-toc');
  if (!toc) return;
  var links = [].slice.call(toc.querySelectorAll('a[href^="#"]'));
  var targets = links.map(function (a) {
    var el = document.getElementById(decodeURIComponent(a.getAttribute('href').slice(1)));
    return el ? { a: a, el: el } : null;
  }).filter(Boolean);
  if (!targets.length) return;

  var current = null, ticking = false, line = 110;
  function update() {
    ticking = false;
    var active = targets[0];
    for (var i = 0; i < targets.length; i++) {
      if (targets[i].el.getBoundingClientRect().top - line <= 0) active = targets[i];
      else break;
    }
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
      active = targets[targets.length - 1];
    }
    if (active.a === current) return;
    if (current) current.classList.remove('active');
    active.a.classList.add('active');
    current = active.a;
  }
  function onScroll() {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();
})();

/* Copy button on every code block. */
(function () {
  var pres = document.querySelectorAll('.wu-body pre');
  if (!pres.length) return;
  [].forEach.call(pres, function (pre) {
    var code = pre.querySelector('code') || pre;
    var wrap = document.createElement('div');
    wrap.className = 'wu-pre';
    pre.parentNode.insertBefore(wrap, pre);
    wrap.appendChild(pre);

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'wu-copy';
    btn.textContent = 'Copy';
    btn.setAttribute('aria-label', 'Copy code to clipboard');
    wrap.appendChild(btn);

    var timer;
    btn.addEventListener('click', function () {
      var text = code.innerText.replace(/\n$/, '');
      function done() {
        btn.textContent = 'Copied';
        btn.classList.add('copied');
        clearTimeout(timer);
        timer = setTimeout(function () {
          btn.textContent = 'Copy';
          btn.classList.remove('copied');
        }, 1600);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, fallback);
      } else {
        fallback();
      }
      function fallback() {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); done(); } catch (e) {}
        document.body.removeChild(ta);
      }
    });
  });
})();
