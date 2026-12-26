/* ==========================================================================
   THE PLANT: the whole site at night, seen from above. Choose a place, on the
   land or in the list, and the camera flies to it. Scroll on and the sun comes
   up, with four numbers in the sky.
   Where each place is, and where the camera stands to see it, is in PLACES, in
   the same order as infrastructure.hotspots in site-content.js.
   ========================================================================== */
(function () {
  'use strict';
  var GG = window.GG, h = GG.h, S = GG.stage;
  function all(root, q) { return Array.prototype.slice.call(root.querySelectorAll(q)); }

  /* pin: out, side and height of the place. The rest is the camera, as in division.js */
  var PLACES = [
    { pin: [6.0, 2.45, .42], out: 4.8, side: 2.3, y: .35, turn: 18, el: 30, w: 6.4, h: 3.7 },
    { pin: [4.7, -1.9, 1.77], out: 4.7, side: -1.6, y: 1.2, turn: 10, el: 14, w: 5.2, h: 3.2 },
    { pin: [8.46, 3.0, .86], out: 8.5, side: 2.9, y: .5, turn: 14, el: 17, w: 6.0, h: 3.5 },
    { pin: [7.57, 4.48, 1.7], out: 7.7, side: 4.5, y: .95, turn: 34, el: 14, w: 4.4, h: 2.8 },
    { pin: [9.2, 1.08, .69], out: 9.0, side: 1.1, y: .4, turn: 4, el: 16, w: 4.2, h: 2.6 },
    { pin: [8.74, -.64, 1.38], out: 8.6, side: -.7, y: .7, turn: -10, el: 16, w: 5.6, h: 3.3 },
    { pin: [5.25, -.55, .34], out: 5.9, side: .2, y: .35, turn: 62, el: 24, w: 5.0, h: 3.0 }
  ];
  var WHOLE = { out: 6.9, side: .1, y: .4, turn: -8, el: 27, w: 15.4, h: 8.6 }, SUNRISE = { out: 7, side: 0, y: .8, turn: 10, el: 11, w: 18.5, h: 9.6 };
  var SEAT = { sx: .28, sy: -.14, hw: .14, sky: .22 }, SEAT_TALL = { sx: 0, sy: .34, sky: .2 };

  GG.sections.infrastructure = {
    render: function (root, C) {
      var d = C.infrastructure, places = GG.deep(d.hotspots) || [], stats = GG.deep(d.stats) || [], ui = C.ui || {};
      root.classList.add('is-dark');
      root.appendChild(h('div', { class: 'plant__win' },
        h('div', { class: 'plant__look' }, h('div', { class: 'plant__pin' },
          h('div', { class: 'plant__spots', 'aria-hidden': 'true' }, places.map(function (p, i) {
            return h('button', { class: 'spot', type: 'button', tabindex: '-1', 'data-i': i }, h('span', { class: 'spot__name', text: p.title }));
          })),
          h('div', { class: 'container plant__in' },
            GG.head(d, 'infrastructure-title'),
            h('div', { class: 'places' },
              h('p', { class: 'places__hint' }, h('span', { class: 'places__ask', text: d.mapHint }), h('button', { class: 'link places__all', type: 'button', text: ui.wholePlant || 'See the whole plant' })),
              h('ul', { class: 'places__list', role: 'list', sample: d.hotspots }, places.map(function (p, i) {
                return h('li', { class: 'place' }, h('button', { class: 'place__name', type: 'button', 'aria-expanded': 'false', 'aria-controls': 'place-' + i, text: p.title }), h('div', { class: 'place__more', id: 'place-' + i }, h('p', { text: p.text })));
              })))),
          h('dl', { class: 'plant__stats container', sample: d.stats }, stats.map(function (s, i) {
            return h('div', { class: 'plant__stat', style: { '--i': i } }, h('dt', { text: s.label }), h('dd', null, h('b', { 'data-to': s.value }, s.value), h('span', null, s.unit)));
          })))),
        h('i', { class: 'plant__dawn', 'aria-hidden': 'true' })));
    },

    init: function (root) {
      var i = S.ORDER.indexOf(GG.page && GG.page.company), win = root.querySelector('.plant__win'), pinned = root.querySelector('.plant__pin'), sunrise = root.querySelector('.plant__dawn'), words = root.querySelector('.plant__in');
      var spots = all(root, '.spot'), rows = all(root, '.place'), at = -1, w, risen = false, counted = false; if (i < 0) i = 0;
      var pins = PLACES.map(function (p) { var a = S.place(i, p.pin[0], p.pin[1], p.pin[2]); return [a.x, a.y, a.z]; }), seen = pins.map(function () { return {}; });

      function shot(o, seat) { return S.near(i, { out: o.out, side: o.side, y: o.y, turn: o.turn, shot: Object.assign({ el: o.el, w: o.w, h: o.h, hz: -Math.sin(o.el * Math.PI / 180) + .13 }, seat || SEAT) }); }
      function tall(o, k, seat) { return Object.assign({ w: o.w * k, h: o.h * .95 }, seat || SEAT_TALL); }
      function near(k) { var o = PLACES[k]; return Object.assign({}, S.world.SHOT, shot(o), S.portrait() ? tall(o, .74) : null); }

      /* ---- Choosing a place ------------------------------------------------------- */
      var fly = { from: null, last: null, t: 1, to: null, far: 0 };
      function pick(k) {
        if (k === at) return; at = k;
        fly.from = fly.last && Object.assign({}, fly.last); fly.t = GG.reduced() || !fly.from ? 1 : 0; fly.to = k >= 0 && S.world ? near(k) : null;
        if (fly.from && fly.to) fly.far = Math.min(1, Math.hypot(fly.from.x - fly.to.x, fly.from.z - fly.to.z) / 4);
        root.classList.toggle('is-near', k >= 0);
        rows.forEach(function (r, j) { r.classList.toggle('is-on', j === k); r.firstChild.setAttribute('aria-expanded', j === k ? 'true' : 'false'); });
        spots.forEach(function (s, j) { s.classList.toggle('is-on', j === k); });
        if (k >= 0 && S.portrait()) { var list = rows[k].parentNode; list.scrollTo({ left: rows[k].offsetLeft - 18, behavior: GG.reduced() ? 'auto' : 'smooth' }); }
      }
      rows.forEach(function (r, k) {
        r.firstChild.addEventListener('click', function () { pick(at === k ? -1 : k); });
        r.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') spots[k].classList.add('is-hot'); });
        r.addEventListener('pointerleave', function () { spots[k].classList.remove('is-hot'); });
      });
      /* on a phone some markers stand closer together than a finger is wide: a tap means the nearest one */
      function nearest(e, k) {
        var best = 1e9; spots.forEach(function (s, j) { if (s.classList.contains('is-out')) return; var r = s.getBoundingClientRect(), d = Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2); if (d < best) { best = d; k = j; } });
        return k;
      }
      spots.forEach(function (s, k) { s.addEventListener('click', function (e) { var n = nearest(e, k); pick(at === n ? -1 : n); }); });
      root.querySelector('.places__all').addEventListener('click', function () { var b = rows[Math.max(0, at)].firstChild; pick(-1); b.focus({ preventScroll: true }); });
      pinned.addEventListener('keydown', function (e) { if (e.key === 'Escape' && at >= 0) { var b = rows[at].firstChild; pick(-1); b.focus({ preventScroll: true }); } });

      /* ---- The names stand above the land, each on a line down to its place. A name never
         crosses another one's line: it takes the lowest shelf that is free. --------------- */
      var shelf = [], measured = null;
      function arrange() {
        var top = Math.min.apply(null, seen.map(function (p) { return p.y; })) - 40, done = [], half = S.W * .80;
        var order = seen.map(function (p, k) { return k; }).sort(function (a, b) { var A = seen[a].x, B = seen[b].x, fa = A > half, fb = B > half; return fa !== fb ? (fa ? 1 : -1) : fa ? A - B : B - A; });
        order.forEach(function (k) {
          var wide = spots[k].firstChild.offsetWidth + 12, x = seen[k].x, left = x > half, a = left ? x - wide : x - 8, b = left ? x + 8 : x + wide, r;
          for (r = 0; r < 7; r++) if (!done.some(function (d) { return (d.r === r && a < d.b && b > d.a) || (d.r > r && d.x > a && d.x < b) || (d.r < r && x > d.a && x < d.b); })) break;
          done.push({ r: r, a: a, b: b, x: x }); var was = shelf[k]; shelf[k] = { to: top - r * 38, y: was ? was.y : top - r * 38, left: left };
        });
        measured = seen.map(function (p) { return p.x; });
      }

      /* ---- The two pictures: the whole plant at night, and sunrise ------------------------- */
      var night = S.HOUR.night, dawn = S.HOUR.sunrise;
      w = S.window(win, {
        /* without 3D every place lies open under its name, so the names are words, not buttons */
        flat: function () { if (at >= 0) pick(-1); rows.forEach(function (r) { var b = r.firstChild; if (b.tagName === 'BUTTON') b.replaceWith(GG.h('span', { class: b.className, text: b.textContent })); }); },
        scene: 'island', tone: function () { return S.toneOf(w); },
        stops: [
          { el: win, a: 0, v: 0, hold: .55, state: { shot: shot(WHOLE), tall: tall(WHOLE, .84), mood: 'night', haze: .82, hazeTall: .94, hazeTo: 52, hazeCol: night.hazeCol, tone: 'dark', birds: 0 } },
          { el: sunrise, a: 0, v: 0, hold: .5, state: { shot: shot(SUNRISE, { sx: 0, sy: -.42, hw: .12, sky: .2 }), tall: S.horizon(Object.assign(tall(SUNRISE, .72, { sx: 0, sy: -.36 }), { el: SUNRISE.el }), .52), mood: 'sunrise', haze: 0, hazeTall: 0, hazeCol: dawn.hazeCol, tone: 'light' } }
        ],
        live: function (world, y, dt) {
          var k = world.want.shot, name, gone = (y - w.y) / S.H, a = 1 - S.smooth(.42, .78, gone), e;
          if (gone > .5 && at >= 0) pick(-1);
          if (fly.t < 1 || at >= 0) {   /* on the way, or standing at a place */
            fly.t = Math.min(1, fly.t + dt / 1.9); e = fly.t * fly.t * fly.t * (fly.t * (fly.t * 6 - 15) + 10);
            var to = at >= 0 ? near(at) : Object.assign({}, k), up = Math.sin(Math.PI * fly.t) * (at >= 0 ? fly.far : .3);
            for (name in to) k[name] = fly.from && fly.t < 1 ? S.lerp(fly.from[name], to[name], e) : to[name];
            k.w *= 1 + up * .42; k.h *= 1 + up * .42; k.el += up * 5;
          }
          fly.last = Object.assign({}, k);
          root.classList.toggle('is-dark', S.toneOf(w) === 'dark');
          words.style.opacity = a.toFixed(3); words.inert = a < .3; words.style.visibility = a < .01 ? 'hidden' : '';
          /* the numbers come up with the sun */
          var up2 = gone > 1.18; if (up2 !== risen) { risen = up2; root.classList.toggle('is-dawn', up2); if (up2 && !counted) { counted = true; all(root, '.plant__stat b').forEach(function (b, j) { setTimeout(function () { GG.countUp(b, b.getAttribute('data-to')); }, 120 * j); }); } }
          /* the pins, and the names above the land */
          var phone = S.portrait(), calm = fly.t >= 1 && at < 0 && gone > -.6 && gone < .6, off = pinned.getBoundingClientRect().top;
          pins.forEach(function (p, j) { world.spot(p, seen[j]); });
          if (calm && !phone && (!measured || seen.some(function (p, j) { return Math.abs(p.x - measured[j]) > 9; }))) arrange();
          spots.forEach(function (s, j) {
            var p = seen[j], n = shelf[j], on = p.front && p.x > (phone ? 10 : S.W * .36) && p.x < S.W - 10 && p.y > 70 && p.y < S.H * (phone ? .56 : .96);
            if (n) n.y = S.lerp(n.to, n.y, GG.reduced() ? 0 : Math.exp(-6 * dt));
            s.style.transform = 'translate(' + p.x.toFixed(1) + 'px,' + (p.y - off).toFixed(1) + 'px)'; s.classList.toggle('is-out', !on || a < .5);
            s.style.setProperty('--stem', (n && calm && !phone ? Math.max(30, p.y - n.y) : 58).toFixed(1) + 'px');
            s.classList.toggle('is-left', calm && n && !phone ? n.left : p.x > S.W * (phone ? .5 : .78));
          });
          root.classList.toggle('is-named', calm && !phone);
        }
      });
      S.tops.push(function () { measured = null; });
    }
  };
})();
