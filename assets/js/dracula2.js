/* Design 7: the walk. Scrolling moves real footage: the church, red silk, the aisle, the candles. */
(function () {
  var root = document.documentElement;
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s) { return document.querySelector(s); };
  var walk = $('.walk'), names = $('.walk__names'), when = $('.walk__when'), line = $('.walk__line');
  var registry = $('#registry'), rsvp = $('#rsvp');
  var canvas = $('#film'), pen = canvas.getContext('2d');
  var wide = window.innerWidth / window.innerHeight >= 0.75;
  var from = '../assets/img/dracula/film/' + (wide ? 'w-' : 'p-');
  var clips = { gates: [], s: [], a: [], z: [] };
  var counts = { s: 48, a: 90, z: 24 };
  var W, H, walkEnd, altarFrom, altarTo, last, at = null, running = false;

  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
  function part(v, a, b) { return clamp((v - a) / (b - a), 0, 1); }
  function ease(v) { return v * v * (3 - 2 * v); }
  function pageTop(el) { var y = 0; while (el) { y += el.offsetTop; el = el.offsetParent; } return y; }

  /* ---------- Loading: every eighth frame first, so there is always something close to show ---------- */
  var queue = [], busy = 0;
  function next() {
    while (busy < 6 && queue.length) {
      busy++;
      (function (job) {
        var img = new Image();
        img.onload = function () { clips[job[0]][job[1]] = img; busy--; wake(); next(); };
        img.onerror = function () { busy--; next(); };
        img.src = from + job[0] + ('0' + job[1]).slice(-2) + '.webp?v=2';
      })(queue.shift());
    }
  }
  function load() {
    var hero = new Image();
    hero.onload = function () { clips.gates[0] = hero; wake(); next(); };
    hero.onerror = next;
    hero.src = from + 'gates.webp?v=2';
    ['s', 'a', 'z'].forEach(function (k) { for (var i = 0; i < counts[k]; i += 8) queue.push([k, i]); });
    ['s', 'a', 'z'].forEach(function (k) { for (var i = 0; i < counts[k]; i++) if (i % 8) queue.push([k, i]); });
  }
  function closest(k, i) {
    for (var d = 0; d < 90; d++) { if (clips[k][i - d]) return clips[k][i - d]; if (clips[k][i + d]) return clips[k][i + d]; }
  }

  /* ---------- Drawing ---------- */
  function paint(img, alpha, zoom, fx, fy) {
    if (!img || alpha <= 0) return;
    var s = Math.max(W / img.width, H / img.height) * (zoom || 1), w = img.width * s, h = img.height * s;
    pen.globalAlpha = alpha;
    pen.drawImage(img, (W - w) * (fx === undefined ? 0.5 : fx), (H - h) * (fy === undefined ? 0.5 : fy), w, h);
  }
  function clip(k, t, alpha) {
    var f = clamp(t, 0, 1) * (counts[k] - 1), i = Math.floor(f), a = closest(k, i), b = clips[k][i + 1];
    paint(a, alpha);
    if (b && a === clips[k][i]) paint(b, alpha * (f - i));
  }
  function fill(color, alpha) { if (alpha > 0) { pen.globalAlpha = alpha; pen.fillStyle = color; pen.fillRect(0, 0, W, H); } }

  function draw(y) {
    var p = clamp(y / walkEnd, 0, 1);
    pen.globalAlpha = 1; pen.fillStyle = '#050304'; pen.fillRect(0, 0, W, H);
    if (p < 0.4) {
      var push = part(p, 0, 0.4);
      paint(clips.gates[0], 1, 1 + push * push * 0.9, 0.522, wide ? 0.42 + push * 0.36 : 0.62 * push + 0.5 * (1 - push));
    }
    if (p > 0.24 && p < 0.76) clip('s', part(p, 0.24, 0.76), ease(part(p, 0.24, 0.4)));
    if (p > 0.6) {
      fill('#050304', ease(part(p, 0.62, 0.74)));
      var aisle = p < 1 ? part(p, 0.7, 1) * 0.16 : 0.16 + 0.84 * part(y, walkEnd, altarFrom);
      clip('a', aisle, ease(part(p, 0.72, 0.86)));
    }
    var f = ease(part(y, altarFrom, altarTo));
    if (f) clip('z', part(y, altarFrom, last), f);

    var out = part(p, 0.07, 0.2);
    names.style.opacity = 1 - out;
    when.style.opacity = 1 - part(p, 0.03, 0.12);
    line.style.opacity = Math.min(part(p, 0.42, 0.5), 1 - part(p, 0.6, 0.68));
  }

  /* the picture eases toward the finger instead of snapping to it */
  function step() {
    var y = window.scrollY, gap = y - at;
    if (Math.abs(gap) > H * 3 || Math.abs(gap) < 0.5) at = y; else at += gap * 0.16;
    draw(at);
    if (at !== y) requestAnimationFrame(step); else running = false;
  }
  function wake() {
    root.classList.toggle('is-outside', !calm && window.scrollY < walkEnd * 0.97);
    if (!running && !calm) { running = true; requestAnimationFrame(step); }
  }
  function measure() {
    var r = Math.min(window.devicePixelRatio || 1, 2), w = Math.round(canvas.clientWidth * r), h = Math.round(canvas.clientHeight * r);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    W = w; H = h;
    var vh = canvas.clientHeight;
    walkEnd = Math.max(1, walk.offsetHeight - vh);
    altarFrom = pageTop(registry) - vh;
    altarTo = pageTop(rsvp) - vh * 0.6;
    last = Math.max(1, root.scrollHeight - vh);
  }
  function settle() { measure(); at = window.scrollY; draw(at); wake(); }

  if (calm) {
    canvas.remove();
  } else {
    measure(); at = window.scrollY; load(); wake();
    window.addEventListener('scroll', wake, { passive: true });
    ['resize', 'load', 'pageshow'].forEach(function (e) { window.addEventListener(e, settle); });
    if (window.ResizeObserver) new ResizeObserver(settle).observe(document.getElementById('main'));
  }

  function bats(host, count, delay) {
    for (var i = 0; i < count; i++) {
      var b = document.createElement('i');
      b.className = 'bat';
      var side = i % 2 ? 1 : -1;
      b.style.setProperty('--x', side * (8 + Math.random() * 48) + 'vw');
      b.style.setProperty('--y', -(15 + Math.random() * 50) + 'vh');
      b.style.setProperty('--w1', 34 + Math.random() * 70 + 'px');
      b.style.animationDelay = delay + i * 0.07 + 's';
      b.appendChild(document.createElement('b'));
      b.addEventListener('animationend', function (e) { if (e.target === this) this.remove(); });
      host.appendChild(b);
    }
  }

  /* The coffin menu: site-live.js opens it, this lets the bats out */
  var nav = $('.nav');
  nav.querySelector('.nav__toggle').addEventListener('click', function () {
    nav.querySelectorAll('.bat').forEach(function (b) { b.remove(); });
    if (nav.classList.contains('is-open') && !calm) bats(nav, 14, 0.5);
  });
  nav.querySelector('ul').addEventListener('click', function (e) {
    if (e.target.closest('a')) nav.querySelectorAll('.bat').forEach(function (b) { b.remove(); });
  });

})();
