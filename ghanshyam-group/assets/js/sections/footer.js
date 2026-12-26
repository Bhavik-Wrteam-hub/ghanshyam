/* FOOTER: the island at night, one last time, then every link; the privacy
   notice; and the two round buttons fixed in the bottom right corner:
   WhatsApp and "pause all movement". */
(function () {
  'use strict';
  var GG = window.GG, h = GG.h, S = GG.stage;

  GG.sections.footer = {
    render: function (root, C) {
      var f = C.footer, c = C.facts.contact, co = C.facts.company, page = GG.page.company, ui = C.ui || {};
      var tel = 'tel:' + GG.txt(c.phone).replace(/[^+\d]/g, '');
      root.appendChild(h('div', { class: 'night', 'data-tone': 'dark' }, h('div', { class: 'container' },
        h('p', { class: 'night__says', 'data-reveal': 'rise' }, GG.txt(f.statement)),
        h('a', { class: 'btn btn--light', href: '#contact', text: page ? page.cta.label : C.nav.cta.label }))));

      var logo = GG.logo({ label: GG.txt(page ? page.logoLabel : co.logoLabel || 'GROUP') });
      logo.removeAttribute('role'); logo.removeAttribute('aria-label'); logo.setAttribute('aria-hidden', 'true');
      root.appendChild(h('div', { class: 'foot on-dark' }, h('div', { class: 'container' },
        h('div', { class: 'foot__cols' },
          h('div', { class: 'foot__brand' }, h('a', { href: GG.home('#top'), 'aria-label': GG.txt(C.nav.homeLabel) }, logo)),
          h('nav', { 'aria-labelledby': 'ft-companies' },
            h('h2', { class: 'foot__h', id: 'ft-companies', text: f.companiesTitle }),
            h('ul', { role: 'list' }, GG.companies().map(function (x) { return h('li', null, h('a', { href: x.page, 'aria-current': page && page.id === x.id ? 'page' : null, text: x.name })); }))),
          h('nav', { 'aria-labelledby': 'ft-explore' },
            h('h2', { class: 'foot__h', id: 'ft-explore', text: f.exploreTitle }),
            h('ul', { role: 'list' }, f.explore.map(function (l) { return h('li', null, h('a', { href: GG.home(l.href), text: l.label })); }))),
          h('div', null,
            h('h2', { class: 'foot__h', text: f.contactTitle }),
            h('ul', { role: 'list' },
              h('li', null, h('a', { href: tel, text: c.phone })),
              h('li', null, h('a', { href: 'mailto:' + GG.txt(c.email), text: c.email })),
              h('li', null, h('address', { sample: c.headOffice }, (GG.deep(c.headOffice) || []).slice(0, 2).map(function (l) { return h('span', null, l); })))))),
        h('div', { class: 'foot__end' },
          h('p', { text: f.copyright }), h('p', { text: f.registration }),
          h('button', { type: 'button', 'data-open-privacy': '' }, GG.txt(f.privacyLabel)),
          h('a', { href: 'brand.html', text: f.brandLabel }),
          h('a', { class: 'foot__top', href: '#main', text: f.backToTop })))));

      /* The WhatsApp button. The chat opens with a message naming this page's company. */
      var wb = C.whatsappButton, wa = GG.txt(c.whatsapp).replace(/[^\d]/g, '');
      if (wb && wa) {
        var text = GG.txt(wb.message, { name: page ? GG.txt(page.name) : GG.txt(co.groupName) });
        document.body.appendChild(h('a', { class: 'fab fab--wa', href: 'https://wa.me/' + wa + '?text=' + encodeURIComponent(text), target: '_blank', rel: 'noopener', 'aria-label': GG.txt(wb.label) + ' ' + GG.txt(ui.opensInNewTab) },
          GG.icon('whatsapp'), h('span', { class: 'fab__name', 'aria-hidden': 'true', text: wb.label })));
      }
      /* Everything that moves by itself stops and starts with this one button. */
      var icon = h('span', { class: 'fab__icon' }), name = h('span', { class: 'fab__name', 'aria-hidden': 'true' }), btn = h('button', { class: 'fab fab--move', type: 'button' }, icon, name);
      function show() {
        var on = GG.moving(), says = GG.txt(on ? ui.motionOff : ui.motionOn);
        icon.replaceChildren(GG.icon(on ? 'pause' : 'play')); name.textContent = says; btn.setAttribute('aria-label', says);
      }
      btn.addEventListener('click', function () { S.toggle(); });
      document.addEventListener('gg:motion', show); show();
      if (!GG.reduced()) document.body.appendChild(btn);
    },
    init: function (root) {
      var dlg = document.getElementById('privacy'), btn = document.querySelector('.fab--move');
      root.addEventListener('click', function (e) { if (e.target.closest('[data-open-privacy]') && dlg && dlg.showModal) dlg.showModal(); });
      var win = root.querySelector('.night'), id = GG.page.company ? S.ORDER.indexOf(GG.page.company.id) : -1, az = id < 0 ? 20 : id * 72;
      var far = { az: az, el: 16, w: 46, h: 24, y: 1.2, sx: 0, sy: -.36, hz: -.20, hw: .10, sky: .17 }, a = id * 72 * Math.PI / 180;
      if (id >= 0) far = Object.assign(far, { w: 25, h: 15, x: Math.sin(a) * 6.4, z: Math.cos(a) * 6.4 });
      function look(turn, el) { return { shot: Object.assign({}, far, { az: az + turn, el: el, hz: -Math.sin(el * Math.PI / 180) + .07 }), tall: { w: id < 0 ? 27 : 19, h: 20, sy: -.26 }, mood: 'night', tone: 'dark', birds: false }; }
      S.window(win, { solid: true, scene: 'island', tone: function () { return 'dark'; }, stops: [{ el: win, a: 0, v: 1, state: look(-26, 24) }, { el: win, a: 1, v: 1, state: look(6, 13) }] });
      /* the stop button is there only while something on the screen moves by itself */
      if (!btn || !('IntersectionObserver' in window)) return;
      var seen = new Set(), io = new IntersectionObserver(function (list) { list.forEach(function (e) { if (e.isIntersecting) seen.add(e.target); else seen.delete(e.target); }); btn.classList.toggle('is-off', !seen.size); });
      S.windows.forEach(function (w) { io.observe(w.el); });
      if (!matchMedia('(max-width: 720px)').matches) document.querySelectorAll('video[data-src]').forEach(function (v) { io.observe(v); });
    }
  };

  GG.sections.privacy = {
    render: function (root, C) {
      var p = C.privacy;
      root.appendChild(h('div', { class: 'privacy__inner', 'data-sample': GG.hasS(p.paragraphs) ? '' : null },
        h('div', { class: 'privacy__head' },
          h('h2', { class: 'h3', id: 'privacy-title', text: p.title }),
          h('button', { class: 'privacy__close', type: 'button', 'aria-label': GG.txt(p.closeLabel) }, GG.icon('close'))),
        (GG.deep(p.paragraphs) || []).map(function (t) { return h('p', { text: t }); })));
    },
    init: function (root) {
      root.querySelector('.privacy__close').addEventListener('click', function () { root.close(); });
      root.addEventListener('click', function (e) { if (e.target === root) root.close(); });
    }
  };
})();
