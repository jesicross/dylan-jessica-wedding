/* Design 6: the gate, the bats and the mirror */
(function () {
  var root = document.documentElement;
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var gate = document.getElementById('gate');
  var enter = document.getElementById('gate-open');
  var mirror = document.getElementById('mirror');
  var note = document.getElementById('mirror-note');
  var inside = [].slice.call(document.querySelectorAll('body > header, body > nav, body > main, body > footer, body > .skip'));

  function lock(on) { inside.forEach(function (el) { el.inert = on; }); }
  function bats() {
    for (var i = 0; i < 12; i++) {
      var b = document.createElement('i');
      b.className = 'bat';
      var side = i % 2 ? 1 : -1;
      b.style.setProperty('--x', side * (8 + Math.random() * 48) + 'vw');
      b.style.setProperty('--y', -(15 + Math.random() * 50) + 'vh');
      b.style.setProperty('--w1', 34 + Math.random() * 70 + 'px');
      b.style.animationDelay = 0.5 + i * 0.09 + 's';
      b.appendChild(document.createElement('b'));
      gate.appendChild(b);
    }
  }
  function arrive() {
    root.classList.remove('at-gate');
    gate.classList.remove('is-opening');
    gate.querySelectorAll('.bat').forEach(function (b) { b.remove(); });
  }
  enter.addEventListener('click', function () {
    if (gate.classList.contains('is-opening')) return;
    window.scrollTo(0, 0);
    lock(false);
    if (calm) { arrive(); return; }
    gate.classList.add('is-opening');
    bats();
    setTimeout(arrive, 4300);
  });
  document.getElementById('gate-back').addEventListener('click', function () {
    root.classList.add('at-gate');
    lock(true);
    enter.focus();
  });
  /* A link straight to a section (like #rsvp) skips the gate */
  window.addEventListener('hashchange', function () { if (location.hash) { lock(false); arrive(); } });
  if (root.classList.contains('at-gate')) lock(true);

  mirror.addEventListener('click', function () {
    var gone = mirror.classList.toggle('is-empty');
    mirror.setAttribute('aria-pressed', gone);
    note.textContent = gone ? 'Strange. They were here a second ago.' : 'Tap the mirror. Look closely.';
  });
})();
