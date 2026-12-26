/* ==========================================================================
   QUALITY: a sieve test you do yourself. Hold the button (or the shaker) and
   the sand drains through two real sieves; let go too early and it climbs back.
   When the lot is done the sieves part and each one shows what it held.
   The shaker is drawn by the 3D world (tools/world/src/sieve.js).
   ========================================================================== */
(function () {
  'use strict';
  var GG = window.GG, h = GG.h, S = GG.stage;
  var HOLD_SECONDS = 2.4, RELEASE_SECONDS = 1.1;

  GG.sections.quality = {
    render: function (root, C) {
      var q = C.quality, sv = q.sieve, res = GG.deep(sv.results) || {}, sample = GG.hasS(sv.results) ? '' : null;
      var rows = [['fines', sv.layers.fines], ['spec', sv.layers.spec], ['coarse', sv.layers.coarse]];
      root.appendChild(h('div', { class: 'quality__win' },
        h('div', { class: 'quality__rig', 'aria-hidden': 'true' }),
        h('div', { class: 'container quality__in' }, h('div', { class: 'quality__text' },
          GG.head({ title: q.title }, 'quality-title'), h('p', { class: 'lede quality__lede', text: q.lede }),
          h('div', { class: 'test' },
            h('div', { class: 'test__ask' },
              h('h3', { class: 'h3', text: sv.title }), h('p', { class: 'test__intro', text: sv.intro }),
              h('button', { class: 'btn hold', type: 'button', 'aria-describedby': 'sieve-hint' }, h('span', { class: 'hold__label', text: sv.holdLabel })),
              h('p', { class: 'test__hint', id: 'sieve-hint', text: sv.keyboardHint })),
            h('div', { class: 'test__done', role: 'status', 'aria-live': 'polite' }, h('p', { class: 'test__verdict', text: sv.doneTitle }), h('p', { class: 'test__intro', text: sv.doneText }), h('button', { class: 'link test__again', type: 'button', text: sv.reset }))))),
        h('dl', { class: 'held' }, rows.map(function (r) {
          return h('div', { class: 'held__row held__row--' + r[0] }, h('dt', { text: r[1] }), h('dd', { 'data-sample': sample }, res[r[0]] != null ? res[r[0]].toFixed(1) + '%' : ''));
        }))));
      root.appendChild(h('div', { class: 'quality__more' }, h('ul', { class: 'container pillars', role: 'list' }, q.pillars.map(function (p) {
        return h('li', null, h('h3', { class: 'h3', text: p.title }), h('p', { text: p.text }));
      }))));
    },

    init: function (root, C) {
      var win = root.querySelector('.quality__win'), rig = root.querySelector('.quality__rig'), btn = root.querySelector('.hold'), label = root.querySelector('.hold__label'), again = root.querySelector('.test__again');
      var tags = Array.prototype.slice.call(root.querySelectorAll('.held__row')), sv = C.quality.sieve, mesh = GG.txt((C.ui || {}).sieveMesh || 'Mesh');
      var p = 0, holding = false, done = false, raf = 0, last = 0, out = {};

      function loop(now) {
        var dt = Math.min(.05, (now - (last || now)) / 1000); last = now;
        if (holding && !done) p = Math.min(1, p + dt / HOLD_SECONDS); else if (!done) p = Math.max(0, p - dt / RELEASE_SECONDS);
        btn.style.setProperty('--p', p.toFixed(4));
        if (p >= 1 && !done) finish();
        if (!done && (holding || p > 0)) raf = requestAnimationFrame(loop); else { raf = 0; last = 0; }
      }
      function kick() { if (!raf) raf = requestAnimationFrame(loop); }
      function start(e) {
        if (done) return;
        if (e && e.type === 'pointerdown') { if (e.button) return; if (e.currentTarget.setPointerCapture) e.currentTarget.setPointerCapture(e.pointerId); e.preventDefault(); }
        holding = true; root.classList.add('is-holding'); GG.setText(label, sv.holdingLabel); kick();
      }
      function stop() { if (!holding) return; holding = false; root.classList.remove('is-holding'); if (!done) GG.setText(label, sv.holdLabel); kick(); }
      function finish() { done = true; holding = false; p = 1; btn.style.setProperty('--p', 1); root.classList.remove('is-holding'); root.classList.add('is-done'); }
      function reset() {
        if (GG.reduced()) return;
        done = false; root.classList.remove('is-done'); GG.setText(label, sv.holdLabel); kick(); btn.focus({ preventScroll: true });
      }

      [btn, rig].forEach(function (el) {
        el.addEventListener('pointerdown', function (e) { if (el === rig && e.pointerType !== 'mouse') return; start(e); });
        ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (n) { el.addEventListener(n, stop); });
        el.addEventListener('contextmenu', function (e) { e.preventDefault(); });
      });
      btn.addEventListener('keydown', function (e) { if (e.key !== ' ' && e.key !== 'Enter') return; e.preventDefault(); if (!e.repeat) start(); });
      btn.addEventListener('keyup', function (e) { if (e.key === ' ' || e.key === 'Enter') stop(); });
      btn.addEventListener('blur', stop);
      again.addEventListener('click', reset);
      if (GG.reduced()) finish();
      GG.reducedMQ.addEventListener('change', function () { if (GG.reduced()) finish(); });

      S.window(win, {
        solid: true,   /* its words scroll, so the menu stands on its own ground */
        scene: 'sieve',
        open: function (world) { var ready = document.fonts && document.fonts.load ? document.fonts.load('680 76px "Mona Sans"') : Promise.resolve(); function go() { world.open('sieve', { labels: [mesh + ' 100', mesh + ' 30'] }); } ready.then(go, go); },
        flat: finish,
        frame: function (o) {
          var s = o.scene; if (!s) return; var tall = S.portrait(), w = s.want, a = o.a / o.H;
          w.p = GG.reduced() ? 1 : p; w.open = done ? 1 : 0; w.shake = holding && !done && !GG.reduced() ? 1 : 0;
          /* the shaker moves with the page, like everything else in this section */
          w.sx = tall ? -.34 : .33; w.sy = (tall ? .36 : -.05) - 2 * a; w.fill = tall ? .47 : .80; w.full = tall ? .53 : .90;
          tags.forEach(function (t, k) { s.spot(k, o.W, o.H, out); t.style.transform = 'translate(' + (out.x + (tall ? 8 : 14)).toFixed(1) + 'px,' + (out.y - o.a).toFixed(1) + 'px)'; });
        }
      });
    }
  };
})();
