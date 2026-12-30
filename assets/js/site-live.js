/* Design 6 shares the live site's script (menu, countdown, maps, RSVP). */
/* Phone menu */
(function () {
  var nav = document.querySelector('.nav');
  var btn = nav.querySelector('.nav__toggle');
  var word = nav.querySelector('.nav__word');
  function set(open) {
    nav.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', open);
    word.textContent = open ? 'Close' : 'Menu';
    document.documentElement.style.overflow = open ? 'hidden' : '';
    document.querySelectorAll('body > header, body > main, body > footer').forEach(function (el) { el.inert = open; });
  }
  btn.addEventListener('click', function () { set(!nav.classList.contains('is-open')); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) { set(false); btn.focus(); }
  });
  window.matchMedia('(min-width: 56rem)').addEventListener('change', function () { set(false); });
})();

/* Countdown */
(function () {
  var box = document.querySelector('.countdown');
  if (!box) return;
  var target = new Date(box.dataset.date).getTime();
  var out = {};
  box.querySelectorAll('[data-unit]').forEach(function (el) { out[el.dataset.unit] = el; });
  function pad(n, w) { n = String(n); while (n.length < w) n = '0' + n; return n; }
  function tick() {
    var ms = Math.max(0, target - Date.now());
    var s = Math.floor(ms / 1000);
    out.days.textContent = pad(Math.floor(s / 86400), 2);
    out.hours.textContent = pad(Math.floor(s / 3600) % 24, 2);
    out.minutes.textContent = pad(Math.floor(s / 60) % 60, 2);
    out.seconds.textContent = pad(s % 60, 2);
  }
  tick();
  setInterval(tick, 1000);
})();

/* Our song: the button only appears if the music file loads */
(function () {
  var audio = document.getElementById('song');
  var btn = document.getElementById('song-toggle');
  if (!audio || !btn) return;
  fetch(audio.getAttribute('src'), { method: 'HEAD' }).then(function (r) {
    if (r.ok) btn.hidden = false;
  }).catch(function () {});
  btn.addEventListener('click', function () {
    var label = btn.querySelector('.song-label');
    if (audio.paused) {
      audio.play().then(function () {
        btn.setAttribute('aria-pressed', 'true');
        label.textContent = 'Pause our song';
      }).catch(function () {});
    } else {
      audio.pause();
      btn.setAttribute('aria-pressed', 'false');
      label.textContent = 'Play our song';
    }
  });
})();

/* Maps (Leaflet + OpenStreetMap, no API key). Each .map[data-pins] pins the elements its selector matches. */
(function () {
  if (!window.L) return;
  document.querySelectorAll('.map[data-pins]').forEach(function (el) {
    var items = [].slice.call(document.querySelectorAll(el.dataset.pins));
    if (!items.length) return;
    var map = L.map(el, { scrollWheelZoom: false });
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);
    var bounds = [];
    items.forEach(function (v) {
      var ll = [parseFloat(v.dataset.lat), parseFloat(v.dataset.lng)];
      var kind = v.classList.contains('venue') ? 'pin pin--venue' : 'pin pin--stay';
      var icon = L.divIcon({ className: kind, html: '<span></span>', iconSize: [22, 22], iconAnchor: [11, 22] });
      bounds.push(ll);
      L.marker(ll, { icon: icon, title: v.dataset.name }).addTo(map).bindPopup(v.dataset.name);
    });
    map.fitBounds(bounds, { padding: [30, 30], maxZoom: 15 });
  });
})();

/* RSVP: saves each reply through rsvp-backend */
(function () {
  var form = document.getElementById('rsvp-form');
  if (!form) return;
  var status = document.getElementById('rsvp-status');
  var ifYes = form.querySelector('.if-yes');
  var list = document.getElementById('guest-list');
  var template = document.getElementById('guest-template');
  var count = form.elements.guests;

  /* One block per guest. Growing or shrinking the party keeps what's already typed. */
  function showGuests() {
    var n = Number(count.value);
    while (list.children.length > n) list.lastElementChild.remove();
    while (list.children.length < n) {
      var i = list.children.length + 1;
      var guest = template.content.cloneNode(true).firstElementChild;
      guest.querySelector('.guest__title').textContent = i === 1 ? 'You' : 'Guest ' + i;
      if (i === 1) guest.querySelector('.guest__name').remove();
      guest.querySelectorAll('[data-field]').forEach(function (el) {
        el.name = el.dataset.field + '_' + i;
        if (el.type === 'radio') return;
        el.id = 'f-' + el.name;
        el.parentNode.querySelector('label').htmlFor = el.id;
      });
      list.appendChild(guest);
    }
  }
  function showParty() {
    var picked = form.querySelector('input[name="attending"]:checked');
    ifYes.hidden = !picked || picked.value !== 'Yes';
  }
  function ask(message, el) { status.textContent = message; el.focus(); return false; }

  function complete() {
    var f = form.elements;
    if (!f.name.value.trim()) return ask('Add your full name to send your RSVP.', f.name);
    if (!/^\S+@\S+\.\S+$/.test(f.email.value.trim())) return ask('Add an email address so we can send updates.', f.email);
    if (!f.attending.value) return ask('Let us know whether you can make it.', f.attending[0]);
    if (f.attending.value === 'No') return true;
    for (var i = 1; i <= Number(count.value); i++) {
      if (i > 1 && !f['guest_' + i].value.trim()) return ask('Add a name for guest ' + i + '.', f['guest_' + i]);
      if (f['meal_' + i] && !f['meal_' + i].value) return ask('Pick a dinner for ' + (i === 1 ? 'yourself' : f['guest_' + i].value.trim()) + '.', f['meal_' + i][0]);
    }
    return true;
  }

  count.addEventListener('change', showGuests);
  form.addEventListener('change', function (e) { if (e.target.name === 'attending') showParty(); });
  showGuests();
  showParty();

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!complete()) return;
    var endpoint = form.dataset.endpoint;
    if (!endpoint) {
      status.textContent = 'Preview only: RSVPs start saving once the guest list is connected.';
      return;
    }
    var coming = form.elements.attending.value === 'Yes';
    var btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    status.textContent = 'Sending your RSVP...';
    fetch(endpoint, { method: 'POST', body: new URLSearchParams(new FormData(form)) })
      .then(function (r) { return r.json(); })
      .then(function (r) {
        if (!r.ok) throw new Error('not saved');
        form.reset();
        showGuests();
        showParty();
        status.textContent = coming
          ? 'RSVP sent. We can\'t wait to celebrate with you!'
          : 'RSVP sent. We\'ll miss you, and thank you for letting us know.';
      })
      .catch(function () {
        status.textContent = 'Your RSVP didn\'t send. Check your connection and try again.';
      })
      .finally(function () { btn.disabled = false; });
  });
})();
