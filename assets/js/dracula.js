/* Design 6: the doors, the bats and the mirror */
(function () {
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var portal = document.getElementById('doors');
  var said = document.getElementById('doors-status');
  var mirror = document.getElementById('mirror');
  var note = document.getElementById('mirror-note');

  function bats() {
    if (calm) return;
    for (var i = 0; i < 9; i++) {
      var b = document.createElement('i');
      b.className = 'bat';
      var side = i % 2 ? 1 : -1;
      b.style.setProperty('--x', side * (120 + Math.random() * 420) + 'px');
      b.style.setProperty('--y', -(180 + Math.random() * 420) + 'px');
      b.style.setProperty('--w', 34 + Math.random() * 60 + 'px');
      b.style.animationDelay = i * 0.09 + 's';
      b.appendChild(document.createElement('b'));
      b.addEventListener('animationend', function (e) { if (e.target === this) this.remove(); });
      portal.appendChild(b);
    }
  }
  function doors(open) {
    portal.classList.toggle('is-open', open);
    portal.setAttribute('aria-expanded', open);
    if (open) bats();
  }
  var touched = false;
  portal.addEventListener('click', function () {
    touched = true;
    var open = !portal.classList.contains('is-open');
    doors(open);
    said.textContent = open ? 'The doors open on Dylan and Jessica.' : 'The doors close.';
  });
  /* They open by themselves once, when the doors are on screen */
  if (!('IntersectionObserver' in window)) doors(true);
  else {
    var io = new IntersectionObserver(function (seen) {
      if (!seen[0].isIntersecting) return;
      io.disconnect();
      setTimeout(function () { if (!touched) doors(true); }, calm ? 0 : 900);
    }, { threshold: 0.45 });
    io.observe(portal);
  }

  mirror.addEventListener('click', function () {
    var gone = mirror.classList.toggle('is-empty');
    mirror.setAttribute('aria-pressed', gone);
    note.textContent = gone ? 'Strange. They were here a second ago.' : 'Tap the mirror. Look closely.';
  });
})();
