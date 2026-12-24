/* OUR JOURNEY: every year is a layer of sand in one glass column. As the page
   scrolls, the sand pours and the column fills, from 1996 to today.
   - Each year is an ordinary block of text, so it also reads without the 3D.
   - The year a company began says so, shows its piece of the island and links
     to its page.
   - On phones the story opens with the founding years; one button shows all.
   Words: journey in site-content.js. The column: tools/world/src/column.js. */
(function () {
  'use strict';
  var GG = window.GG, h = GG.h, S = GG.stage;
  /* one layer of sand per year: its colour comes from what that year was about */
  var SAND = ['#d9a698', '#f3efe4', '#ead7b4', '#f6f2e8', '#a9b8bd', '#c98f86', '#efe4c9', '#7d5b34', '#f7f4ec', '#d8c08a', '#e9eef0', '#0f7a58'];
  var DEEP = [.62, .70, .55, .60, .66, .50, .58, .62, .72, .50, .56, .34];

  function yearOf(v) { return parseInt(GG.txt(v), 10); }
  function linear(c) { return c <= .04045 ? c / 12.92 : Math.pow((c + .055) / 1.055, 2.4); }

  function row(ms, j, total) {
    var co = GG.company(ms.company), year = parseInt(ms.year, 10), isNew = !!co && yearOf(co.since) === year;
    var count = GG.companies().filter(function (c) { return yearOf(c.since) <= year; }).length;
    return h('li', { class: 'year' + (isNew ? ' is-new' : ''), 'data-year': ms.year },
      h('h3', { class: 'year__n' }, ms.year),
      h('h4', { class: 'year__title' }, ms.title),
      h('p', { class: 'year__text' }, ms.text),
      ms.theme && !isNew ? h('p', { class: 'year__theme', text: ms.theme }) : null,
      isNew ? h('div', { class: 'year__new' },
        h('img', { src: 'assets/img/land/' + co.id + '-480.webp', width: 480, height: 360, alt: '', loading: 'lazy', decoding: 'async' }),
        h('div', null,
          h('p', { class: 'year__co' }, h('span', { text: j.newCompany }), h('strong', { text: co.name })),
          h('p', { class: 'year__count', text: GG.txt(j.growthCount, { count: String(count), total: String(total) }) }),
          h('a', { class: 'link', href: co.page }, GG.txt(j.visit, { name: GG.txt(co.short) })))) : null);
  }

  GG.sections.journey = {
    render: function (root, C) {
      var j = C.journey, total = GG.companies().length, t = j.today;
      var list = (GG.deep(j.milestones) || []).map(function (m) { return { year: GG.txt(m.year), company: m.company, title: GG.txt(m.title), text: GG.txt(m.text), theme: m.theme ? GG.txt(m.theme) : '' }; });
      root.appendChild(h('div', { class: 'journey__win' },
        h('div', { class: 'container' },
          h('div', { class: 'journey__head' }, GG.head(j, 'journey-title')),
          h('div', { class: 'years is-short', id: 'years' },
            h('ol', { class: 'years__list', role: 'list', sample: j.milestones }, list.map(function (ms) { return row(ms, j, total); })),
            h('button', { class: 'btn btn--light years__more', type: 'button', 'aria-expanded': 'false', 'aria-controls': 'years', 'data-more': GG.txt(j.showAll, { count: String(list.length) }), 'data-less': GG.txt(j.showLess) }, GG.txt(j.showAll, { count: String(list.length) }))),
          t ? h('div', { class: 'year year--now' },
            h('p', { class: 'year__n', text: t.label }),
            h('h3', { class: 'year__title', text: t.title }),
            h('p', { class: 'year__text', text: t.text }),
            h('ul', { class: 'year__cos', role: 'list' }, GG.companies().map(function (co) { return h('li', null, h('a', { href: co.page, text: co.short })); }))) : null),
        h('div', { class: 'ticks', 'aria-hidden': 'true' }, list.map(function (ms) { return h('span', { class: 'tick' }, ms.year); }).concat(t ? h('span', { class: 'tick', text: t.label }) : []))));
      var a = j.achievements;
      if (a) root.appendChild(h('div', { class: 'awards section' }, h('div', { class: 'container' },
        h('h3', { class: 'h2', text: a.title }),
        h('ul', { class: 'awards__list', role: 'list', sample: a.items }, (GG.deep(a.items) || []).map(function (it) {
          return h('li', { class: 'award' }, h('p', { class: 'award__year', text: it.year }), h('h4', { class: 'award__title', text: it.title }), h('p', { class: 'award__text', text: it.text }));
        })))));
    },

    init: function (root) {
      var win = root.querySelector('.journey__win'), years = Array.prototype.slice.call(root.querySelectorAll('.year')), ticks = Array.prototype.slice.call(root.querySelectorAll('.tick')), wrap = root.querySelector('.years');
      var more = root.querySelector('.years__more'), n = years.length, at = [], out = {};

      more.addEventListener('click', function () {
        var open = wrap.classList.toggle('is-short') === false;
        more.setAttribute('aria-expanded', String(open)); more.textContent = more.getAttribute(open ? 'data-less' : 'data-more');
        if (!open) more.scrollIntoView({ block: 'center' });
        S.measure();
      });

      /* where on the page each year stands; hidden years are poured on the way to the next */
      S.tops.push(function () {
        at = []; years.forEach(function (el, i) { if (el.offsetParent === null) return; var r = el.getBoundingClientRect(); at.push({ i: i, y: r.top + window.scrollY + Math.min(r.height * .5, S.H * .34) }); });
      });

      S.window(win, {
        solid: true,   /* its words scroll, so the header stands on its own ground */
        scene: 'column', tone: function () { return 'dark'; },
        open: function (world) {
          world.open('column', years.map(function (_, i) { var c = SAND[i % SAND.length]; return { color: [1, 3, 5].map(function (k) { return linear(parseInt(c.slice(k, k + 2), 16) / 255); }), h: DEEP[i % DEEP.length] }; }));
        },
        frame: function (o) {
          var s = o.scene; if (!s || !at.length) return;
          var mid = o.y + o.H * .60, k = 0; while (k < at.length - 1 && mid >= at[k + 1].y) k++;
          var a = at[k], b = at[k + 1], t;
          if (mid < a.y) t = S.lerp(0, a.i + .86, S.clamp(1 - (a.y - mid) / (o.H * .9), 0, 1));
          else if (b) t = S.lerp(a.i + .86, b.i + .86, S.clamp((mid - a.y) / (b.y - a.y), 0, 1));
          else t = n;
          if (b && b.i === n - 1 || !b) t = Math.min(n, t + .14 * S.clamp((mid - at[at.length - 2].y) / (at[at.length - 1].y - at[at.length - 2].y), 0, 1));
          var last = at[at.length - 1], tall = S.portrait(), wide = S.smooth(last.y - o.H * .42, last.y + o.H * .02, mid);
          s.want.t = t; s.want.sx = tall ? S.lerp(.66, .64, wide) : S.lerp(.40, .46, wide); s.want.w = tall ? 7.8 : Math.max(5.6, o.W / 230); s.want.wide = wide; s.want.turn = (mid - at[0].y) / o.H * 26;
          var now = Math.min(n - 1, Math.floor(t + .001));
          for (var i = 0; i < n; i++) {
            s.spot(i, 1, o.W, o.H, out); var on = out.full > .5 && out.y > 60 && out.y < o.H - 20 && (!tall || wide > .5);
            ticks[i].style.transform = 'translate(' + (out.x + (tall ? 6 : 14)).toFixed(1) + 'px,' + (out.y - Math.max(0, o.a)).toFixed(1) + 'px)'; ticks[i].classList.toggle('is-on', on); ticks[i].classList.toggle('is-now', i === now);
          }
          if (this.now !== now) { this.now = now; years.forEach(function (y, i) { y.classList.toggle('is-now', i === now); }); }
        }
      });
    }
  };
})();
