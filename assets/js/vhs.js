/* The box: hover, tap or scroll to it and the tape pulls out with a surprise title. Each pull is a new one. */
(function () {
  var box = document.getElementById('vhs');
  if (!box) return;
  var say = document.getElementById('vhs-title');
  var eggs = [].slice.call(box.querySelectorAll('.egg'));
  var at = -1, out = false, timer;

  function next() {
    at = (at + 1) % eggs.length;
    eggs.forEach(function (e, i) { e.classList.toggle('is-on', i === at); });
  }
  function pull(hold) {
    clearTimeout(timer);
    if (!out) { next(); out = true; box.classList.remove('is-in'); box.classList.add('is-out'); }
    if (hold) timer = setTimeout(stow, hold);
  }
  function stow() {
    clearTimeout(timer);
    if (!out) return;
    out = false; box.classList.remove('is-out'); box.classList.add('is-in');
  }

  box.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') pull(); });
  box.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') stow(); });
  box.addEventListener('blur', stow);
  box.addEventListener('click', function () {
    if (out) next();
    pull(6000);
    say.textContent = 'The tape says: ' + eggs[at].dataset.title;
  });

  /* once, when someone scrolls and the whole box is in view */
  if ('IntersectionObserver' in window) {
    var seen = false;
    var io = new IntersectionObserver(function (e) { seen = e[0].isIntersecting; go(); }, { threshold: 0.75 });
    var go = function () {
      if (!seen || window.scrollY < 40) return;
      io.disconnect(); window.removeEventListener('scroll', go);
      if (!out) pull(5000);
    };
    io.observe(box);
    window.addEventListener('scroll', go, { passive: true });
  }
})();
