/* ==========================================================================
   A COMPANY'S OWN PAGE (silica-sand.html, kaolin.html, minerals.html,
   processors.html, farm-house.html).
   Every company page is built from the same sections, filled from that
   company's entry under THE FIVE BUSINESSES in site-content.js. The page's
   <body data-company="kaolin"> says which company it is.
     dland       the piece of the 3D world behind the first screen and the overview
     dhero       the first screen: the name in the sky, the company's land in front
     dlocal      the slim bar with links to the page's sections
     doverview   about the company
     dabout      its film and three things to know
     dproducts   its products, on the sides of a turning block of ground
     process     how it's made: a walk over the land, one stop per step
     dapps       the industries it supplies
     dothers     the group's other four companies
   Where the camera stands is set in LAND, right below.
   ========================================================================== */
(function () {
  'use strict';
  var GG = window.GG, h = GG.h, S = GG.stage;
  function all(root, q) { return Array.prototype.slice.call(root.querySelectorAll(q)); }
  function company() { return GG.page && GG.page.company; }
  function place(c) { return S.ORDER.indexOf(c.id); }

  /* ---- The camera ------------------------------------------------------------------
     A spot on the land: out (away from the middle of the island), side (to the right),
     y (up). turn and el: from where we look at it, in degrees. w and h: what must fit
     in the picture. pin: the spot a step of the process is about.
     mood: dawn, morning, noon, sunset, night or sunrise. ------------------------------ */
  var LAND = GG.LAND = {
    silica: {
      mood: 'morning',
      over: [{ out: 7.2, side: .1, y: .4, turn: 6, el: 20, w: 15.4, h: 8.6, tip: 2.2 }, { out: 6.6, side: .4, y: .5, turn: -14, el: 17, w: 13.4, h: 7.6, tip: 1.7 }],
      tour: [
        { pin: [4.05, 2.35, .31], out: 6.0, side: 1.7, y: .7, turn: -6, el: 17, w: 7.0, h: 4.0, mood: 'sunrise' },
        { pin: [4.35, -2.6, 1.02], out: 5.0, side: -1.7, y: .7, turn: -14, el: 18, w: 5.6, h: 3.4, mood: 'morning' },
        { pin: [4.7, -1.9, 1.77], out: 4.7, side: -1.5, y: 1.35, turn: 12, el: 12, w: 3.9, h: 2.4, mood: 'morning' },
        { pin: [8.46, 3.0, .86], out: 8.6, side: 2.9, y: .5, turn: 14, el: 16, w: 5.2, h: 3.0, mood: 'noon' },
        { pin: [7.57, 4.48, 1.7], out: 7.7, side: 4.2, y: .95, turn: 22, el: 14, w: 4.0, h: 2.6, mood: 'noon' },
        { pin: [9.2, 1.08, .69], out: 9.1, side: 1.1, y: .32, turn: 4, el: 15, w: 3.2, h: 2.0, mood: 'sunset' },
        { pin: [5.02, -.31, .78], out: 7.0, side: .1, y: .4, turn: 4, el: 17, w: 13.6, h: 7.6, mood: 'night' }
      ]
    },
    kaolin: {
      mood: 'noon', ink: '#0a2730', foot: '#0c5560',
      hero: { out: 7.0, side: 0, y: .7, turn: -7, el: 15, w: 21, h: 10.4, reach: 0.25, top: 3.68, low: 8.87 },
      over: [{ out: 7.0, side: 0, y: .7, turn: 8, el: 14, w: 15, h: 8.6, tip: 1.7 }, { out: 7.2, side: .7, y: .3, turn: 16, el: 17, w: 9.4, h: 5.4, tip: 1.9 }],
      tour: [
        { pin: [4.6, 2.0, 1.77], out: 5.2, side: 1.9, y: .85, turn: -12, el: 16, w: 7.2, h: 4.2, mood: 'morning' },
        { pin: [7.6, -2.4, .14], out: 7.0, side: -2.0, y: .1, turn: 14, el: 23, w: 7.0, h: 4.0, mood: 'noon' },
        { pin: [3.95, .1, .87], out: 4.2, side: .1, y: .62, turn: -4, el: 13, w: 4.6, h: 2.7, mood: 'sunset' },
        { pin: [4.6, -.45, .05], out: 6.8, side: -.2, y: .5, turn: 18, el: 14, w: 13, h: 7.4, mood: 'night' }
      ]
    },
    minerals: {
      mood: 'sunset', ink: '#fff4ea', foot: '#ffd9c4',
      hero: { out: 6.9, side: 0, y: 1.2, turn: -7, el: 13, w: 21, h: 11.4, reach: 0.553, top: 9.18, low: 9.87 },
      over: [{ out: 7.0, side: .1, y: 1.8, turn: 8, el: 11, w: 15.4, h: 9.6, tip: 4.1 }, { out: 6.4, side: .3, y: 1.9, turn: 24, el: 11, w: 11.4, h: 7.2, tip: 3.9 }],
      tour: [
        { pin: [5.5, -.6, 2.08], out: 5.6, side: .1, y: 1.7, turn: -14, el: 9, w: 9.0, h: 5.6, mood: 'morning' },
        { pin: [9.0, -.55, .4], out: 8.4, side: -.5, y: .35, turn: 8, el: 17, w: 5.8, h: 3.3, mood: 'noon' },
        { pin: [7.62, .62, .55], out: 7.8, side: -.2, y: .55, turn: -22, el: 13, w: 4.4, h: 2.7, mood: 'sunset' },
        { pin: [8.02, 1.35, .3], out: 7.0, side: .1, y: 1.6, turn: 14, el: 11, w: 13.4, h: 8.6, mood: 'night' }
      ]
    },
    processors: {
      mood: 'night', ink: '#eaf4f8', foot: '#5d9ab8',
      hero: { out: 7.0, side: 0, y: 1.0, turn: -7, el: 13, w: 21, h: 11.0, reach: 0.276, top: 5.37, low: 9.36 },
      over: [{ out: 7.0, side: .1, y: 1.3, turn: 8, el: 13, w: 15, h: 9.0, tip: 2.6 }, { out: 6.8, side: .4, y: .9, turn: 22, el: 13, w: 11, h: 6.6, tip: 2.9 }],
      tour: [
        { pin: [5.65, -3.4, 1.14], out: 6.5, side: -2.8, y: .85, turn: -20, el: 14, w: 7.0, h: 4.2, mood: 'morning' },
        { pin: [7.75, 1.35, 1.35], out: 7.6, side: -.1, y: .65, turn: 6, el: 14, w: 7.0, h: 4.0, mood: 'noon' },
        { pin: [5.35, 2.95, 2.78], out: 5.9, side: 2.5, y: 1.4, turn: 20, el: 11, w: 6.4, h: 4.2, mood: 'sunset' },
        { pin: [8.6, 1.05, .25], out: 7.2, side: .2, y: .9, turn: 10, el: 14, w: 12.4, h: 7.4, mood: 'night' }
      ]
    },
    farm: {
      mood: 'sunrise', ink: '#123a2e', foot: '#3f6b2e',
      hero: { out: 7.0, side: 0, y: .8, turn: -7, el: 15, w: 21, h: 10.4, reach: 0.285, top: 4.62, low: 9.09 },
      over: [{ out: 7.0, side: 0, y: .8, turn: 8, el: 14, w: 15, h: 8.6, tip: 2.5 }, { out: 6.8, side: -.4, y: .6, turn: 20, el: 14, w: 11, h: 6.4, tip: 2.4 }],
      tour: [
        { pin: [7.55, -2.9, .4], out: 7.1, side: -2.4, y: .55, turn: 10, el: 14, w: 7.0, h: 4.0, mood: 'sunrise' },
        { pin: [7.75, 2.75, .08], out: 6.9, side: 2.4, y: .25, turn: -12, el: 21, w: 7.0, h: 4.0, mood: 'noon' },
        { pin: [7.6, .6, .24], out: 7.2, side: .1, y: .45, turn: -16, el: 14, w: 5.6, h: 3.3, mood: 'sunset' },
        { pin: [5.3, .2, .04], out: 7.0, side: .1, y: .7, turn: 8, el: 14, w: 12.6, h: 7.2, mood: 'sunrise' }
      ]
    }
  };
  /* where the land sits in the picture: under the name, beside the words, above them on phones */
  var SEAT = {
    hero: { sx: .02, sy: -.17, hz: -.10, hw: .12, sky: .2 }, heroTall: { w: 12.7, h: 9, sx: 0, el: 18 },
    side: { sx: .34, sy: -.10, hw: .12, sky: .22 }, sideTall: { sx: 0, sy: .46 }, tourTall: { sx: 0, sy: .25 }
  };
  function shot(i, o, seat) { return S.near(i, { out: o.out, side: o.side, y: o.y, turn: o.turn, shot: Object.assign({ el: o.el, w: o.w, h: o.h, hz: -Math.sin(o.el * Math.PI / 180) + .13 }, seat) }); }
  /* The first screen: the land keeps its place against the name, so a low laptop screen or a
     small phone shows the same picture smaller and never hides more of the letters.
     reach: how far the land stands into the name, in letter sizes. top and low: its highest
     and lowest point, measured from where the camera looks. BROAD: its width. */
  var BROAD = 12.03;
  function room(hero) {
    var box = function (q) { return hero.querySelector(q).getBoundingClientRect(); }, y0 = hero.getBoundingClientRect().top, W = innerWidth, facts = box('.dhero__facts');
    return { name: box('.dhero__title').bottom - y0, em: parseFloat(getComputedStyle(hero.querySelector('.dhero__title')).fontSize), foot: box('.dhero__foot').top - y0, l: box('.dhero__text').right + 10, r: (facts.width ? facts.left : W) - 10 };
  }
  /* wide: between the words on the left and the facts on the right; .98: a little salt in front */
  function across(i, o, hero) {
    var m = room(hero), W = innerWidth, H = S.H, y = m.name - o.reach * m.em;
    var w = Math.max(o.w, W * (o.top + o.low) / 2 / (H * .98 - y), W * BROAD / Math.max(200, m.r - m.l)), half = W * BROAD / w / 2, x = Math.max(m.l + half, Math.min(m.r - half, W * .51));
    return shot(i, Object.assign({}, o, { w: w }), Object.assign({}, SEAT.hero, { sx: x / W * 2 - 1, sy: 1 - 2 * y / H - o.top * W / H / w }));
  }
  /* upright: between the name and the words. The camera stands a little higher here */
  function upright(o, hero) {
    var m = room(hero), W = innerWidth, H = S.H, y = m.name - o.reach * .65 * m.em, top = o.top + .35, low = o.low - .17;
    var w = Math.max(SEAT.heroTall.w, W * (top + low) / 2 / Math.max(90, m.foot - 8 - y));
    return S.horizon(Object.assign({}, SEAT.heroTall, { w: w, sy: 1 - 2 * y / H - top * W / H / w }), Math.max(.27, (m.name + m.em * .1) / H));
  }
  function tall(o, wide, seat) { return S.horizon(Object.assign({ w: o.w * (wide || .84), h: o.h * .95, el: o.el }, seat || SEAT.sideTall), .2); }
  function hour(m) { return S.HOUR[m]; }

  /* A company's facts, after the year it began */
  function facts(c, D, cls) { return GG.factList([[D.since, c.since]].concat(GG.deep(c.facts) || []), cls, GG.hasS(c.facts) || GG.fmt(c.since).sample ? { __sample: true, value: '' } : null); }

  /* ==========================================================================
     THE FIRST SCREEN AND THE OVERVIEW: one window on the company's land
     ========================================================================== */
  GG.sections.dhero = {
    render: function (root, C) {
      var c = company(), D = C.division; if (!c) return false;
      var name = GG.txt(c.name), short = GG.txt(c.short), first = name.replace(short, '').trim(), hero = c.hero || {};
      root.appendChild(h('div', { class: 'dhero__pin' },
        h('div', { class: 'dhero__head container' },
          h('div', { class: 'dhero__row' },
            h('p', { class: 'dhero__first', 'aria-hidden': 'true' }, first),
            h('nav', { class: 'crumbs', 'aria-label': GG.txt(D.breadcrumb) }, h('ol', { role: 'list' },
              h('li', null, h('a', { href: 'index.html', text: D.home })),
              h('li', null, h('a', { href: 'index.html#businesses', text: D.businesses })),
              h('li', { class: 'sr-only', 'aria-current': 'page', text: c.short })))),
          h('h1', { class: 'dhero__title', id: 'dhero-title', 'aria-label': name }, h('span', { class: 'dhero__word' }, short))),
        h('div', { class: 'dhero__foot container' },
          h('div', { class: 'dhero__text' },
            h('p', { class: 'dhero__tag', text: hero.title || c.tagline }),
            h('p', { class: 'dhero__lede', text: hero.text || c.summary }),
            h('div', { class: 'dhero__cta' },
              h('a', { class: 'btn', href: '#contact', text: c.cta.label }),
              h('a', { class: 'link', href: '#products', text: D.productsCta }))),
          facts(c, D, 'dhero__facts'))));
    },
    init: function (root) { GG.fitWord(root.querySelector('.dhero__title'), root.querySelector('.dhero__word')); }
  };
  /* a name as wide as the screen allows: the letters are measured once, CSS does the rest */
  GG.fitWord = function (title, word) {
    var words = [].concat(word);
    function fit() {   /* of several words, the widest one counts */
      var w = Math.max.apply(null, words.map(function (el) { el.style.fontSize = '100px'; var x = el.getBoundingClientRect().width / 100; el.style.fontSize = ''; return x; }));
      title.style.setProperty('--em', w.toFixed(3)); if (S.world) S.measure();
    }
    fit(); if (document.fonts && document.fonts.load) { var c = getComputedStyle(title); document.fonts.load(c.fontWeight + ' 100px "Mona Sans"').then(fit, fit); document.fonts.ready.then(fit); }
  };

  GG.sections.doverview = {
    render: function (root, C) {
      var c = company(); if (!c || !c.overview) return false;
      var o = c.overview, D = C.division, intro = root.getAttribute('data-variant') === 'intro';
      root.appendChild(h('div', { class: 'dov__pin container' }, h('div', { class: 'dov__text' },
        intro ? h('nav', { class: 'crumbs', 'aria-label': GG.txt(D.breadcrumb) }, h('ol', { role: 'list' },
          h('li', null, h('a', { href: 'index.html', text: D.home })), h('li', null, h('a', { href: 'index.html#businesses', text: D.businesses })), h('li', { 'aria-current': 'page', text: c.short }))) : null,
        h('h2', { class: 'h2 dov__title', id: 'overview-title', text: o.title }),
        h('div', { class: 'dov__body', sample: o.body }, (GG.deep(o.body) || []).map(function (p) { return h('p', { text: p }); })),
        intro ? facts(c, D, 'dov__facts') : null)));
    }
  };

  GG.sections.dland = {
    init: function (root) {
      var c = company(); if (!c) return;
      var i = place(c), L = LAND[c.id], hero = root.querySelector('.dhero'), over = root.querySelector('.doverview'), pin = root.querySelector('.dhero__pin'), text = root.querySelector('.dov__text');
      var stops = [], hr = hour(L.mood), spin = { a: 0, v: 0, drag: null }, win, after = root.classList.contains('land--after');
      function journey() { return after && document.documentElement.classList.contains('has-journey'); }
      /* after the sand pour: the heap of the 3D plant stands exactly where the poured heap stood, then the camera steps back */
      if (after) stops.push({ el: root, a: 0, v: 0, hold: .34, when: journey, state: { shot: GG.pourShot, mood: L.mood, tone: hr.tone, hazeCol: hr.hazeCol, birds: 0 } });
      if (hero) stops.push({ el: hero, a: 0, v: 0, hold: .04, state: { shot: function () { return across(i, L.hero, hero); }, tall: function () { return upright(L.hero, hero); }, mood: L.mood, title: 1, tone: hr.tone, hazeCol: hr.hazeCol } });
      L.over.forEach(function (o, k) {
        stops.push({ el: over, a: k, v: k ? 1 : (hero || after ? .1 : 0), hold: k ? 0 : .35, state: { shot: shot(i, o, SEAT.side), tall: function () { return S.above(text, text.parentNode, { out: o.out, y: o.y, el: o.el, w: o.w * .8, tip: o.tip, sink: k ? .8 : 1 }); }, mood: L.mood, haze: .9, hazeTall: .95, hazeCol: hr.hazeCol, tone: hr.tone } });
      });
      if (hr.tone === 'dark') root.classList.add('is-dark');
      if (hero) S.words({ el: pin, pin: pin, box: hero, first: root.querySelector('.dhero__foot') });   /* the words and the shade behind them */
      if (text) S.words({ el: text.parentNode, pin: text.parentNode, box: over, first: text });
      win = S.window(root, {
        scene: 'island', title: true, stops: stops, tone: function () { return S.toneOf(win); },
        hidden: function (y) { return journey() && y < win.y; },   /* the pour still covers it */
        live: function (world, y, dt) {
          var k = world.want, H = S.H, out = S.smooth(0, .7, y / H);
          if (after) k.title = 0;
          k.titleShift = -(y * .62) / H; k.titleFade = 1 - S.smooth(.05, .72, y / H);
          /* round the land by hand; it swings back as soon as the page moves on */
          if (!spin.drag) { spin.a += spin.v * dt * 60; spin.v *= Math.exp(-dt * 2.4); if (Math.abs(spin.v) < .002) spin.v = 0; if (y > 8) { spin.v = 0; var home = Math.round(spin.a / 360) * 360; spin.a = S.lerp(spin.a, home, 1 - Math.exp(-dt * 5)); } }
          if (hero) k.shot.az += spin.a * (1 - out);
          if (text) {   /* the words arrive with the land beside them, and leave before the next section */
            var b = over.getBoundingClientRect(), a = GG.reduced() ? 1 : S.smooth(.62, .12, b.top / H);
            text.style.opacity = a.toFixed(3); text.style.transform = 'translateY(' + ((1 - a) * 46).toFixed(1) + 'px)';
          }
        }
      });
      if (!hero) return;
      var title = root.querySelector('.dhero__title'), word = root.querySelector('.dhero__word');
      function draw() { S.sky(title, hero, [word], L.ink, L.foot); }
      S.tops.push(draw); S.onresize = draw; S.onready = draw;
      pin.addEventListener('pointerdown', function (e) { if (!S.world || e.button || e.target.closest('a,button')) return; spin.drag = { id: e.pointerId, x: e.clientX }; spin.v = 0; });
      pin.addEventListener('pointermove', function (e) { var d = spin.drag; if (!d || d.id !== e.pointerId) return; var dx = e.clientX - d.x; d.x = e.clientX; spin.a += dx * -.24; spin.v = spin.v * .6 + dx * -.24 * .4; pin.classList.add('is-drag'); });
      function up(e) { if (spin.drag && spin.drag.id === e.pointerId) { spin.drag = null; pin.classList.remove('is-drag'); } }
      addEventListener('pointerup', up); addEventListener('pointercancel', up);
    }
  };

  /* ==========================================================================
     THE PAGE'S OWN BAR: it takes the menu's place while you read down the page
     ========================================================================== */
  GG.sections.dlocal = {
    render: function (root, C) {
      var c = company(); if (!c) return false;
      var D = C.division, links = all(document, 'main [data-local]').map(function (el) { var k = el.getAttribute('data-local'); return D.local[k] ? { id: el.id, label: D.local[k] } : null; }).filter(Boolean);
      if (!links.length) return false;
      root.setAttribute('aria-label', GG.txt(D.localLabel));
      root.appendChild(h('div', { class: 'container dlocal__in' },
        h('a', { class: 'dlocal__name', href: '#main', text: c.name }),
        h('ul', { class: 'dlocal__links', role: 'list' }, links.map(function (l) { return h('li', null, h('a', { href: '#' + l.id, text: l.label })); })),
        h('a', { class: 'dlocal__cta', href: '#contact', text: c.cta.label })));
    },
    init: function (root) {
      var header = document.querySelector('.site-header'), links = all(root, '.dlocal__links a'), marks = links.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); }), now = -1, tick = false, journey = document.querySelector('.pour');   /* nothing covers the sand pour */
      function look() {
        tick = false;
        var show = header.classList.contains('is-away') && window.scrollY > (journey && document.documentElement.classList.contains('has-journey') ? journey.offsetHeight - innerHeight * 1.2 : innerHeight * .9); root.classList.toggle('is-on', show); root.inert = !show;
        var k = -1, line = innerHeight * .42; marks.forEach(function (m, j) { var b = m && m.getBoundingClientRect(); if (b && b.top <= line && b.bottom > line) k = j; });
        if (k === now) return; now = k;
        links.forEach(function (a, j) { if (j === k) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
      }
      function ask() { if (!tick) { tick = true; requestAnimationFrame(look); } }
      new MutationObserver(ask).observe(header, { attributes: true, attributeFilter: ['class'] });
      addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); look();
    }
  };

  /* ==========================================================================
     THE FILM, AND THREE THINGS TO KNOW
     ========================================================================== */
  GG.sections.dabout = {
    render: function (root, C) {
      var c = company(), pts = c && c.overview && GG.deep(c.overview.points); if (!c || !(pts && pts.length || c.film)) return false;
      root.appendChild(h('div', { class: 'dabout__in' },
        c.film ? h('figure', { class: 'dabout__film', role: 'img', 'aria-label': GG.txt(c.film.alt) }, GG.loop(GG.deep(c.film))) : null,
        pts && pts.length ? h('div', { class: 'dabout__text' }, facts(c, C.division, 'dabout__facts'),   /* only seen where the first screen has no room for them */
          h('ul', { class: 'dabout__points', role: 'list', sample: c.overview.points }, pts.map(function (p) {
            return h('li', null, h('h3', { class: 'h3', text: p.title }), h('p', { text: p.text }));
          }))) : null));
    },
    init: function (root) { GG.playLoops(root); }
  };

  /* ==========================================================================
     A TURNING BLOCK: one picture on every side, standing on the five beds of rock.
     GG.prism(pictures) makes it; .turn(k) brings side k to the front, and k may lie
     between two sides.
     ========================================================================== */
  GG.prism = function (pictures, sizes) {
    var n = pictures.length, step = 360 / n, rad = Math.PI / n, corner = [];
    for (var i = 0; i < n; i++) { var a = (i * step + step / 2) * Math.PI / 180; corner.push((50 + 50 * Math.sin(a)).toFixed(2) + '% ' + (50 + 50 * Math.cos(a)).toFixed(2) + '%'); }
    var faces = pictures.map(function (p, k) {
      return h('div', { class: 'prism__face', style: { '--a': (k * step).toFixed(3) + 'deg' } }, p && p.src ? GG.img(p, { sizes: sizes || '(max-width: 900px) 78vw, 560px', cls: 'prism__photo' }) : h('span', { class: 'prism__photo prism__photo--none' }), h('span', { class: 'prism__beds' }), h('span', { class: 'prism__shade' }));
    });
    var turn = h('div', { class: 'prism__turn' }, faces, h('div', { class: 'prism__top', style: { 'clip-path': 'polygon(' + corner.join(',') + ')' } }));
    var el = h('div', { class: 'prism', style: { '--n': n, '--in': (.5 / Math.tan(rad)).toFixed(4), '--out': (.5 / Math.sin(rad)).toFixed(4) } }, turn, h('div', { class: 'prism__shadow' }));
    var shown = null;
    el.turn = function (k) {
      if (k === shown) return; shown = k; turn.style.setProperty('--turn', (-k * step).toFixed(2) + 'deg');
      faces.forEach(function (f, j) {
        var d = (((j - k) * step) % 360 + 540) % 360 - 180, c = Math.cos(d * Math.PI / 180);
        f.style.setProperty('--dark', Math.min(.78, Math.max(0, (1 - c) * (d > 0 ? .8 : .45))).toFixed(3)); f.classList.toggle('is-front', Math.abs(d) < step / 2); f.style.visibility = c < -.2 ? 'hidden' : 'visible';
      });
    };
    el.turn(0); el.sides = n; return el;
  };
  /* turned by hand: done(steps) says how many sides it went */
  GG.prismDrag = function (el, get, set, done) {
    var d = null;
    el.addEventListener('pointerdown', function (e) { if (e.button) return; d = { id: e.pointerId, x: e.clientX, k: get(), moved: 0 }; });
    addEventListener('pointermove', function (e) { if (!d || d.id !== e.pointerId) return; d.moved = e.clientX - d.x; if (Math.abs(d.moved) > 5) { el.classList.add('is-drag'); set(d.k - d.moved / (el.clientWidth * .8)); } });
    function up(e) { if (!d || d.id !== e.pointerId) return; var m = d.moved, w = el.clientWidth; d = null; el.classList.remove('is-drag'); if (Math.abs(m) > 5) done(Math.abs(m) > w * .14 ? (m < 0 ? Math.max(1, Math.round(-m / (w * .8))) : Math.min(-1, Math.round(-m / (w * .8)))) : 0); }
    addEventListener('pointerup', up); addEventListener('pointercancel', up);
  };

  /* ---- The harvest months, for farm produce ------------------------------------------- */
  function season(months, D) {
    var names = D.months || [], label = GG.txt(D.season);
    return h('div', { class: 'season' },
      h('p', { class: 'season__label' }, label, h('span', { class: 'sr-only' }, ': ' + months.map(function (m) { return names[m - 1]; }).join(', '))),
      h('ol', { class: 'season__months', role: 'list', 'aria-hidden': 'true' }, names.map(function (n, k) { return h('li', { class: months.indexOf(k + 1) >= 0 ? 'is-on' : null }, n.slice(0, 3)); })));
  }

  GG.sections.dproducts = {
    render: function (root, C) {
      var c = company(); if (!c || !c.products) return false;
      var D = C.division, p = c.products, items = GG.deep(p.items) || [], sample = GG.hasS(p.items) ? '' : null;
      root.appendChild(h('div', { class: 'container' }, GG.head(p, 'products-title'),
        h('div', { class: 'goods' },
          h('div', { class: 'goods__stage' }, GG.prism(items.map(function (it) { return it.image; }))),
          h('ul', { class: 'goods__list', role: 'list' }, items.map(function (it, i) {
            var name = GG.txt(it.name);
            return h('li', { class: 'good' + (i ? '' : ' is-on'), 'data-sample': sample },
              h('h3', { class: 'good__name', text: it.name }), it.spec ? h('p', { class: 'good__spec', text: it.spec }) : null,
              h('p', { class: 'good__text', text: it.text }), it.season ? season(it.season, D) : null,
              h('a', { class: 'link', href: '#contact', 'data-enquire': c.id, 'data-product': name }, h('span', { text: D.enquire }), h('span', { class: 'sr-only' }, ': ' + name)));
          })))));
      root.appendChild(GG.cut(23 + place(c)));
    },
    init: function (root) {
      GG.wireEnquire(root);
      var prism = root.querySelector('.prism'), rows = all(root, '.good'), n = rows.length, k = 0, hold = null, tick = false;
      function soft(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
      function where() {   /* which product is level with the block, and how far to the next one */
        var line = innerHeight * (matchMedia('(max-width: 900px)').matches ? .74 : .5), mid = rows.map(function (r) { var b = r.getBoundingClientRect(); return b.top + b.height / 2; }), i = 0;
        while (i < n - 1 && mid[i + 1] <= line) i++;
        if (mid[0] >= line) return 0; if (i === n - 1) return n - 1; return i + soft((line - mid[i]) / (mid[i + 1] - mid[i]));
      }
      function draw() {
        tick = false; if (hold === null) k = where(); var i = Math.round(k); prism.turn(GG.reduced() ? i : k);
        rows.forEach(function (r, j) { r.classList.toggle('is-on', j === ((i % n) + n) % n); });
      }
      function ask() { if (!tick) { tick = true; requestAnimationFrame(draw); } }
      addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); draw();
      GG.prismDrag(prism, function () { return k; }, function (x) { hold = k = x; draw(); }, function (d) {
        var to = Math.min(n - 1, Math.max(0, Math.round(where()) + d)); hold = null;
        var b = rows[to].getBoundingClientRect(), line = innerHeight * (matchMedia('(max-width: 900px)').matches ? .74 : .5);
        window.scrollBy({ top: b.top + b.height / 2 - line, behavior: GG.reduced() ? 'auto' : 'smooth' }); ask();
      });
    }
  };

  /* ==========================================================================
     HOW IT'S MADE: a walk over the company's own land. Each step has a numbered
     flag on the ground, and the day goes by while you walk.
     The silica page has its own steps (process in site-content.js).
     ========================================================================== */
  GG.sections.dprocess = GG.sections.process = {
    render: function (root, C) {
      var c = company(), own = root.getAttribute('data-section') === 'dprocess', p = own ? c && c.process : C.process; if (!c || !p) return false;
      var steps = GG.deep(p.steps) || [], n = steps.length, of = ' ' + GG.txt((C.ui || {}).of || 'of') + ' ';
      root.classList.add('tour'); root.style.setProperty('--n', n);
      root.appendChild(h('div', { class: 'tour__win' },
        steps.map(function (s, i) { return h('i', { class: 'tour__at', 'aria-hidden': 'true', style: { '--i': i } }); }),
        h('div', { class: 'tour__pin' },
          h('div', { class: 'tour__flags', 'aria-hidden': 'true' }, steps.map(function (s, i) {
            return h('button', { class: 'flag', type: 'button', tabindex: '-1', 'data-i': i }, h('span', { class: 'flag__name' }, h('b', null, i + 1), h('span', null, s.title)));
          })),
          h('div', { class: 'tour__in container' },
            GG.head(p, 'process-title', { cls: 'tour__head' }),
            h('ol', { class: 'tour__steps', role: 'list', sample: p.steps }, steps.map(function (s, i) {
              var m = s.media;
              return h('li', { class: 'tstep' },
                m ? h('div', { class: 'tstep__media' }, m.video ? GG.loop(m) : GG.img(m, { sizes: '240px', alt: '' })) : null,
                h('div', { class: 'tstep__text' }, h('p', { class: 'tstep__n' }, GG.txt(C.process.stepLabel) + ' ' + (i + 1) + of + n), h('h3', { class: 'tstep__name', text: s.title }), h('p', { text: s.text })));
            }))))));
    },
    init: function (root) {
      var c = company(), i = place(c), L = LAND[c.id], win = root.querySelector('.tour__win'), marks = all(root, '.tour__at'), steps = all(root, '.tstep'), flags = all(root, '.flag'), pins = [], spot = {}, now = -2, w;
      GG.playLoops(root);
      var tour = L.tour.slice(0, steps.length), wide = L.over[0], first = tour[0];
      var stops = [{ el: win, a: 0, v: 0, hold: .12, state: { shot: shot(i, wide, SEAT.side), tall: tall(wide, .8, SEAT.tourTall), mood: first.mood, haze: .86, hazeTall: .95, hazeCol: hour(first.mood).hazeCol, tone: hour(first.mood).tone } }];
      tour.forEach(function (t, k) {
        var hr = hour(t.mood), a = S.place(i, t.pin[0], t.pin[1], t.pin[2]); pins.push([a.x, a.y, a.z]);
        stops.push({ el: marks[k], a: 0, v: .5, hold: .30, state: { shot: shot(i, t, SEAT.side), tall: tall(t, .74, SEAT.tourTall), mood: t.mood, haze: .86, hazeTo: 56, hazeTall: .95, hazeCol: hr.hazeCol, tone: hr.tone, birds: t.w > 10 } });
      });
      S.words({ el: root.querySelector('.tour__in'), pin: root.querySelector('.tour__pin'), box: win });
      w = S.window(win, {
        scene: 'island', stops: stops, tone: function () { return S.toneOf(w); },
        live: function (world) {
          var k = Math.round(w.at) - 1; if (GG.reduced() && !S.portrait()) k = Math.max(0, k);   /* on phones the title makes room for the first step, so it needs its own turn */
          if (k !== now) { now = k; steps.forEach(function (s, j) { s.classList.toggle('is-on', j === k); }); flags.forEach(function (f, j) { f.classList.toggle('is-on', j === k); }); root.classList.toggle('is-in', k >= 0); }
          root.classList.toggle('is-dark', S.toneOf(w) === 'dark');
          var tallNow = S.portrait(), off = flags[0] ? flags[0].parentNode.getBoundingClientRect().top : 0;
          pins.forEach(function (p, j) {
            world.spot(p, spot); var x = spot.x, y = spot.y, ok = spot.front && x > (tallNow ? 14 : S.W * .40) && x < S.W - 14 && y > 96 && y < S.H * (tallNow ? .56 : .94);
            var f = flags[j]; f.style.transform = 'translate(' + x.toFixed(1) + 'px,' + (y - off).toFixed(1) + 'px)'; f.classList.toggle('is-out', !ok); f.classList.toggle('is-left', x > S.W * .74);
          });
        }
      });
      flags.forEach(function (f, k) { f.addEventListener('click', function () { window.scrollTo({ top: marks[k].getBoundingClientRect().top + scrollY - S.H * .36, behavior: GG.reduced() ? 'auto' : 'smooth' }); }); });
    }
  };

  /* ==========================================================================
     THE INDUSTRIES IT SUPPLIES
     ========================================================================== */
  GG.sections.dapps = {
    render: function (root, C) {
      var c = company(), ind = c && GG.deep(c.industries); if (!ind) return false;
      root.classList.add('apps');
      root.appendChild(h('div', { class: 'container' }, GG.head(c.industries, 'industries-title'), GG.cores(ind.items)));
    },
    init: function (root) { GG.coresRise(root, root.querySelector('.cores')); }
  };

  /* ==========================================================================
     THE GROUP'S OTHER COMPANIES
     ========================================================================== */
  GG.sections.dothers = {
    render: function (root, C) {
      var c = company(), O = C.division.others; if (!c) return false;
      root.appendChild(h('div', { class: 'container' },
        h('div', { class: 'others__top' }, GG.head(O, 'others-title'), h('a', { class: 'link', href: 'index.html', text: O.back })),
        h('ul', { class: 'others', role: 'list' }, GG.companies().filter(function (x) { return x.id !== c.id; }).map(function (x) {
          return h('li', null, h('a', { class: 'other', href: x.page },
            h('img', { class: 'other__land', src: 'assets/img/land/' + x.id + '-960.webp', srcset: 'assets/img/land/' + x.id + '-480.webp 480w, assets/img/land/' + x.id + '-960.webp 960w', sizes: '(max-width: 700px) 84vw, 25vw', width: 960, height: 720, alt: '', loading: 'lazy', decoding: 'async' }),
            h('span', { class: 'other__name', text: x.name }), h('span', { class: 'other__tag', text: x.tagline }), h('span', { class: 'other__since', sample: x.since, text: GG.txt(C.division.since) + ' ' + GG.txt(x.since) })));
        }))));
      root.appendChild(GG.cut(41));
    }
  };
})();
