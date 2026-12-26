/* How far people read (Umami only, cookie-free): 25%, 50%, 75% and finished.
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
