document.documentElement.classList.add('js');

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

/* Photo strip develops when it scrolls into view */
(function () {
  var strip = document.querySelector('.strip');
  if (!strip) return;
  if (!('IntersectionObserver' in window)) { strip.classList.add('is-developed'); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { strip.classList.add('is-developed'); io.disconnect(); }
    });
  }, { threshold: 0.35 });
  io.observe(strip);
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

/* RSVP: posts to a Google Apps Script web app that writes to her Google Sheet */
(function () {
  var form = document.getElementById('rsvp-form');
  if (!form) return;
  var status = document.getElementById('rsvp-status');
  var ifYes = form.querySelector('.if-yes');

  form.addEventListener('change', function (e) {
    if (e.target.name === 'attending') ifYes.hidden = e.target.value !== 'Yes';
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = form.elements.name.value.trim();
    var email = form.elements.email.value.trim();
    var attending = form.querySelector('input[name="attending"]:checked');
    if (!name) { status.textContent = 'Add your full name to send your RSVP.'; form.elements.name.focus(); return; }
    if (!/^\S+@\S+\.\S+$/.test(email)) { status.textContent = 'Add an email address so we can send updates.'; form.elements.email.focus(); return; }
    if (!attending) { status.textContent = 'Let us know whether you can make it.'; form.querySelector('input[name="attending"]').focus(); return; }

    var endpoint = form.dataset.endpoint;
    var btn = form.querySelector('button[type="submit"]');
    if (!endpoint) {
      status.textContent = 'Preview only: RSVPs start saving once the Google Sheet is connected.';
      return;
    }
    btn.disabled = true;
    status.textContent = 'Sending your RSVP...';
    var data = new URLSearchParams(new FormData(form));
    fetch(endpoint, { method: 'POST', mode: 'no-cors', body: data })
      .then(function () {
        form.reset();
        ifYes.hidden = false;
        status.textContent = attending.value === 'Yes'
          ? 'RSVP sent. We can\'t wait to celebrate with you!'
          : 'RSVP sent. We\'ll miss you, and thank you for letting us know.';
      })
      .catch(function () {
        status.textContent = 'Your RSVP didn\'t send. Check your connection and try again.';
      })
      .finally(function () { btn.disabled = false; });
  });
})();
