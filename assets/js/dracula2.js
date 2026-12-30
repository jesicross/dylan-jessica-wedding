/* Design 7: the walk. Scrolling opens the gates, leads into the red cathedral, then moves real footage: the aisle and the candles. */
(function () {
  var root = document.documentElement;
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s) { return document.querySelector(s); };
  var walk = $('.walk'), cue = $('.walk__cue');
  var registry = $('#registry'), rsvp = $('#rsvp');
  var canvas = $('#film'), pen = canvas.getContext('2d');
  var wide = window.innerWidth / window.innerHeight >= 1;
  var from = '../assets/img/dracula/film/' + (wide ? 'w-' : 'p-');
  var clips = { plate: [], nave: [], g: [], a: [], z: [] };
  var counts = { g: 60, a: 90, z: 24 };
  var W, H, walkEnd, altarFrom, altarTo, last, ratio = 1, at = null, running = false;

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
        img.src = from + job[0] + (counts[job[0]] ? ('0' + job[1]).slice(-2) : '') + '.webp?v=3';
      })(queue.shift());
    }
  }
  function load() {
    queue.push(['plate', 0], ['g', 0], ['nave', 0]);
    ['g', 'a', 'z'].forEach(function (k) { for (var i = 0; i < counts[k]; i += 8) if (i || k !== 'g') queue.push([k, i]); });
    ['g', 'a', 'z'].forEach(function (k) { for (var i = 0; i < counts[k]; i++) if (i % 8) queue.push([k, i]); });
    next();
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
  /* the churchyard, with the two halves of the real gate laid over the same spot */
  function gates(open, push) {
    var img = clips.plate[0], leaf = closest('g', Math.round(open * (counts.g - 1)));
    if (!img || !leaf) return false;
    var s = Math.max(W / img.width, H / img.height) * (1 + push * push * 1.7), w = img.width * s, h = img.height * s;
    var x = clamp(W / 2 - w * 0.505, W - w, 0), y = clamp(H * (0.69 - 0.17 * push) - h * 0.69, H - h, 0);
    pen.globalAlpha = 1;
    pen.drawImage(img, x, y, w, h);
    pen.drawImage(leaf, x + w * 480 / 2200, y + h * 1900 / 3300, w * 1260 / 2200, h * 780 / 3300);
    return true;
  }
  function clip(k, t, alpha) {
    var f = clamp(t, 0, 1) * (counts[k] - 1), i = Math.floor(f), a = closest(k, i), b = clips[k][i + 1];
    paint(a, alpha);
    if (b && a === clips[k][i]) paint(b, alpha * (f - i));
  }
  function fill(color, alpha) { if (alpha > 0) { pen.globalAlpha = alpha; pen.fillStyle = color; pen.fillRect(0, 0, W, H); } }

  function draw(y) {
    var p = clamp(y / walkEnd, 0, 1), after = y - walkEnd;
    if (p < 0.72) { if (!gates(part(p, 0.04, 0.48), part(p, 0.26, 0.72))) return pen.clearRect(0, 0, W, H); }
    else { pen.globalAlpha = 1; pen.fillStyle = '#050304'; pen.fillRect(0, 0, W, H); }
    var turn = ease(part(after, 0, H * 0.9 / ratio));
    if (p > 0.5 && turn < 1) paint(clips.nave[0], ease(part(p, 0.5, 0.7)), 1.22 - 0.22 * ease(part(p, 0.5, 0.86)) + 0.12 * part(p, 0.86, 1) + 0.1 * turn, 0.5, 0.5);
    if (turn) clip('a', part(y, walkEnd, altarFrom), turn);
    var f = ease(part(y, altarFrom, altarTo));
    if (f) clip('z', part(y, altarFrom, last), f);
    cue.style.opacity = 1 - part(p, 0.02, 0.1);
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
    W = w; H = h; ratio = r;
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

})();
