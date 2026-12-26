/* NAV: the group's logo, the menu (with the Businesses panel that shows all
   five companies), the page's one call to action, and the phone menu.
   The same menu sits on every page: links to the homepage's sections work
   from any page, and on a company's page its own button replaces the
   group's. */
(function () {
  'use strict';
  var GG = window.GG, h = GG.h;

  function brand(C, cls) {
    var a = h('a', { class: 'brand ' + (cls || ''), href: GG.page.isHome ? '#top' : 'index.html', 'aria-label': GG.txt(C.nav.homeLabel) });
    var logo = GG.logo({ label: GG.txt(C.facts.company.logoLabel || 'GROUP'), layout: 'horizontal', cls: 'brand__logo' });
    logo.removeAttribute('role');               /* the link already carries the name */
    logo.setAttribute('aria-hidden', 'true');
    a.appendChild(logo);
    return a;
  }
  GG.brand = brand;

  /* The page's main button: the group's, or the company's own */
  function cta(C) {
    var co = GG.page.company;
    return { label: co ? co.cta.label : C.nav.cta.label, href: '#contact' };
  }

  GG.sections.nav = {
    render: function (root, C) {
      var n = C.nav, P = GG.page, D = C.division || {};
      var cos = GG.companies();
      var main = cta(C);
      var skip = document.querySelector('.skip');
      if (skip) GG.setText(skip, n.skipLink);

      /* The Businesses panel (desktop). It sits right after its button, so the
         keyboard moves from "Businesses" straight into the five companies. */
      var menu = h('div', { class: 'biz-menu', id: 'biz-menu', hidden: true },
        h('div', { class: 'biz-menu__inner container' },
          h('div', { class: 'biz-menu__head' },
            h('p', { class: 'h4', text: n.businessesTitle }),
            h('a', { class: 'link', href: GG.home(n.businessesAll.href), text: n.businessesAll.label })),
          h('ul', { class: 'biz-menu__list', role: 'list' },
            cos.map(function (co) {
              return h('li', null,
                h('a', { class: 'biz-card', href: co.page, 'aria-current': P.id === co.id ? 'page' : null },
                  h('span', { class: 'biz-card__land' }, h('img', { src: 'assets/img/land/' + co.id + '-480.webp', width: 480, height: 360, alt: '', loading: 'lazy', decoding: 'async' })),
                  h('span', { class: 'biz-card__name', text: co.short }),
                  h('span', { class: 'biz-card__tag', text: co.tagline })));
            }))));

      var links = h('ul', { class: 'nav__links', role: 'list' },
        n.links.map(function (l) {
          if (l.menu) {
            return h('li', { class: 'nav__item-biz' },
              h('button', {
                class: 'nav__link nav__biz' + (P.isHome ? '' : ' is-current'), type: 'button',
                'aria-expanded': 'false', 'aria-controls': 'biz-menu'
              }, h('span', { text: l.label }), GG.icon('chevron', 'nav__chev')),
              menu);
          }
          return h('li', null, h('a', { class: 'nav__link', href: GG.home(l.href), text: l.label }));
        }));

      var toggle = h('button', { class: 'nav__toggle', type: 'button', 'aria-expanded': 'false', 'aria-controls': 'nav-sheet' },
        h('span', { class: 'nav__toggle-label', text: n.menuOpen }), h('span', { class: 'nav__bars', 'aria-hidden': 'true' }, h('i'), h('i')));

      /* The phone menu: the five businesses first, then the other links */
      var c = C.facts.contact;
      var plain = n.links.filter(function (l) { return !l.menu; });
      var sheet = h('div', { class: 'nav__sheet', id: 'nav-sheet', hidden: true },
        h('div', { class: 'nav__sheet-inner container' },
          h('div', { class: 'nav__sheet-biz' },
            h('p', { class: 'nav__sheet-title', text: n.businessesTitle }),
            h('ul', { class: 'nav__sheet-cos', role: 'list' },
              cos.map(function (co, i) {
                return h('li', { style: { '--i': i, '--tint': 'var(--tint-' + co.id + ')' } },
                  h('a', { href: co.page, 'aria-current': P.id === co.id ? 'page' : null },
                    h('img', { class: 'nav__sheet-land', src: 'assets/img/land/' + co.id + '-480.webp', width: 480, height: 360, alt: '', loading: 'lazy', decoding: 'async' }),
                    h('span', { class: 'nav__sheet-co' }, h('span', { text: co.short }), h('span', { class: 'nav__sheet-tag', text: co.tagline }))));
              }))),
          h('ul', { class: 'nav__sheet-links', role: 'list' },
            plain.map(function (l, i) {
              return h('li', { style: { '--i': i + cos.length } }, h('a', { href: GG.home(l.href), text: l.label }));
            }).concat([h('li', { style: { '--i': plain.length + cos.length } }, h('a', { class: 'nav__sheet-cta', href: main.href, text: main.label }))])),
          h('div', { class: 'nav__sheet-foot' },
            h('a', { class: 'nav__sheet-contact', href: 'tel:' + GG.txt(c.phone).replace(/[^+\d]/g, ''), sample: c.phone }, GG.icon('phone'), h('span', { text: c.phone })),
            h('a', { class: 'nav__sheet-contact', href: 'mailto:' + GG.txt(c.email), sample: c.email }, GG.icon('mail'), h('span', { text: c.email })))));

      root.appendChild(h('nav', { class: 'nav container', 'aria-label': 'Main' },
        brand(C),
        links,
        h('a', { class: 'btn btn--small nav__cta', href: main.href, text: main.label }),
        toggle));
      root.appendChild(sheet);
    },

    init: function (root, C) {
      var n = C.nav;
      /* The bar takes its colours from what lies under it: the 3D world at its hour of
         the day, a light section or a dark one. It steps aside as soon as the page moves
         down, so nothing that rises runs into the logo, and comes back with the first
         move up. */
      var last = window.scrollY, ticking = false, areas = Array.prototype.slice.call(document.querySelectorAll('main > *, .site-footer'));
      function under() {
        ticking = false;
        var y = window.scrollY, line = 40, el = null;
        areas.forEach(function (a) { var b = a.getBoundingClientRect(); if (b.top <= line && b.bottom > line) el = a; });
        var win = el && GG.stage && GG.stage.windows.filter(function (w) { if (w.el === el) return true; if (!el.contains(w.el)) return false; var b = w.el.getBoundingClientRect(); return b.top <= line && b.bottom > line; })[0];
        var dark = win && win.tone && document.documentElement.classList.contains('no-3d') === false ? win.tone() === 'dark' : !!(el && el.matches('.on-dark, .is-dark'));
        var panel = root.classList.contains('biz-open') || root.classList.contains('menu-open');
        root.classList.toggle('on-dark', dark && !panel);   /* the open menu is light, whatever lies under it */
        root.classList.toggle('is-solid', !!el && (!win || !!win.solid) && !el.hasAttribute('data-clear'));   /* data-clear: a picture that fills the screen */
        var open = panel || root.contains(document.activeElement) && document.activeElement.matches(':focus-visible');
        if (Math.abs(y - last) > 6) { root.classList.toggle('is-away', y > last && y > 20 && !open); last = y; }
      }
      function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(under); } }
      addEventListener('scroll', onScroll, { passive: true });
      addEventListener('resize', onScroll);
      root.addEventListener('focusin', function () { root.classList.remove('is-away'); });
      setInterval(under, 600);   /* the hour of the day can change while the page stands still */
      under();

      /* ---- The Businesses panel ------------------------------------------- */
      var bizBtn = root.querySelector('.nav__biz');
      var menu = root.querySelector('#biz-menu');
      var bizItem = bizBtn && bizBtn.parentNode;
      var openT = null, closeT = null, hideT = null;
      function bizOpen() { return bizBtn && bizBtn.getAttribute('aria-expanded') === 'true'; }
      function setBiz(open, focusBack) {
        if (!bizBtn || open === bizOpen()) return;
        clearTimeout(openT); clearTimeout(closeT); clearTimeout(hideT);
        bizBtn.setAttribute('aria-expanded', String(open));
        root.classList.toggle('biz-open', open); under();
        if (open) {
          menu.hidden = false;
          requestAnimationFrame(function () { menu.classList.add('is-open'); });
        } else {
          menu.classList.remove('is-open');
          hideT = setTimeout(function () { if (!bizOpen()) menu.hidden = true; }, 320);
          if (focusBack) bizBtn.focus();
        }
      }
      if (bizBtn) {
        bizBtn.addEventListener('click', function () { setBiz(!bizOpen()); });
        /* a mouse resting on Businesses opens it; leaving the button and the
           panel (both inside bizItem) closes it */
        bizItem.addEventListener('pointerenter', function (e) {
          if (e.pointerType !== 'mouse') return;
          clearTimeout(closeT);
          if (!bizOpen()) openT = setTimeout(function () { setBiz(true); }, 140);
        });
        bizItem.addEventListener('pointerleave', function (e) {
          if (e.pointerType !== 'mouse') return;
          clearTimeout(openT);
          closeT = setTimeout(function () { setBiz(false); }, 260);
        });
        document.addEventListener('keydown', function (e) {
          if (e.key === 'Escape' && bizOpen()) setBiz(false, bizItem.contains(document.activeElement));
        });
        document.addEventListener('pointerdown', function (e) {
          if (bizOpen() && !bizItem.contains(e.target)) setBiz(false);
        });
        bizItem.addEventListener('focusout', function (e) {
          var to = e.relatedTarget;
          if (bizOpen() && to && !bizItem.contains(to)) setBiz(false);
        });
        menu.addEventListener('click', function (e) { if (e.target.closest('a')) setBiz(false); });
      }

      /* ---- Phone menu ---------------------------------------------------------- */
      var toggle = root.querySelector('.nav__toggle');
      var label = root.querySelector('.nav__toggle-label');
      var sheet = root.querySelector('#nav-sheet');
      var lastFocus = null;
      function sheetOpen() { return toggle.getAttribute('aria-expanded') === 'true'; }
      function setOpen(open) {
        if (open === sheetOpen()) return;
        toggle.setAttribute('aria-expanded', String(open));
        GG.setText(label, open ? n.menuClose : n.menuOpen);
        root.classList.toggle('menu-open', open); under();
        document.documentElement.classList.toggle('lock-scroll', open);
        if (open) {
          sheet.hidden = false;
          lastFocus = document.activeElement;
          requestAnimationFrame(function () { sheet.classList.add('is-open'); });
          var first = sheet.querySelector('a');
          if (first) setTimeout(function () { first.focus(); }, 60);
        } else {
          sheet.classList.remove('is-open');
          setTimeout(function () { if (!sheet.classList.contains('is-open')) sheet.hidden = true; }, 400);
          if (lastFocus && lastFocus.focus) lastFocus.focus();
        }
      }
      toggle.addEventListener('click', function () { setOpen(!sheetOpen()); });
      sheet.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && sheetOpen()) setOpen(false);
        if (e.key === 'Tab' && root.classList.contains('menu-open')) {
          /* keep focus inside the open menu */
          var f = [toggle].concat(Array.prototype.slice.call(sheet.querySelectorAll('a')));
          var i = f.indexOf(document.activeElement);
          if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
          else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
        }
      });
      matchMedia('(min-width: 1080px)').addEventListener('change', function (e) {
        if (e.matches) setOpen(false); else setBiz(false);
      });

      /* ---- Highlight the homepage section in view ------------------------------ */
      if (!GG.page.isHome || !('IntersectionObserver' in window)) return;
      var map = {};
      root.querySelectorAll('a.nav__link').forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          var a = map[e.target.id];
          if (!a) return;
          if (e.isIntersecting) {
            Object.keys(map).forEach(function (k) { map[k].removeAttribute('aria-current'); });
            a.setAttribute('aria-current', 'true');
          } else if (a.getAttribute('aria-current')) {
            a.removeAttribute('aria-current');
          }
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) io.observe(s); });
    }
  };
})();
