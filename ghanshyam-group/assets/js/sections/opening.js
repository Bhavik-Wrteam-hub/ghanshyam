/* THE OPENING: the first screen and the five companies.
   One 3D island stands behind all of it. The group's seal is its centre, and
   each company owns one fifth of the land. As the page scrolls, the camera
   walks once round the island and stops at each company, at its own hour of
   the day. The words come from groupHero, businesses and companies in
   site-content.js; the camera's stops are at the end of this file. */
(function () {
  'use strict';
  var GG = window.GG, h = GG.h, S = GG.stage;
  var parts = {};

  GG.sections.opening = {
    render: function (root, C) {
      var g = C.groupHero, cos = GG.companies(), kick = GG.txt(g.kicker).split(/\s*·\s*/);

      var tags = h('ul', { class: 'tags', role: 'list', 'aria-label': GG.txt(g.companyBar.label) }, cos.map(function (co, i) {
        return h('li', { class: 'tag', style: { '--tint': 'var(--tint-' + co.id + ')', '--i': i } },
          h('a', { href: co.page, 'data-i': i }, h('span', { class: 'tag__name', text: co.short }), h('span', { class: 'tag__line', text: co.tagline })));
      }));

      root.appendChild(h('section', { class: 'hero', id: 'top', 'aria-labelledby': 'hero-title' },
        h('div', { class: 'hero__pin' },
          h('div', { class: 'hero__head container' },
            h('h1', { class: 'hero__title', id: 'hero-title' }, GG.sentences(g.title).map(function (t, i) { return h('span', { class: 'hero__line' }, (i ? ' ' : '') + t); }))),
          tags,
          h('div', { class: 'hero__foot container' },
            h('div', { class: 'hero__text' },
              h('p', { class: 'hero__lede', text: g.text }),
              h('div', { class: 'hero__cta' },
                h('a', { class: 'btn', href: g.ctaPrimary.href, text: g.ctaPrimary.label }),
                h('a', { class: 'link', href: g.ctaSecondary.href, text: g.ctaSecondary.label }))),
            h('ul', { class: 'hero__proof', role: 'list' },
              kick.concat(g.proof).map(function (p) { return h('li', { text: p, sample: p.sample }); }))))));

      var b = C.businesses;
      root.appendChild(h('section', { class: 'worlds', id: 'businesses', 'aria-labelledby': 'businesses-title' },
        h('header', { class: 'worlds__intro' }, h('div', { class: 'worlds__pin container' },
          h('div', { class: 'section-head' },
            h('h2', { class: 'h2', id: 'businesses-title', 'data-reveal': 'rise' }, GG.lines(b.title)),
            h('p', { class: 'lede', text: b.lede })))),
        cos.map(function (co) {
          var made = co.keyProducts ? GG.deep(co.keyProducts) : GG.deep(C.silica.grades).map(function (x) { return x.name; });
          var name = GG.txt(co.name), short = GG.txt(co.short), first = name.replace(short, '').trim();
          return h('article', { class: 'world world--' + co.id, id: 'world-' + co.id, 'aria-labelledby': 'world-' + co.id + '-t' },
            h('div', { class: 'world__pin container' },
              h('div', { class: 'world__text' },
                h('h3', { class: 'world__name', id: 'world-' + co.id + '-t' }, h('span', { class: 'world__first' }, first + ' '), h('span', { class: 'world__short' }, short)),
                co.flagship ? h('p', { class: 'world__flag', text: b.flagship }) : null,
                h('p', { class: 'world__tag', text: co.tagline }),
                h('p', { class: 'world__sum', text: co.summary }),
                h('div', { class: 'world__rows' },
                  h('div', { class: 'world__made' }, h('h4', { text: b.productsLabel }), h('ul', { role: 'list', sample: co.keyProducts || C.silica.grades }, made.map(function (m) { return h('li', { text: m }); }))),
                  h('dl', { class: 'world__facts', sample: co.facts }, [[C.division.since, co.since]].concat(GG.deep(co.facts)).map(function (f) { return h('div', null, h('dt', { text: f[0] }), h('dd', { text: f[1] })); }))),
                h('div', { class: 'world__cta' },
                  h('a', { class: 'btn', href: co.page }, GG.txt(b.visit, { name: name })),
                  h('a', { class: 'link', href: '#contact', 'data-company': co.id, text: b.enquire }, h('span', { class: 'sr-only' }, ', ' + name))))));
        })));
    },

    init: function (root) {
      parts = { root: root, hero: root.querySelector('.hero'), pin: root.querySelector('.hero__pin'), title: root.querySelector('.hero__title'), tags: Array.prototype.slice.call(root.querySelectorAll('.tag')), links: Array.prototype.slice.call(root.querySelectorAll('.tag a')) };
      root.querySelectorAll('a[data-company]').forEach(function (a) {
        a.addEventListener('click', function () { document.dispatchEvent(new CustomEvent('gg:enquire', { detail: { company: a.getAttribute('data-company') } })); });
      });
      S.window(root, { scene: 'island', title: true, stops: stops(root), live: live, tone: tone, flat: function () { flat = true; seat(); } });
      S.tops.push(headline);
      S.words({ el: root.querySelector('.hero__foot'), pin: parts.pin, box: parts.hero });
      S.words({ el: root.querySelector('.worlds__intro .section-head'), pin: root.querySelector('.worlds__pin'), box: root.querySelector('.worlds__intro'), from: [.26, .4] });
      root.querySelectorAll('.world').forEach(function (w) { S.words({ el: w.querySelector('.world__text'), pin: w.querySelector('.world__pin'), box: w, from: [.56, .74] }); });
      /* the names stand on the land where there is room for flags; on an upright screen they
         stand under it, and on a low or narrow one, or without 3D, beside it, above the words */
      var tags = root.querySelector('.tags'), foot = root.querySelector('.hero__foot'), text = foot.querySelector('.hero__text');
      var upright = matchMedia('(max-aspect-ratio: 82/100)'), tight = matchMedia('(max-width: 999px), (max-height: 599px)'), flat = false;
      function seat() { if (upright.matches) foot.insertBefore(tags, foot.firstChild); else if (tight.matches || flat) text.insertBefore(tags, text.firstChild); else parts.pin.insertBefore(tags, foot); }
      upright.addEventListener('change', seat); tight.addEventListener('change', seat); seat();
      S.onresize = headline; S.onready = headline;
      handle();
    }
  };

  function headline() { S.sky(parts.title, parts.hero, Array.prototype.slice.call(parts.title.querySelectorAll('.hero__line')), '#0a2730', '#0c4d43'); }

  /* ---- Every picture: the names over the land, the slice under the pointer, the spin --- */
  var spot = {}, drag = null, spin = 0, push = 0, over = -1, wide = null, seen = 0;
  function live(world, y, dt) {
    var k = world.want, H = S.H, out = S.smooth(0, .62, y / H);
    k.titleShift = -(y * .62) / H; k.titleFade = 1 - S.smooth(.05, .72, y / H);
    /* spin: by hand on the first screen, back to the front as soon as the page moves on */
    if (!drag) { spin += push * dt * 60; push *= Math.exp(-dt * 2.6); if (Math.abs(push) < .002) push = 0; }
    if (y > 8 && !drag) { push = 0; var home = Math.round(spin / 360) * 360; spin = S.lerp(spin, home, 1 - Math.exp(-dt * 5)); if (Math.abs(spin - home) < .05) spin = 0; }
    k.spin = spin * (1 - out);
    /* the slice under the pointer rises */
    var hot = S.opened && y < H * .4 ? over : -1;
    if (hot >= 0) { k.lift[hot] += .42 * (1 - out); k.hot[hot] = 1; }
    if (wide === null) wide = matchMedia('(min-width: 1000px) and (min-height: 600px)');
    seen = S.playing ? 0 : Math.min(1, seen + dt * 1.6);
    var show = wide.matches && !S.portrait() && S.opened, a = show ? seen * (1 - S.smooth(.02, .26, y / H)) : 0;
    parts.tags.forEach(function (t, i) {
      if (!wide.matches || S.portrait()) { if (t.style.transform) { t.style.transform = ''; t.style.opacity = ''; } return; }
      world.anchor(i, spot, 0); t.style.transform = 'translate(' + spot.x.toFixed(1) + 'px,' + spot.y.toFixed(1) + 'px)'; t.style.opacity = a.toFixed(3); t.classList.toggle('is-hot', hot === i); t.style.visibility = a > .02 ? 'visible' : 'hidden';
    });
    /* what the menu stands on */
    S.tone = tone();
  }
  function tone() { return S.toneOf(S.windows[0]); }

  function handle() {
    var pin = parts.pin, x0 = 0, moved = 0;
    pin.addEventListener('pointermove', function (e) {
      if (drag && drag.id === e.pointerId) {
        var dx = e.clientX - drag.x; drag.x = e.clientX; moved += Math.abs(dx); spin += dx * -.22; push = push * .6 + dx * -.22 * .4; if (moved > 6) pin.classList.add('is-drag'); return;
      }
      if (e.pointerType !== 'mouse' || !S.world) return;
      var link = e.target.closest('a'), i = link && link.hasAttribute('data-i') ? +link.getAttribute('data-i') : e.target.closest('a,button,.hero__text') ? -1 : S.world.pick(e.clientX, e.clientY);
      over = i; pin.classList.toggle('is-over', i >= 0);
    });
    pin.addEventListener('pointerleave', function () { if (!drag) { over = -1; pin.classList.remove('is-over'); } });
    pin.addEventListener('pointerdown', function (e) { if (!S.world || e.button || e.target.closest('a,button')) return; drag = { id: e.pointerId, x: e.clientX }; x0 = e.clientX; moved = 0; push = 0; });
    function up(e) {
      if (!drag || drag.id !== e.pointerId) return; drag = null; setTimeout(function () { pin.classList.remove('is-drag'); }, 0);
      if (e.type === 'pointerup' && moved < 7 && S.opened && window.scrollY < S.H * .4) { var i = S.world.pick(e.clientX, e.clientY); if (i >= 0) parts.links[i].click(); }
    }
    addEventListener('pointerup', up); addEventListener('pointercancel', up);
    parts.links.forEach(function (a, i) {
      a.addEventListener('focus', function () { over = i; }); a.addEventListener('blur', function () { over = -1; });
    });
  }

  /* ---- The camera's stops ------------------------------------------------------------------
     shot: az (degrees round the island), el (degrees above it), w and h (what must fit in the
     picture), sx and sy (where it sits: -1 to 1), hz hw sky (the horizon). tall: phones. */
  function stops(root) {
    var q = function (s) { return root.querySelector(s); };
    /* Phones: the island fills the room between the title and the five names, whatever the
       screen, and the sky begins where the land ends. .64 is its height by its width. */
    function upright() {
      var y0 = q('.hero').getBoundingClientRect().top, a = q('.hero__title').getBoundingClientRect().bottom - y0, b = q('.tags').getBoundingClientRect().top - y0;
      var high = Math.min(.64 * innerWidth, Math.max(120, (b - a) * 1.02)), mid = (a + b) / 2;
      return S.horizon({ w: 21.2 * .64 * innerWidth / high, h: 14, y: 1, el: 27, sx: 0, sy: 1 - 2 * (mid - high * .1) / S.H }, (mid - high / 2) / S.H);
    }
    /* Wide screens: the tips of the crystals touch the title and the island stands whole under
       it and between the words, on a low laptop screen as on a large one. It is 1.41 times as
       wide as it is high. */
    function across() {
      var t = q('.hero__title'), W = innerWidth, a = t.getBoundingClientRect().bottom - q('.hero').getBoundingClientRect().top - parseFloat(getComputedStyle(t).fontSize) * .3, b = S.H * .992;
      var end = q('.hero__proof').getBoundingClientRect(), l = q('.hero__text').getBoundingClientRect().right + 10, r = (end.width ? end.left : W) - 10;
      var high = Math.min(.41 * W, Math.max(200, b - a), Math.max(160, (r - l) / 1.41)), mid = (a + b) / 2, half = high * .705, x = Math.max(l + half, Math.min(r - half, W * .5275));
      return S.horizon({ az: -2, el: 22, w: 34 * .41 * W / high, h: 14, y: 1.6, sx: x / W * 2 - 1, sy: 1 - 2 * (mid - high * .125) / S.H, hw: .14 }, (mid - high / 2) / S.H, .54);
    }
    var hero = { shot: across, tall: upright, mood: 'dawn', title: 1, hazeTall: .84, hazeUp: 43, hazeCol: [250, 243, 238] };
    var flower = { shot: { az: 0, el: 63, w: 38, h: 27, y: 0, sx: .37, sy: 0, hz: -.86, hw: .1, sky: .5 }, tall: { w: 25, h: 20, sx: 0, sy: -.30 }, mood: 'morning', slide: 1.5, haze: .0, hazeTall: 0 };
    var list = [
      { el: q('.hero'), a: 0, v: 0, hold: .04, state: hero },
      { el: q('.worlds__intro'), a: 0, v: 0, hold: .35, state: flower }
    ];
    var looks = [
      { mood: 'morning', haze: .9, hazeCol: [240, 243, 243], tone: 'light', tip: 5.9, s: { out: 7.6, side: .2, y: .55, turn: 5, shot: { el: 13, w: 16.2, h: 9.4, sx: .33, sy: -.10, hz: -.09, hw: .12, sky: .22 } } },
      { mood: 'noon', haze: .9, hazeCol: [230, 246, 245], tone: 'light', tip: 5.6, s: { out: 7.8, side: .1, y: .75, turn: -4, shot: { el: 13, w: 16.4, h: 9.6, sx: .33, sy: -.10, hz: -.09, hw: .12, sky: .22 } } },
      { mood: 'sunset', haze: .86, hazeCol: [74, 38, 92], tone: 'dark', tip: 4.1, s: { out: 7.2, side: .3, y: 1.9, turn: 4, shot: { el: 10, w: 17, h: 10.6, sx: .33, sy: -.06, hz: -.06, hw: .12, sky: .22 } } },
      { mood: 'night', haze: .9, hazeCol: [7, 27, 40], tone: 'dark', tip: 4.4, s: { out: 7.4, side: .2, y: 1.4, turn: -5, shot: { el: 13, w: 16.8, h: 10.2, sx: .33, sy: -.08, hz: -.10, hw: .12, sky: .2 } } },
      { mood: 'sunrise', haze: .9, hazeCol: [253, 243, 220], tone: 'light', tip: 5.2, s: { out: 7.6, side: 0, y: .9, turn: 5, shot: { el: 13, w: 16.4, h: 9.6, sx: .33, sy: -.10, hz: -.09, hw: .12, sky: .22 } } }
    ];
    looks.forEach(function (l, i) {
      var shot = S.near(i, l.s), w = q('#world-' + S.ORDER[i]), tall = function () { return S.above(w.querySelector('.world__text'), w.querySelector('.world__pin'), { out: l.s.out, y: l.s.y, el: 17, w: 12.8, slide: 2.1, tip: l.tip }); };
      list.push({ el: w, a: 0, v: .12, hold: function () { return S.portrait() ? .76 : .62; }, state: { shot: shot, tall: tall, mood: l.mood, slide: S.slot(i, 2.1), haze: l.haze, hazeTall: .94, hazeCol: l.hazeCol, tone: l.tone } });
    });
    return list;
  }
})();
