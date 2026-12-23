/* ==========================================================================
   WHY US: the short answer for a buyer in a hurry. The title stands in the sky
   of the quarry film, night falls over the ground, and the four reasons are on
   it. Each one leads to the section that proves it.
   ========================================================================== */
(function () {
  'use strict';
  var GG = window.GG, h = GG.h;

  GG.sections.why = {
    render: function (root, C) {
      var d = C.why, film = d.film ? GG.deep(d.film) : null;
      root.appendChild(h('div', { class: 'why__sky' },
        film ? h('figure', { class: 'why__film', role: 'img', 'aria-label': GG.txt(film.alt) }, GG.loop(film)) : null,
        h('div', { class: 'container' }, GG.head(d, 'why-title'))));
      root.appendChild(h('ul', { class: 'why__list container', role: 'list' }, d.items.map(function (it) {
        return h('li', { sample: it.text }, h('h3', { class: 'h3', text: it.title }), h('p', { text: it.text }), it.link ? h('a', { class: 'link', href: it.link.href, text: it.link.label }) : null);
      })));
    },
    init: function (root) { GG.playLoops(root); }
  };
})();
