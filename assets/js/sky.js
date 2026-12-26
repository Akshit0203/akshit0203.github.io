/* =========================================================
   The background shared by every page: live sky and star dust. No libraries.
   ========================================================= */
/* waits for shaders to finish building in the background, so the page never freezes for them */
function whenBuilt(gl, programs, then) {
  var ext = gl.getExtension('KHR_parallel_shader_compile'), t0 = performance.now();
  (function poll() {
    var ready = !ext || performance.now() - t0 > 3000 || programs.every(function (p) { return gl.getProgramParameter(p, ext.COMPLETION_STATUS_KHR); });
    if (ready) then(); else setTimeout(poll, 16);
  })();
}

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
    'uniform vec2 res, m, su; uniform float t, sp, hm;',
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
    '  rays *= 0.74 + 0.52 * n(vec2(x * ray * 6.5 + 31.0, t * 0.30 + seed));',   // fine threads inside each ray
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
    '    float R = 1.9; vec2 pc = vec2((uv.x - 0.5) * asp, uv.y - (0.064 + (1.0 - hm) * 0.25) + R);',
    '    float e = length(pc) - R; float sun = 0.40 * exp(-pow((uv.x - 0.5) * 2.3, 2.0)) + 0.70 * su.y * exp(-pow((pc.x - su.x) * 1.5, 2.0));',
    '    col *= 1.0 - 0.80 * pl * smoothstep(0.004, -0.03, e);',
    '    float air = e > 0.0 ? exp(-e * 11.0) : exp(e * 34.0);',
    '    col += deep * pl * air * (0.22 + 0.75 * sun);',
    '    col += lit * pl * exp(-abs(e) * 120.0) * (0.10 + 0.75 * sun);',
    // the sun: a small bright point travelling along the edge, with a soft halo and a thin flare. su = its place, its strength
    '    float ax = su.x; vec2 f = vec2(pc.x - ax, pc.y - sqrt(R * R - ax * ax)); float fd = length(f);',
    '    float glow = 0.55 * exp(-fd * 9.0) + 0.95 * exp(-fd * 42.0) + 0.45 * exp(-abs(f.x) * 7.0 - abs(f.y) * 150.0);',
    '    col += mix(lit, vec3(0.80, 0.90, 1.0), exp(-fd * 26.0)) * pl * su.y * glow * (e > 0.0 ? 1.0 : exp(e * 40.0)) * (0.92 + 0.08 * sin(t * 0.7));',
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
    var U = {}; ['res', 'm', 'su', 't', 'sp', 'hm'].forEach(function (k) { U[k] = gl.getUniformLocation(pr, k); });
    var mx = .5, my = .5, tx = .5, ty = .5, sp = null, hm = 1, last = 0, T = 40 + Math.random() * 200, raf = 0;
    // drawn small and stretched to fit. Starts sharp on computers and steps down if the device can't keep up
    var detail = matchMedia('(hover:hover) and (pointer:fine)').matches ? 800 : 560, seen = 0, slow = 0, prev = 0;
    function size() {
      var k = Math.min(1, detail / Math.max(innerWidth, innerHeight));
      cv.width = Math.max(2, Math.round(innerWidth * k)); cv.height = Math.max(2, Math.round(innerHeight * k));
      gl.viewport(0, 0, cv.width, cv.height);
    }
    function goal() { var max = root.scrollHeight - innerHeight; return max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0; }
    // 1 on the home screen, 0 below it. Pages without a home screen say what they want with data-sky
    function home() { return document.getElementById('home') ? Math.max(0, 1 - scrollY / innerHeight) : document.body.dataset.sky === 'planet' ? 1 : 0; }
    // the sun crosses the planet from left to right, sets, then rises on the left again. LAP = seconds for one trip
    var LAP = 40, trip = null;
    function sun() {
      var asp = Math.max(cv.width / cv.height, .75), out = Math.min(asp / 2, .5) + .18;      // just past where the edge leaves the screen
      if (trip === null) trip = still ? (Math.min(.15 * asp, .3) / out + 1) / 2 : .22;        // starts just after sunrise, or stays put if motion is off
      var x = (trip * 2 - 1) * out, f = Math.min(1, (out - Math.abs(x)) / .2);
      gl.uniform2f(U.su, x, f * f * (3 - 2 * f));
    }
    function draw() {
      sun();
      gl.uniform2f(U.res, cv.width, cv.height); gl.uniform2f(U.m, mx, my);
      gl.uniform1f(U.t, T); gl.uniform1f(U.sp, sp); gl.uniform1f(U.hm, hm); gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    function frame(now) {
      raf = requestAnimationFrame(frame);
      var gap = now - prev; prev = now;
      if (detail > 560 && now > 6000 && gap < 200) {       // skips the busy first seconds; very long gaps mean a hidden tab
        seen++; if (gap > 45) slow++;
        if (seen === 180) { if (slow > 90) { detail = 560; size(); } seen = slow = 0; }
      }
      if (now - last < 30) return;                         // about 30 frames a second is plenty for something this slow
      var dt = Math.min(.1, (now - last) / 1000); last = now; T += dt; trip = (trip + dt / LAP) % 1;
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
