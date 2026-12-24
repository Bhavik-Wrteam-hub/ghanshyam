/* ==========================================================================
   THE PEOPLE: who runs the group, what buyers say, what is given back.
     leadership     one wide row per person. A portrait appears when the entry
                    has one (image: photo(...)); without it the name is enough.
     testimonials   one quote at a time, and the kinds of buyers underneath
     csr            four promises, shown on the island they are about
   Words: leadership, testimonials and csr in site-content.js.
   ========================================================================== */
(function () {
  'use strict';
  var GG = window.GG, h = GG.h, S = GG.stage;
  function all(root, q) { return Array.prototype.slice.call(root.querySelectorAll(q)); }

  /* ---- Leadership --------------------------------------------------------------- */
  GG.sections.leadership = {
    render: function (root, C) {
      var d = C.leadership;
      root.appendChild(h('div', { class: 'container' },
        GG.head(d, 'leadership-title'),
        h('ul', { class: 'team', role: 'list' }, d.people.map(function (raw) {
          var p = GG.deep(raw), photo = p.image && p.image.src;
          return h('li', { class: 'person' + (photo ? ' has-photo' : ''), 'data-sample': GG.hasS(raw) ? '' : null },
            photo ? h('div', { class: 'person__photo' }, GG.img(p.image, { sizes: '180px' })) : null,
            h('h3', { class: 'person__name', text: p.name }),
            h('div', { class: 'person__about' }, h('p', { class: 'person__role', text: p.role }), h('p', { text: p.text })));
        }))));
    }
  };

  /* ---- Testimonials ---------------------------------------------------------------- */
  GG.sections.testimonials = {
    render: function (root, C) {
      var t = C.testimonials, page = GG.page.company, of = ' ' + GG.txt((C.ui || {}).of || 'of') + ' ';
      /* the homepage shows every quote; a company's page only its own */
      var items = (GG.deep(t.items) || []).filter(function (q) { return !page || q.company === page.id; });
      if (!items.length) return false;
      var sample = GG.hasS(t.items) ? '' : null, cl = t.clients;
      root.appendChild(h('div', { class: 'container' },
        h('h2', { class: 'said__title', id: 'testimonials-title', text: t.title }),
        h('div', { class: 'said', 'aria-roledescription': 'carousel', 'aria-label': GG.txt(t.title) }, items.map(function (q, i) {
          var co = GG.company(q.company);
          return h('figure', { class: 'quote' + (i ? '' : ' is-on'), 'aria-roledescription': 'slide', 'aria-label': (i + 1) + of + items.length, 'aria-hidden': i ? 'true' : null, 'data-sample': sample },
            h('blockquote', null, h('p', null, q.quote.split(' ').map(function (w, k) { return [h('span', { class: 'qw', style: { '--i': k } }, w), ' ']; }))),
            h('figcaption', null,
              co ? h('img', { src: 'assets/img/land/' + co.id + '-480.webp', width: 480, height: 360, alt: '', loading: 'lazy', decoding: 'async' }) : null,
              h('div', null, h('strong', null, q.role), h('span', null, q.org), !page && co ? h('span', { class: 'quote__co', text: co.name }) : null)));
        })),
        items.length < 2 ? null : h('div', { class: 'said__move' },
          h('button', { class: 'arrow', type: 'button', 'data-dir': -1, 'aria-label': GG.txt(t.prevLabel) }, GG.icon('arrow-left')),
          h('button', { class: 'arrow', type: 'button', 'data-dir': 1, 'aria-label': GG.txt(t.nextLabel) }, GG.icon('arrow-right')),
          h('p', { class: 'said__count', 'aria-live': 'polite' }, '1' + of + items.length)),
        cl && (GG.deep(cl.items) || []).length ? h('div', { class: 'clients' },
          h('h3', { class: 'clients__title', text: cl.title }),
          h('ul', { class: 'clients__list', role: 'list', sample: cl.items }, GG.deep(cl.items).map(function (c) {
            return h('li', null, c.logo ? h('img', { src: c.logo, alt: c.name, loading: 'lazy' }) : [h('strong', null, c.name), c.place ? h('span', null, c.place) : null]);
          }))) : null));
    },
    init: function (root, C) {
      var qs = all(root, '.quote'), count = root.querySelector('.said__count'), stage = root.querySelector('.said'), i = 0, of = ' ' + GG.txt((C.ui || {}).of || 'of') + ' ';
      if (qs.length < 2) return;
      function go(n) {
        n = (n + qs.length) % qs.length; if (n === i) return;
        qs[i].classList.remove('is-on'); qs[i].setAttribute('aria-hidden', 'true'); i = n; qs[i].classList.add('is-on'); qs[i].removeAttribute('aria-hidden'); count.textContent = (i + 1) + of + qs.length;
      }
      all(root, '[data-dir]').forEach(function (b) { b.addEventListener('click', function () { go(i + Number(b.getAttribute('data-dir'))); }); });
      root.addEventListener('keydown', function (e) { if (!e.target.closest('.said__move')) return; if (e.key === 'ArrowRight') go(i + 1); if (e.key === 'ArrowLeft') go(i - 1); });
      var x0 = null; stage.addEventListener('pointerdown', function (e) { x0 = e.clientX; });
      addEventListener('pointerup', function (e) { if (x0 === null) return; var dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 50) go(i + (dx < 0 ? 1 : -1)); });
      addEventListener('pointercancel', function () { x0 = null; });
    }
  };

  /* ---- Responsibility ------------------------------------------------------------------ */
  GG.sections.csr = {
    render: function (root, C) {
      var d = C.csr;
      root.appendChild(h('div', { class: 'csr__win' }, h('div', { class: 'container' },
        h('div', { class: 'csr__head' }, GG.head(d, 'csr-title')),
        d.items.map(function (raw) {
          var it = GG.deep(raw);
          return h('article', { class: 'good', 'data-sample': GG.hasS(raw) ? '' : null }, h('div', { class: 'good__in' },
            h('p', { class: 'good__n' }, h('strong', { text: it.value }), h('span', { text: it.unit })),
            h('h3', { class: 'good__title', text: it.title }),
            h('p', { class: 'good__text', text: it.text })));
        }))));
    },
    init: function (root) {
      var win = root.querySelector('.csr__win'), head = root.querySelector('.csr__head'), goods = all(root, '.good');
      var looks = [
        /* the whole farm, its orchard, the settling ponds, the houses, the harvest */
        { i: 4, turn: 4, out: 7.4, side: 0, y: .9, el: 13, w: 17.5, mood: 'sunrise', col: [253, 243, 220] },
        { i: 4, turn: -16, out: 7.2, side: -2.3, y: 1.0, el: 13, w: 9.4, mood: 'sunrise', col: [253, 243, 220] },
        { i: 1, turn: -14, out: 7.0, side: -2.3, y: -.1, el: 30, w: 10.6, mood: 'noon', col: [228, 245, 244] },
        { i: 4, turn: 30, out: 5.0, side: -1.7, y: .55, el: 16, w: 7.2, mood: 'sunrise', col: [253, 243, 220] },
        { i: 4, turn: -6, out: 7.6, side: 1.6, y: .4, el: 20, w: 10.4, mood: 'dawn', col: [252, 234, 218] }
      ];
      var D = Math.PI / 180, blocks = [head].concat(goods).map(function (el) { return { el: el, inner: el.firstElementChild, o: -1 }; });
      /* on an upright screen each promise waits at the foot of the picture, then makes room for the next */
      function fade() {
        blocks.forEach(function (b, k) {
          var o = 1, on = k ? 0 : .13;   /* on: the title does not wait at the foot like the promises, so it stays until it reaches the land */
          if (S.portrait()) { var r = b.el.getBoundingClientRect(); o = Math.min(1 - S.smooth(.02 + on, .24 + on, 1 - r.bottom / S.H), S.smooth(.10, .34, 1 - r.top / S.H)); }
          if (Math.abs(o - b.o) > .004) { b.o = o; b.inner.style.opacity = o === 1 ? '' : o.toFixed(3); }
        });
      }
      S.window(win, { solid: true, scene: 'island', tone: function () { return 'light'; }, live: fade, stops: [head].concat(goods).map(function (el, k) {
        var l = looks[k % looks.length], a = l.i * 72 * D, side = l.side, az = (l.i === 4 ? -72 : l.i * 72) + l.turn;   /* -72: the short way round */
        return { el: el, a: .5, v: .5, hold: k ? .16 : .1, state: {
          shot: { az: az, el: l.el, w: l.w, h: l.w * .58, x: Math.sin(a) * l.out + Math.cos(a) * side, y: l.y, z: Math.cos(a) * l.out - Math.sin(a) * side, sx: .34, sy: -.05, hz: -Math.sin((l.el - 3) * D) + .04, hw: .13, sky: .24 },
          tall: S.horizon({ w: l.w * .82, h: l.w * .5, sx: 0, sy: .42, el: l.el + 3 }, .2), mood: l.mood, slide: S.ORDER.map(function (_, q) { return q === l.i ? 1.6 : 0; }), haze: .96, hazeTo: 68, hazeCol: l.col, hazeTall: .95, tone: 'light' } };
      }) });
    }
  };
})();
