/* Design 5: the jacket fringe. It hangs from the yoke, swings when a pointer brushes it and sways when the page scrolls. */
(function () {
  var c = document.getElementById('fringe');
  if (!c || !c.getContext) return;
  var ctx = c.getContext('2d'), strands = [], w = 0, h = 0, drop = 0, len = 0, running = false, last = 0;
  var still = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* Same curve as the yoke drawing in the HTML */
  function edge(u) { var t = Math.abs(2 * u - 1); return Math.pow(1 - t, 1.7) + 0.42 * t * t * t; }

  function size() {
    var r = c.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 2), css = getComputedStyle(c);
    w = r.width; h = r.height;
    drop = parseFloat(css.getPropertyValue('--drop-px')) || c.parentNode.querySelector('.yoke').getBoundingClientRect().height;
    len = h - drop - 6;
    c.width = Math.round(w * d); c.height = Math.round(h * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
    var n = Math.ceil(w / 9), old = strands;
    strands = [];
    for (var i = 0; i <= n; i++) {
      var u = i / n;
      strands.push({ x: u * w, y: edge(u) * drop, l: len * (0.93 + 0.07 * Math.sin(i * 2.4)), o: old[i] ? old[i].o : 0, v: 0, k: 26 + 5 * Math.sin(i * 1.7) });
    }
    draw();
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    ctx.lineCap = 'round';
    strands.forEach(function (s, i) {
      var g = ctx.createLinearGradient(0, s.y, 0, s.y + s.l);
      g.addColorStop(0, i % 2 ? '#ffc642' : '#ffd36b');
      g.addColorStop(0.45, i % 2 ? '#f98a32' : '#ffa53d');
      g.addColorStop(1, i % 2 ? '#cf3f1d' : '#e2571f');
      var rise = Math.min(s.l * 0.4, s.o * s.o / (s.l * 1.6));
      ctx.strokeStyle = g;
      ctx.lineWidth = 5.6;
      ctx.beginPath();
      ctx.moveTo(s.x, s.y - 4);
      ctx.quadraticCurveTo(s.x + s.o * 0.12, s.y + s.l * 0.55, s.x + s.o, s.y + s.l - rise);
      ctx.stroke();
    });
  }

  function step(t) {
    var dt = Math.min(0.033, (t - last) / 1000 || 0.016), busy = false;
    last = t;
    for (var i = 0; i < strands.length; i++) {
      var s = strands[i], a = strands[i - 1] || s, b = strands[i + 1] || s;
      /* spring back to hanging straight, with a little drag from the neighbors */
      s.v += (-s.k * s.o + 14 * ((a.o + b.o) / 2 - s.o) - 1.9 * s.v) * dt;
      s.v = Math.max(-900, Math.min(900, s.v));
      s.o += s.v * dt;
      s.o = Math.max(-s.l * 0.7, Math.min(s.l * 0.7, s.o));
      if (Math.abs(s.o) > 0.3 || Math.abs(s.v) > 2) busy = true;
    }
    draw();
    if (busy) requestAnimationFrame(step); else running = false;
  }
  function wake() { if (!running && !still.matches) { running = true; last = performance.now(); requestAnimationFrame(step); } }
  function push(x, amount, reach) {
    if (still.matches) return;
    strands.forEach(function (s) { var d = (s.x - x) / reach; s.v += amount * Math.exp(-d * d); });
    wake();
  }

  var px = null;
  c.parentNode.addEventListener('pointermove', function (e) {
    var r = c.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    if (px !== null && y > 0 && y < h) push(x, Math.max(-60, Math.min(60, x - px)) * 5, 46);
    px = x;
  });
  c.parentNode.addEventListener('pointerleave', function () { px = null; });
  var sy = window.scrollY;
  window.addEventListener('scroll', function () {
    var d = window.scrollY - sy; sy = window.scrollY;
    if (sy < window.innerHeight * 1.5) strands.forEach(function (s, i) { s.v += Math.max(-40, Math.min(40, d)) * (1 + 0.5 * Math.sin(i / 9)); });
    if (sy < window.innerHeight * 1.5) wake();
  }, { passive: true });
  window.addEventListener('resize', size);
  size();
  /* One swing on arrival, like someone just walked in */
  strands.forEach(function (s, i) { s.v += 210 + 60 * Math.sin(i / 7); });
  wake();
})();
