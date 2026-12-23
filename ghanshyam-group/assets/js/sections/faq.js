/* FAQ: the questions buyers ask, one line each, opening smoothly.
   The silica page uses the faq block; on another company's page the section
   carries data-source="company" and reads that company's own faq. */
(function () {
  'use strict';
  var GG = window.GG, h = GG.h;

  GG.sections.faq = {
    render: function (root, C) {
      var co = GG.page.company, own = root.getAttribute('data-source') === 'company', f = own ? co && co.faq : C.faq;
      if (!f) return false;
      var c = C.facts.contact;
      root.appendChild(h('div', { class: 'container faq__grid' },
        h('div', { class: 'faq__side' },
          GG.head({ title: f.title, lede: f.lede || (C.division || {}).faqLede }, 'faq-title'),
          h('a', { class: 'faq__phone', href: 'tel:' + GG.txt(c.phone).replace(/[^+\d]/g, ''), text: c.phone })),
        h('div', { class: 'faq__list' }, f.items.map(function (it) {
          return h('details', { class: 'qa' },
            h('summary', { class: 'qa__q' }, h('span', { text: it.q }), h('span', { class: 'qa__sign', 'aria-hidden': 'true' })),
            h('div', { class: 'qa__a' }, h('p', { text: it.a })));
        }))));
    },
    init: function (root) {
      root.querySelectorAll('.qa').forEach(function (d) {
        var body = d.querySelector('.qa__a'), anim = null;
        d.querySelector('summary').addEventListener('click', function (e) {
          if (GG.reduced() || !body.animate) return;
          e.preventDefault();
          /* a click half way turns the movement round from where it is */
          var opening = !d.open || d.classList.contains('is-closing'), from = d.open ? body.getBoundingClientRect().height : 0;
          if (anim) { anim.onfinish = null; anim.cancel(); anim = null; }
          d.classList.toggle('is-closing', !opening); if (opening) d.open = true;
          anim = body.animate([{ height: from + 'px' }, { height: (opening ? body.scrollHeight : 0) + 'px' }], { duration: opening ? 520 : 320, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' });
          anim.onfinish = function () { anim = null; if (!opening) { d.open = false; d.classList.remove('is-closing'); } };
        });
      });
    }
  };
})();
