/* ==========================================================================
   THE FIVE GRADES. One side of a turning block for each grade, its spec sheet
   beside it, and a strip of sand that runs from flour to coarse grain: the
   grains are drawn in their true proportions, and the grade's own part of the
   strip stands up.
   ========================================================================== */
(function () {
  'use strict';
  var GG = window.GG, h = GG.h;

  /* The strip: grain size in mm on a log axis, with the standard mesh marks */
  var MIN = 0.005, MAX = 2;
  var MESH = [[20, 0.85], [40, 0.425], [60, 0.25], [100, 0.15], [200, 0.075], [400, 0.037]];
  var L0 = Math.log10(MIN), L1 = Math.log10(MAX);
  function pos(mm) { return GG.clamp((Math.log10(mm) - L0) / (L1 - L0), 0, 1); }
  function mmAt(t) { return Math.pow(10, L0 + t * (L1 - L0)); }
  function fmtMm(mm) { return mm < 0.1 ? Math.round(mm * 1000) + ' µm' : (Math.round(mm * 100) / 100).toFixed(2) + ' mm'; }

  /* ---- The strip of sand ------------------------------------------------------------ */
  var TONES = ['#FFFDF8', '#F6EFE0', '#ECE0C6', '#DDCBA4', '#F1EDE6', '#D9D3C8', '#CDB687'];
  function Strip(canvas) {
    var g = canvas.getContext('2d'), W = 0, H = 0, dpr = 1, full = null, pale = null, LIFT = 9;
    function layer() { var c = document.createElement('canvas'); c.width = canvas.width; c.height = canvas.height; var x = c.getContext('2d'); x.setTransform(dpr, 0, 0, dpr, 0, 0); return { c: c, g: x }; }
    function crystal(x, cx, cy, r, rnd) {
      var n = 6 + (rnd() * 3 | 0), a0 = rnd() * 6.3, pts = [], tone = TONES[rnd() * TONES.length | 0], i;
      for (i = 0; i < n; i++) { var a = a0 + i / n * 6.283 + (rnd() - .5) * .35, q = r * (.80 + rnd() * .30); pts.push([cx + Math.cos(a) * q, cy + Math.sin(a) * q * .94]); }
      function path(k, dx, dy) { x.beginPath(); pts.forEach(function (p, j) { var X = cx + dx + (p[0] - cx) * k, Y = cy + dy + (p[1] - cy) * k; if (j) x.lineTo(X, Y); else x.moveTo(X, Y); }); x.closePath(); }
      path(1, 0, 0); x.fillStyle = tone; x.fill();
      x.save(); path(1, 0, 0); x.clip();
      x.fillStyle = 'rgba(70,52,26,.26)'; path(1.05, r * .34, r * .42); x.fill('evenodd');
      x.fillStyle = 'rgba(70,52,26,.20)'; x.fillRect(cx - r * 1.3, cy + r * .28, r * 2.6, r);
      x.fillStyle = 'rgba(255,255,255,.72)'; path(.52, -r * .22, -r * .26); x.fill(); x.restore();
    }
    function build() {
      dpr = Math.min(2, window.devicePixelRatio || 1); W = canvas.clientWidth; H = canvas.clientHeight; if (!W) return false;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); g.setTransform(dpr, 0, 0, dpr, 0, 0);
      var rnd = GG.rng(2003), px = Math.min(15, Math.max(9, W / 92)), f = layer(), top = LIFT + 4, x = f.g, cols = [], cx, cy, r;
      function crest(u) { return top + 5 + Math.sin(u * 7 + 1) * 3 + Math.sin(u * 19) * 1.6; }
      /* the shade between the grains */
      var bg = x.createLinearGradient(0, 0, W, 0); bg.addColorStop(0, '#E9E2D2'); bg.addColorStop(.45, '#D9CBAE'); bg.addColorStop(1, '#A48E66');
      x.beginPath(); x.moveTo(0, H); for (var i = 0; i <= 80; i++) x.lineTo(i / 80 * W, crest(i / 80)); x.lineTo(W, H); x.closePath(); x.fillStyle = bg; x.fill();
      for (cx = 0; cx < W + px * 2;) { r = Math.max(.42, mmAt(Math.min(1, cx / W)) * px); cols.push([cx, r]); cx += Math.max(.95, r * 1.72); }
      /* fine powder first, tone by tone */
      TONES.forEach(function (tone, k) {
        x.fillStyle = tone;
        cols.forEach(function (c) { if (c[1] >= 1.45) return; var s = Math.max(1, c[1] * 1.9), step = Math.max(1, c[1] * 1.8), rr = GG.rng(c[0] * 97 + 11); for (cy = H; cy > crest(c[0] / W); cy -= step) { var q = rr() * TONES.length | 0, jx = rr() - .5, jy = rr() - .5; if (q === k) x.fillRect(c[0] + jx * step, cy + jy * step - s, s, s); } });
      });
      /* the powder darkens a little towards the first grains you can tell apart */
      var edge = pos(1.45 / px) * W, sh = x.createLinearGradient(0, 0, edge, 0); sh.addColorStop(0, 'rgba(126,96,48,0)'); sh.addColorStop(1, 'rgba(126,96,48,.20)');
      x.save(); x.globalCompositeOperation = 'source-atop'; x.fillStyle = sh; x.fillRect(0, 0, edge, H); x.restore();
      cols.forEach(function (c) { if (c[1] < 1.45) return; for (cy = H + rnd() * c[1] * 1.5; cy > crest(Math.min(1, c[0] / W)) - c[1] * .3; cy -= c[1] * (1.15 + rnd() * .75)) crystal(x, c[0] + (rnd() - .5) * c[1] * 1.5, cy - c[1] * .5, c[1] * (.72 + rnd() * .46), rnd); });
      full = f.c;
      var p = layer(); p.g.drawImage(f.c, 0, 0, W, H); p.g.globalCompositeOperation = 'source-atop'; p.g.fillStyle = 'rgba(239,244,246,.70)'; p.g.fillRect(0, 0, W, H); pale = p.c;
      return true;
    }
    return {
      build: build, lift: LIFT,
      draw: function (a, b) {
        if (!full && !build()) return; g.clearRect(0, 0, W, H); g.drawImage(pale, 0, 0, W, H);
        var x0 = a * W, w = Math.max(3, (b - a) * W);
        g.save(); g.shadowColor = 'rgba(8,32,40,.34)'; g.shadowBlur = 16; g.shadowOffsetY = 5; g.fillStyle = '#C9B689'; g.fillRect(x0 + 1, LIFT + 14, w - 2, H - LIFT - 14); g.restore();
        g.save(); g.beginPath(); g.rect(x0, 0, w, H); g.clip(); g.clearRect(x0, 0, w, H); g.drawImage(full, 0, -LIFT, W, H); g.fillStyle = '#A48E66'; g.fillRect(x0, H - LIFT, w, LIFT); g.restore();
        g.fillStyle = '#D9A21F'; g.fillRect(x0, H - 6, w, 6); g.fillRect(x0 - 1.5, 6, 3, H - 6); g.fillRect(x0 + w - 1.5, 6, 3, H - 6);
      }
    };
  }

  function rows(list) { return h('dl', { class: 'spec' }, list.map(function (r) { return h('div', { class: 'spec__row' }, h('dt', null, r[0]), h('dd', null, r[1])); })); }
  function plain(title, items) { return h('div', null, h('h4', { class: 'sheet__sub', text: title }), h('ul', { class: 'sheet__list', role: 'list' }, items.map(function (t) { return h('li', null, t); }))); }

  GG.sections.silica = {
    render: function (root, C) {
      var s = C.silica, L = s.labels, U = C.ui || {}, to = ' ' + GG.txt(U.to || 'to') + ' ';
      var grades = root._grades = s.grades.map(function (g) { return GG.deep(g); });
      root.appendChild(h('div', { class: 'container' },
        GG.head(s, 'silica-title', { cls: 'grades__head' }),
        h('div', { class: 'picks picks--row grades__picks', role: 'tablist', 'aria-label': GG.txt(s.pickerLabel) }, grades.map(function (g, i) {
          return h('button', { class: 'pick', type: 'button', role: 'tab', id: 'grade-tab-' + g.id, 'aria-controls': 'grade-' + g.id, 'aria-selected': i ? 'false' : 'true', tabindex: i ? '-1' : '0' }, g.name);
        })),
        h('div', { class: 'grades__in' },
          h('div', { class: 'grades__block' }, GG.prism(grades.map(function (g) { return g.image; }), '(max-width: 900px) 80vw, 620px')),
          h('div', { class: 'sheets' }, grades.map(function (g, i) {
            return h('div', { class: 'sheet' + (i ? '' : ' is-on'), id: 'grade-' + g.id, role: 'tabpanel', 'aria-labelledby': 'grade-tab-' + g.id, sample: s.grades[i], inert: i ? true : null },
              h('p', { class: 'sheet__code' }, g.code), h('h3', { class: 'sheet__name' }, g.name), h('p', { class: 'sheet__short' }, g.short),
              h('div', { class: 'sheet__tables' },
                h('div', { class: 'sheet__chem' }, h('h4', { class: 'sheet__sub', text: L.chemistry }), rows(g.chemistry)),
                h('div', null, h('h4', { class: 'sheet__sub', text: L.physical }), rows(g.physical))),
              h('div', { class: 'sheet__lists' }, plain(L.uses, g.uses), plain(L.packing, g.packing)),
              h('p', { class: 'sheet__note', text: L.typical }),
              h('div', { class: 'sheet__cta' },
                h('a', { class: 'btn', href: '#contact', 'data-grade': g.id, text: L.cta }),
                h('a', { class: 'link', href: '#contact', 'data-grade': g.id, 'data-sheet': '', text: L.sheet })));
          }))),
        h('div', { class: 'strip' },
          h('div', { class: 'strip__head' }, h('h3', { class: 'strip__title', text: L.sizeScale }), h('p', { class: 'strip__axis', 'aria-hidden': 'true' }, h('span', { text: U.sieveFine }), h('span', { text: U.sieveCoarse }))),
          h('div', { class: 'strip__sand' },
            h('p', { class: 'strip__range', role: 'status' }, grades.length ? fmtMm(grades[0].sizeMin) + to + fmtMm(grades[0].sizeMax) : ''),
            h('canvas', { class: 'strip__canvas', 'aria-hidden': 'true' })),
          h('div', { class: 'strip__marks', 'aria-hidden': 'true' }, h('span', { class: 'strip__unit', text: U.sieveMesh }), MESH.map(function (m) { return h('span', { class: 'strip__mark', style: { left: (pos(m[1]) * 100).toFixed(2) + '%' } }, m[0]); })))));
      root.appendChild(GG.cut(23));
    },

    init: function (root, C) {
      var grades = root._grades, n = grades.length, U = C.ui || {}, to = ' ' + GG.txt(U.to || 'to') + ' ';
      var tabs = Array.prototype.slice.call(root.querySelectorAll('[role="tab"]')), sheets = Array.prototype.slice.call(root.querySelectorAll('.sheet'));
      var prism = root.querySelector('.prism'), canvas = root.querySelector('.strip__canvas'), range = root.querySelector('.strip__range'), strip = Strip(canvas);
      var k = 0, aim = 0, now = 0, a = pos(grades[0].sizeMin), b = pos(grades[0].sizeMax), raf = 0, last = 0;

      function place() {
        var W = canvas.clientWidth, w = range.offsetWidth, x = (a + b) / 2 * W - w / 2;
        range.style.transform = 'translateX(' + Math.max(0, Math.min(W - w, x)).toFixed(1) + 'px)';
      }
      function paint() { strip.draw(a, b); place(); }
      function step(t) {
        var dt = Math.min(.05, (t - (last || t)) / 1000), g = grades[now], a1 = pos(g.sizeMin), b1 = pos(g.sizeMax), e = GG.reduced() ? 1 : 1 - Math.exp(-dt * 6.5); last = t;
        k += (aim - k) * e; a += (a1 - a) * e; b += (b1 - b) * e;
        var still = Math.abs(aim - k) < .002 && Math.abs(a1 - a) + Math.abs(b1 - b) < .0006;
        if (still) { k = aim; a = a1; b = b1; }
        prism.turn(k); paint();
        if (still) { raf = 0; last = 0; } else raf = requestAnimationFrame(step);
      }
      function go() { if (!raf) { last = 0; raf = requestAnimationFrame(step); } }

      var row = GG.tabs(tabs, function (i) {
        var d = ((i - aim) % n + n) % n; if (d > n / 2) d -= n; aim += d; now = i;
        sheets.forEach(function (s, j) { s.classList.toggle('is-on', j === i); s.inert = j !== i; });
        range.textContent = fmtMm(grades[i].sizeMin) + to + fmtMm(grades[i].sizeMax);
        var bar = tabs[i].parentNode; if (bar.scrollWidth > bar.clientWidth) bar.scrollTo({ left: tabs[i].offsetLeft - bar.clientWidth / 2 + tabs[i].offsetWidth / 2, behavior: GG.reduced() ? 'auto' : 'smooth' });
        go();
      });
      GG.prismDrag(prism, function () { return k; }, function (x) { k = x; prism.turn(k); }, function (d) { if (d) row.select((((now + d) % n) + n) % n, false); else go(); });

      /* "Request this grade" fills in the enquiry form */
      root.addEventListener('click', function (e) {
        var l = e.target.closest('[data-grade]'); if (!l) return;
        document.dispatchEvent(new CustomEvent('gg:grade', { detail: { id: l.getAttribute('data-grade'), sheet: l.hasAttribute('data-sheet') } }));
      });
      /* a link such as silica-sand.html#grade-filter opens that grade */
      function fromHash() { grades.forEach(function (g, i) { if (location.hash === '#grade-' + g.id && i !== now) row.select(i, false); }); }
      addEventListener('hashchange', fromHash); fromHash();

      /* a lens for a closer look at the grains */
      var R = 84, ZOOM = 2.4, lens = h('span', { class: 'lens', 'aria-hidden': 'true' }); prism.appendChild(lens);
      prism.addEventListener('pointermove', function (e) {
        var img = prism.querySelectorAll('.prism__photo')[now], r = prism.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, ph = img && img.offsetHeight;
        var on = e.pointerType === 'mouse' && !raf && img && !prism.classList.contains('is-drag') && x > 0 && y > 0 && x < r.width && y < ph;
        lens.classList.toggle('is-on', !!on); if (!on) return;
        var nw = img.naturalWidth || 1200, nh = img.naturalHeight || 896, s = Math.max(r.width / nw, ph / nh), dw = nw * s, dh = nh * s, ox = (r.width - dw) / 2, oy = (ph - dh) / 2, src = 'url("' + img.getAttribute('src') + '")';
        if (lens.style.backgroundImage !== src) lens.style.backgroundImage = src;
        lens.style.transform = 'translate(' + (x - R) + 'px,' + (y - R) + 'px)'; lens.style.backgroundSize = dw * ZOOM + 'px ' + dh * ZOOM + 'px'; lens.style.backgroundPosition = (R - (x - ox) * ZOOM) + 'px ' + (R - (y - oy) * ZOOM) + 'px';
      });
      ['pointerleave', 'pointerdown'].forEach(function (n) { prism.addEventListener(n, function () { lens.classList.remove('is-on'); }); });

      /* the strip is drawn when it comes near, and again when its width changes */
      var width = 0;
      function fit() { if (canvas.clientWidth && canvas.clientWidth !== width) { width = canvas.clientWidth; strip.build(); paint(); } }
      if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { io.disconnect(); fit(); addEventListener('resize', fit); } }, { rootMargin: '600px' }); io.observe(canvas); } else { fit(); addEventListener('resize', fit); }
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
    }
  };
})();
