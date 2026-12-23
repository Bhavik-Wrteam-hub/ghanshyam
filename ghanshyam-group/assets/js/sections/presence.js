/* WHERE WE WORK, in two parts, one for each sentence of the title:
   - "Rooted in Kutch."            the district as a slab cut from the ground,
                                   with a post at each of the group's sites
   - "Supplying far beyond it."    a globe with a line to every market
   Words and places: presence in site-content.js. A new state or country gets
   its line on the globe if its name is in PLACES below; without that it still
   appears in the list. */
(function () {
  'use strict';
  var GG = window.GG, h = GG.h, S = GG.stage;

  /* a point inside each market: longitude, latitude */
  var PLACES = {
    'Gujarat': [72, 23], 'Rajasthan': [75.8, 26.9], 'Maharashtra': [72.9, 19.1], 'Madhya Pradesh': [77.4, 23.25], 'Uttar Pradesh': [80.9, 26.85], 'Haryana': [76.1, 29], 'Punjab': [75.85, 30.9], 'Karnataka': [77.6, 12.97], 'Tamil Nadu': [80.27, 13.08],
    'Andhra Pradesh': [80.6, 16.5], 'Telangana': [78.5, 17.4], 'Kerala': [76.3, 10], 'Goa': [74, 15.4], 'Odisha': [85.8, 20.3], 'Chhattisgarh': [81.6, 21.25], 'Jharkhand': [85.3, 23.35], 'West Bengal': [88.4, 22.6], 'Bihar': [85.1, 25.6], 'Uttarakhand': [78, 30.3], 'Himachal Pradesh': [77.2, 31.1], 'Delhi': [77.2, 28.6], 'Assam': [91.7, 26.1],
    'United Arab Emirates': [55.3, 25.2, 1], 'Saudi Arabia': [50.1, 26.4, 1], 'Oman': [58.4, 23.6, 1], 'Qatar': [51.5, 25.3, 1], 'Kenya': [39.67, -4.05, 1], 'Tanzania': [39.28, -6.8, 1],
    'Kuwait': [48, 29.4, 1], 'Bahrain': [50.6, 26.2, 1], 'Yemen': [45, 12.8, 1], 'Egypt': [32.3, 31.2, 1], 'Sudan': [37.2, 19.6, 1], 'Mozambique': [32.6, -25.9, 1], 'South Africa': [31, -29.9, 1], 'Madagascar': [49.4, -18.2, 1], 'Mauritius': [57.5, -20.2, 1], 'Sri Lanka': [79.9, 6.9, 1], 'Bangladesh': [91.8, 22.3, 1], 'Nepal': [85.3, 27.7], 'Thailand': [100.9, 13.1, 1], 'Vietnam': [106.8, 10.7, 1], 'Malaysia': [101.4, 3, 1], 'Singapore': [103.8, 1.3, 1], 'Indonesia': [106.9, -6.1, 1], 'Turkey': [27.1, 38.4, 1], 'Italy': [8.9, 44.4, 1], 'Spain': [-0.3, 39.4, 1], 'Germany': [10, 53.5, 1], 'Netherlands': [4.1, 52, 1], 'United Kingdom': [1.3, 52, 1]
  };

  /* the district, drawn plainly: salt to the north, the gulf to the south (not to scale) */
  var MAP = '<svg viewBox="0 0 800 600" aria-hidden="true" focusable="false"><defs>' +
    '<linearGradient id="mk-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FD0CF"/><stop offset="1" stop-color="#4FA8AF"/></linearGradient>' +
    '<linearGradient id="mk-land" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F7F1E4"/><stop offset="1" stop-color="#EBDDC2"/></linearGradient>' +
    '<pattern id="mk-salt" width="74" height="64" patternUnits="userSpaceOnUse"><path d="M0 18L22 6L50 14L74 4M22 6L26 36L8 50L0 46M26 36L54 40L50 14M54 40L74 34M54 40L48 64M8 50L14 64" fill="none" stroke="#C6D3D8" stroke-width="1.6"/></pattern></defs>' +
    '<rect width="800" height="600" fill="url(#mk-land)"/>' +
    '<path d="M0 0H800V92C700 112 600 84 500 100S300 126 200 104S60 92 0 112Z" fill="#FBFCFC"/><path d="M0 0H800V92C700 112 600 84 500 100S300 126 200 104S60 92 0 112Z" fill="url(#mk-salt)"/>' +
    '<path d="M0 484C120 464 220 514 330 500S520 454 600 424S720 344 800 314L800 600L0 600Z" fill="#D9C39A"/><path d="M0 470C120 450 220 500 330 486S520 440 600 410S720 330 800 300L800 600L0 600Z" fill="url(#mk-sea)"/>' +
    '<g fill="none" stroke="#C08F4A" stroke-width="5" stroke-linecap="round"><path d="M360 170C390 190 420 215 452 238"/><path d="M452 238C470 320 460 400 452 470"/><path d="M452 238C540 260 640 320 700 372"/><path d="M360 170C330 190 305 205 290 225"/><path d="M452 238C480 225 510 210 540 200"/><path d="M452 238C440 260 430 280 420 300"/><path d="M452 238C480 255 505 280 520 300"/></g>' +
    '</svg>';

  function list(title, count, items, from) {
    var arr = GG.deep(items) || [];
    return h('div', { class: 'reach' },
      h('h3', { class: 'reach__title' }, h('span', { text: title }), count ? h('span', { class: 'reach__count', text: count }) : null),
      h('ul', { class: 'reach__list', role: 'list', sample: items }, arr.map(function (t, i) { return h('li', { 'data-p': from + i, tabindex: PLACES[t] ? '0' : null }, t); })));
  }

  GG.sections.presence = {
    render: function (root, C) {
      var p = C.presence, sites = GG.deep(p.sites) || [], says = GG.sentences(p.title), states = GG.deep(p.states) || [];
      root.appendChild(h('div', { class: 'kutch section' }, h('div', { class: 'container kutch__in' },
        h('div', { class: 'kutch__text' },
          h('h2', { class: 'h2', id: 'presence-title', 'data-reveal': 'rise' }, says[0]),
          h('p', { class: 'lede', text: p.lede }),
          h('ul', { class: 'sites', role: 'list', sample: p.sites }, sites.map(function (s, i) {
            return h('li', { class: 'site' + (i ? '' : ' is-on') }, h('button', { type: 'button', 'data-i': i, 'aria-pressed': i ? 'false' : 'true' }, h('strong', { text: s.label }), h('span', { text: s.place })));
          }))),
        h('figure', { class: 'slab', role: 'img', 'aria-label': GG.txt(GG.deep(p.map).alt) },
          h('div', { class: 'slab__plate' },
            h('div', { class: 'slab__top', html: MAP }), h('span', { class: 'slab__edge slab__edge--f' }), h('span', { class: 'slab__edge slab__edge--l' }), h('span', { class: 'slab__edge slab__edge--r' }),
            sites.map(function (s, i) {
              return h('span', { class: 'post' + (i ? '' : ' is-on') + (s.company === 'port' ? ' post--port' : ''), 'data-i': i, style: { left: s.x + '%', top: s.y + '%', '--tint': GG.tint(s.company) } },
                h('span', { class: 'post__up' }, h('span', { class: 'post__name' }, s.label)));
            })))),
        GG.cut(23)));
      root.appendChild(h('div', { class: 'beyond', 'data-tone': 'dark' }, h('div', { class: 'container beyond__in' },
        h('h2', { class: 'h2', 'data-reveal': 'rise' }, says.slice(1).join(' ') || GG.txt(p.indiaTitle)),
        h('div', { class: 'beyond__lists' },
          list(p.indiaTitle, p.indiaCount, p.states, 0),
          list(p.exportTitle, p.exportCount, p.countries, states.length),
          p.exportNote ? h('p', { class: 'beyond__note', text: p.exportNote }) : null,
          h('div', { class: 'reach reach--ind' }, h('h3', { class: 'reach__title', text: p.industriesTitle }), h('p', { class: 'beyond__inds', text: p.industries.map(function (x) { return GG.txt(x.label); }).join(', ') + '.' }))),
        h('span', { class: 'beyond__here', 'aria-hidden': 'true' }), h('span', { class: 'beyond__there', 'aria-hidden': 'true' }))));
    },

    init: function (root, C) {
      var p = C.presence, names = (GG.deep(p.states) || []).concat(GG.deep(p.countries) || []);

      /* ---- Kutch: choosing a site raises its post ------------------------------------ */
      var rows = Array.prototype.slice.call(root.querySelectorAll('.site')), posts = Array.prototype.slice.call(root.querySelectorAll('.post'));
      function pick(i) {
        rows.forEach(function (r, k) { r.classList.toggle('is-on', k === i); r.firstChild.setAttribute('aria-pressed', String(k === i)); });
        posts.forEach(function (q, k) { q.classList.toggle('is-on', k === i); });
      }
      rows.forEach(function (r, i) { r.firstChild.addEventListener('click', function () { pick(i); }); r.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') pick(i); }); });
      posts.forEach(function (q, i) { q.addEventListener('pointerenter', function () { pick(i); }); });

      /* ---- the globe --------------------------------------------------------------------- */
      var win = root.querySelector('.beyond'), here = root.querySelector('.beyond__here'), there = root.querySelector('.beyond__there'), items = Array.prototype.slice.call(root.querySelectorAll('.reach [data-p]'));
      var known = [], index = {}; names.forEach(function (n, i) { if (PLACES[n]) { index[i] = known.length; known.push({ name: n, lon: PLACES[n][0], lat: PLACES[n][1], sea: PLACES[n][2] }); } });
      var hot = -1, out = {}, shown = 0, grab = null;
      GG.setText(here, C.facts.company.region);
      function light(el) {
        var i = el ? index[+el.getAttribute('data-p')] : -1; hot = i === undefined ? -1 : i;
        items.forEach(function (x) { x.classList.toggle('is-on', x === el); });
        var g = S.world && S.world.extra.globe; if (g) { g.hot.value = hot; if (hot >= 0) { g.want.lon = S.lerp(70, known[hot].lon, .55); g.want.lat = S.lerp(20, known[hot].lat, .5); } }
        there.textContent = hot >= 0 ? known[hot].name : '';
      }
      items.forEach(function (el) {
        el.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') light(el); });
        el.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') light(null); });
        el.addEventListener('click', function () { light(el); });
        el.addEventListener('focus', function () { light(el); }); el.addEventListener('blur', function () { light(null); });
      });
      win.addEventListener('pointerdown', function (e) { if (e.button || e.pointerType === 'touch' || e.target.closest('.beyond__lists, h2')) return; grab = { x: e.clientX, y: e.clientY, id: e.pointerId }; win.classList.add('is-held'); });
      addEventListener('pointermove', function (e) { var g = S.world && S.world.extra.globe; if (!grab || !g || e.pointerId !== grab.id) return; g.st.drag = true; g.turn(e.clientX - grab.x, e.clientY - grab.y); grab.x = e.clientX; grab.y = e.clientY; });
      function drop() { if (!grab) return; grab = null; win.classList.remove('is-held'); var g = S.world && S.world.extra.globe; if (g) g.st.drag = false; }
      addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
      function put(el, i, o, s) { s.spot(i, o.W, o.H, out); el.style.transform = 'translate(' + out.x.toFixed(1) + 'px,' + (out.y - o.a).toFixed(1) + 'px)'; el.style.opacity = (out.a * shown).toFixed(2); }
      S.window(win, {
        solid: true,
        scene: 'globe', tone: function () { return 'dark'; },
        open: function (world) { world.open('globe', known); },
        frame: function (o) {
          var s = o.scene, tall = S.portrait(); if (!s) return; shown = S.smooth(o.H * .8, o.H * .25, o.a);
          s.want.show = o.a < o.H * .62 ? 1 : 0; s.want.sx = tall ? 0 : .50; s.want.dist = tall ? 4.6 : 3.3;
          /* the globe stays with its section; on a phone it stands above the lists */
          s.want.sy = tall ? .56 - (o.a / o.H) * 2 : -.02;
          put(here, -1, o, s); if (hot >= 0) put(there, hot, o, s); else there.style.opacity = 0;
        }
      });
    }
  };
})();
