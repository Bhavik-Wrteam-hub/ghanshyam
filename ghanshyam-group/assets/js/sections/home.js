/* ==========================================================================
   THE HOMEPAGE'S OWN SECTIONS (index.html): the group, not one company.
     about       how it began, the founder's line, the excavator film
     range       every product as a block cut from the ground, on one long belt
     apps        the industries each company supplies, standing on drill cores
     strength    who does what, quarry to customer, shown on the island;
                 then the group in numbers
     values      vision, mission and values
   Words: site-content.js (about, range, apps, strength, values) and THE FIVE
   BUSINESSES, so nothing is written twice.
   ========================================================================== */
(function () {
  'use strict';
  var GG = window.GG, h = GG.h, S = GG.stage;
  function all(root, q) { return Array.prototype.slice.call(root.querySelectorAll(q)); }

  /* ==========================================================================
     ABOUT
     ========================================================================== */
  GG.sections.about = {
    render: function (root, C) {
      var a = C.about, q = GG.deep(a.quote) || {}, film = a.film ? GG.deep(a.film) : null;
      root.appendChild(h('div', { class: 'container about__in' },
        h('h2', { class: 'about__title', id: 'about-title', 'data-reveal': 'rise' }, GG.lines(a.title)),
        film
          ? h('figure', { class: 'about__film', role: 'img', 'aria-label': GG.txt(film.alt), sample: a.film },
              GG.loop({ video: film.base + '-large.mp4', poster: film.base + '.webp' }))
          : h('figure', { class: 'about__film' }, GG.img(a.image, { sizes: '(max-width: 900px) 100vw, 640px' })),
        h('div', { class: 'about__text' },
          h('p', { class: 'about__lede', text: a.lede }),
          a.body.map(function (p) { return h('p', { text: p }); })),
        q.text ? h('figure', { class: 'about__quote', sample: a.quote },
          h('blockquote', null, h('p', { 'data-reveal': 'rise' }, q.text)),
          h('figcaption', null, h('strong', { text: q.name }), h('span', { text: q.role }))) : null));
    },
    init: function (root) { GG.playLoops(root); }
  };

  /* ==========================================================================
     PRODUCTS: one belt, five companies. Every block has real depth: the whole
     belt shares one viewpoint, so its sides turn as it passes.
     ========================================================================== */
  function block(co, it, r) {
    var name = GG.txt(it.name), has = it.image && it.image.src;
    var img = has ? GG.img(it.image, { alt: '', sizes: '320px' }) : null;
    var cube = h('a', { class: 'block__cube', href: GG.productsHref(co), tabindex: '-1', 'aria-hidden': 'true', draggable: 'false' },
      h('span', { class: 'block__front' }, img),
      h('span', { class: 'block__side block__side--l' }), h('span', { class: 'block__side block__side--r' }), h('span', { class: 'block__top' }));
    /* the sides are cut from the same picture as the front */
    if (img) {
      img.setAttribute('draggable', 'false');
      var dress = function () { cube.style.setProperty('--photo', 'url("' + (img.currentSrc || img.src) + '")'); };
      if (img.complete && img.naturalWidth) dress(); else img.addEventListener('load', dress);
    }
    return h('li', { class: 'block' }, cube,
      h('div', { class: 'block__text' },
        h('h4', { class: 'block__name', text: it.name }),
        it.spec ? h('p', { class: 'block__spec', text: it.spec }) : null,
        h('p', { class: 'block__about', text: it.text }),
        h('a', { class: 'link', href: '#contact', 'data-enquire': co.id, 'data-product': name }, h('span', { text: r.enquire }), h('span', { class: 'sr-only' }, ': ' + name))));
  }

  GG.sections.range = {
    render: function (root, C) {
      var r = C.range, cos = GG.companies();
      root.appendChild(h('div', { class: 'container range__head' },
        GG.head(r, 'range-title'),
        h('div', { class: 'range__bar' },
          h('ul', { class: 'picks', role: 'list', 'aria-label': GG.txt(r.tabsLabel) }, cos.map(function (co, i) {
            return h('li', null, h('button', { class: 'pick', type: 'button', 'data-i': i, 'aria-current': i ? null : 'true' }, GG.txt(co.short)));
          })),
          h('div', { class: 'arrows' },
            h('button', { class: 'arrow', type: 'button', 'data-dir': -1, 'aria-label': GG.txt((C.ui || {}).back || 'Back') }, GG.icon('arrow-left')),
            h('button', { class: 'arrow', type: 'button', 'data-dir': 1, 'aria-label': GG.txt((C.ui || {}).forward || 'Forward') }, GG.icon('arrow-right'))))));
      root.appendChild(h('div', { class: 'belt', 'data-swipe': '', role: 'group', 'aria-labelledby': 'range-title' },
        h('ul', { class: 'belt__row', role: 'list' }, cos.map(function (co, i) {
          var p = GG.products(co);
          return h('li', { class: 'belt__group', style: { '--bed': 'var(--bed-' + (i + 1) + ')' } },
            h('div', { class: 'belt__sign' },
              h('h3', { class: 'belt__co', text: co.name }),
              h('p', { class: 'belt__tag', text: co.tagline }),
              h('a', { class: 'link', href: GG.productsHref(co) }, GG.txt(r.viewAll, { name: GG.txt(co.short) }))),
            h('ul', { class: 'belt__items', role: 'list', sample: p.src }, p.items.map(function (it) { return block(co, it, r); })));
        }))));
    },
    init: function (root) {
      var belt = root.querySelector('.belt'), groups = all(root, '.belt__group'), picks = all(root, '.pick'), arrows = all(root, '.arrow'), row = root.querySelector('.belt__row');
      function smoothly() { return GG.reduced() ? 'auto' : 'smooth'; }
      function start(i) { return groups[i].offsetLeft - parseFloat(getComputedStyle(row).paddingLeft); }
      picks.forEach(function (b, i) { b.addEventListener('click', function () { belt.scrollTo({ left: start(i), behavior: smoothly() }); }); });
      arrows.forEach(function (b) { b.addEventListener('click', function () { belt.scrollBy({ left: Number(b.getAttribute('data-dir')) * Math.min(belt.clientWidth * 0.72, 1100), behavior: smoothly() }); }); });
      var tick = false;
      function mark() {
        tick = false; var x = belt.scrollLeft, end = belt.scrollWidth - belt.clientWidth, cur = 0;
        groups.forEach(function (g, i) { if (g.offsetLeft - belt.clientWidth * 0.4 <= x) cur = i; });
        if (x >= end - 4 && end > 0) cur = groups.length - 1;
        picks.forEach(function (b, i) { if (i === cur) { if (!b.hasAttribute('aria-current')) { b.setAttribute('aria-current', 'true'); var ul = b.closest('.picks'); if (ul.scrollWidth > ul.clientWidth) ul.scrollTo({ left: b.offsetLeft - ul.clientWidth / 2 + b.offsetWidth / 2, behavior: smoothly() }); } } else b.removeAttribute('aria-current'); });
        arrows[0].disabled = x < 4; arrows[1].disabled = x > end - 4;
      }
      belt.addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(mark); } }, { passive: true });
      addEventListener('resize', mark); mark();
      /* a mouse can pull the belt; touch and trackpads already scroll it */
      var hold = null;
      belt.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse' || e.button) return; hold = { x: e.clientX, at: belt.scrollLeft, id: e.pointerId, far: 0, v: 0, t: e.timeStamp }; });
      addEventListener('pointermove', function (e) {
        if (!hold || e.pointerId !== hold.id) return;
        var dx = e.clientX - hold.x; hold.far = Math.max(hold.far, Math.abs(dx));
        if (hold.far > 5) { belt.classList.add('is-held'); belt.scrollLeft = hold.at - dx; }
      });
      function drop() { if (!hold) return; var far = hold.far; hold = null; if (far > 5) setTimeout(function () { belt.classList.remove('is-held'); }, 30); }
      addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
      belt.addEventListener('click', function (e) { if (belt.classList.contains('is-held')) { e.preventDefault(); e.stopPropagation(); } }, true);
      belt.addEventListener('dragstart', function (e) { e.preventDefault(); });
      GG.wireEnquire(root);
    }
  };

  /* ==========================================================================
     APPLICATIONS: each industry stands on a drill core, a round piece of the
     same ground. Choosing another company sends the cores down and brings up new
     ones. Pictures: assets/img/uses (made by tools/world/blender/objects.py).
     ========================================================================== */
  GG.useImg = function (it, sizes) {
    var n = 'assets/img/uses/' + (it.object || it.icon);
    return h('img', { src: n + '-740.webp', srcset: n + '-370.webp 370w, ' + n + '-740.webp 740w', sizes: sizes || '(max-width: 700px) 44vw, 260px', width: 740, height: 1000, alt: '', loading: 'lazy', decoding: 'async' });
  };
  GG.cores = function (items) {
    return h('ul', { class: 'cores', role: 'list', 'data-n': items.length, style: { '--n': items.length } }, items.map(function (it, i) {
      return h('li', { class: 'core', style: { '--i': i } }, h('span', { class: 'core__label', text: it.label }), h('span', { class: 'core__well', 'aria-hidden': 'true' }, GG.useImg(it)));
    }));
  };
  GG.sections.apps = {
    render: function (root, C) {
      var a = C.apps, cos = GG.companies();
      root.appendChild(h('div', { class: 'container' },
        h('div', { class: 'apps__head' }, GG.head(a, 'apps-title'),
          h('div', { class: 'picks', role: 'tablist', 'aria-label': GG.txt(a.tabsLabel) }, cos.map(function (co, i) {
            return h('button', { class: 'pick', type: 'button', role: 'tab', id: 'apps-tab-' + co.id, 'aria-controls': 'apps-panel-' + co.id, 'aria-selected': i ? 'false' : 'true', tabindex: i ? '-1' : '0' }, GG.txt(co.short));
          }))),
        cos.map(function (co, i) {
          var ind = GG.deep(co.industries) || { items: [] };
          return h('div', { class: 'apps__panel' + (i ? '' : ' is-on'), id: 'apps-panel-' + co.id, role: 'tabpanel', 'aria-labelledby': 'apps-tab-' + co.id, hidden: i ? true : null },
            h('p', { class: 'apps__title' }, h('span', { text: ind.title || co.name }), ' ', h('a', { class: 'link', href: co.page + '#industries' }, GG.txt(co.name))),
            GG.cores(ind.items));
        })));
      root.appendChild(GG.cut(11));
    },
    init: function (root) {
      var panels = all(root, '.apps__panel'), now = 0, busy = 0;
      GG.tabs(all(root, '.pick'), function (i) {
        var from = panels[now]; now = i; clearTimeout(busy);
        from.classList.remove('is-on');
        busy = setTimeout(function () {
          panels.forEach(function (p, k) { p.hidden = k !== now; p.classList.remove('is-on'); });
          void panels[now].offsetWidth; panels[now].classList.add('is-on');
        }, GG.reduced() ? 0 : 260);
      });
      /* the first cores wait underground until the section is on screen */
      if ('IntersectionObserver' in window && !GG.reduced()) {
        var stage = panels[0].querySelector('.cores'); root.classList.add('is-under');
        var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { root.classList.remove('is-under'); io.disconnect(); } }, { rootMargin: '0px 0px -22% 0px' });
        io.observe(stage);
      }
    }
  };

  /* ==========================================================================
     GROUP STRENGTH: six steps. The island lights the companies that do each one.
     ========================================================================== */
  GG.sections.strength = {
    render: function (root, C) {
      var s = C.strength, stats = GG.deep(s.stats) || [], n = s.chain.length;
      root.appendChild(h('div', { class: 'strength__win', style: { '--n': n } },
        h('div', { class: 'strength__pin' }, h('div', { class: 'container' },
          GG.head(s, 'strength-title'),
          h('ol', { class: 'steps', role: 'list' }, s.chain.map(function (st, i) {
            return h('li', { class: 'step' + (i ? '' : ' is-on') },
              h('h3', { class: 'step__name' }, h('button', { type: 'button', 'data-i': i, text: st.title })),
              h('div', { class: 'step__more' }, h('div', null,
                h('p', { text: st.text }),
                h('p', { class: 'step__by' }, h('span', { class: 'sr-only' }, GG.txt(s.chainLabel) + ': '), st.by.map(function (id) { var co = GG.company(id); return co ? GG.txt(co.short) : id; }).join(', ')))));
          })))),
        s.chain.map(function (_, i) { return h('i', { class: 'strength__at', style: { '--i': i } }); })));
      root.appendChild(h('div', { class: 'numbers section' }, h('div', { class: 'container' },
        h('h3', { class: 'numbers__title', text: s.statsLabel }),
        h('dl', { class: 'numbers__list', sample: s.stats }, stats.map(function (st) {
          var v = GG.fmt(st.value), suffix = st.suffix || '';
          return h('div', { class: 'number' },
            h('dt', { text: st.label }),
            h('dd', null, h('span', { 'data-to': v.text }, GG.num(v.text)), suffix ? h('small', null, suffix.trim()) : null));
        })))));
    },
    init: function (root, C) {
      var win = root.querySelector('.strength__win'), at = all(root, '.strength__at'), steps = all(root, '.step'), chain = C.strength.chain;
      var line = at.map(function (el, i) {
        var by = S.ORDER.map(function (id) { return chain[i].by.indexOf(id) > -1 ? 1 : 0; });
        return { el: el, a: 0, v: 0, hold: .3, state: {
          shot: { az: 18 + i * 24, el: 33, w: 32, h: 19, y: .2, sx: .36, sy: -.04, hz: -.44, hw: .14, sky: .3 }, tall: { w: 23, h: 15, sx: 0, sy: .46, el: 34, hz: -.42 },
          mood: 'night', slide: by.map(function (b) { return b ? 1.5 : 0; }), lift: by.map(function (b) { return b ? .55 : 0; }), hot: by, dim: by.map(function (b) { return b ? 0 : .72; }), tone: 'dark' } };
      });
      S.window(win, { scene: 'island', stops: line, tone: function () { return 'dark'; }, live: function (world) {
        var i = Math.max(0, Math.min(steps.length - 1, Math.round(this.at || 0)));
        world.want.lamps = null; if (this.cur !== i) { this.cur = i; steps.forEach(function (s, k) { s.classList.toggle('is-on', k === i); }); }
      } });
      root.addEventListener('click', function (e) {
        var b = e.target.closest('.step button'); if (!b) return;
        var m = at[+b.getAttribute('data-i')]; window.scrollTo({ top: m.getBoundingClientRect().top + window.scrollY + 4, behavior: GG.reduced() ? 'auto' : 'smooth' });
      });
      if (!('IntersectionObserver' in window)) return;
      var io = new IntersectionObserver(function (en) { en.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); GG.countUp(e.target, e.target.getAttribute('data-to')); } }); }, { threshold: .6 });
      all(root, '[data-to]').forEach(function (el) { io.observe(el); });
    }
  };

  /* ==========================================================================
     VISION, MISSION AND VALUES
     ========================================================================== */
  GG.sections.values = {
    render: function (root, C) {
      var v = C.values, items = GG.deep(v.items) || [];
      root.appendChild(h('div', { class: 'container values__in' },
        h('p', { class: 'values__label', text: v.vision.label }),
        h('h2', { class: 'values__vision', id: 'values-title', text: v.vision.text, 'data-reveal': 'rise' }),
        h('p', { class: 'values__label', text: v.mission.label }),
        h('p', { class: 'values__mission', text: v.mission.text }),
        h('h3', { class: 'values__label', text: v.valuesTitle }),
        h('ul', { class: 'values__list', role: 'list', sample: v.items }, items.map(function (it) {
          return h('li', null, h('h4', { text: it.title }), h('p', { text: it.text }));
        }))));
    }
  };
})();
