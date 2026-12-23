/* ==========================================================================
   CORE HELPERS shared by every section.
   Plain scripts (no modules, no build step), so the site also opens by
   double-clicking index.html.
   ========================================================================== */
(function () {
  'use strict';
  var GG = (window.GG = window.GG || {});
  GG.sections = GG.sections || {};

  /* ---- Sample-data helpers -------------------------------------------------
     Values wrapped in S( ) inside site-content.js arrive as
     { __sample: true, value: ... }. These helpers unwrap them and remember
     that they were samples, so review mode can outline them. */
  function isS(x) { return !!x && typeof x === 'object' && x.__sample === true; }
  function raw(x) { return isS(x) ? x.value : x; }
  function deep(x) {
    x = raw(x);
    if (Array.isArray(x)) return x.map(deep);
    if (x && typeof x === 'object') {
      var o = {};
      Object.keys(x).forEach(function (k) { o[k] = deep(x[k]); });
      return o;
    }
    return x;
  }
  function hasS(x) {
    if (isS(x)) return true;
    if (Array.isArray(x)) return x.some(hasS);
    if (x && typeof x === 'object') return Object.keys(x).some(function (k) { return hasS(x[k]); });
    return false;
  }
  GG.isS = isS; GG.raw = raw; GG.deep = deep; GG.hasS = hasS;

  /* ---- Facts and {tokens} --------------------------------------------------- */
  function content() { return window.SITE_CONTENT || {}; }
  GG.content = content;

  /* The five businesses (site-content.js: companies) */
  GG.companies = function () { return content().companies || []; };
  GG.company = function (id) {
    var list = GG.companies();
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  };

  function yearsSince(v) {
    var r = GG.fmt(v);
    var n = new Date().getFullYear() - parseInt(r.text, 10);
    if (!isFinite(n)) return undefined;
    return r.sample ? { __sample: true, value: String(n) } : String(n);
  }
  function countOf(list) {
    if (!Array.isArray(raw(list))) return undefined;
    return isS(list) ? { __sample: true, value: String(raw(list).length) } : String(raw(list).length);
  }

  /* {company.founded} reads facts; {kaolin.since} reads that business's entry */
  GG.fact = function (path) {
    var C = content(), facts = C.facts || {};
    if (path === 'year') return String(new Date().getFullYear());
    if (path === 'company.years') return yearsSince((facts.company || {}).founded);
    if (path === 'group.companies') return String(GG.companies().length);
    if (path === 'group.states') return countOf((C.presence || {}).states);
    if (path === 'group.countries') return countOf((C.presence || {}).countries);
    var parts = path.split('.');
    var cur = facts;
    var co = GG.company(parts[0]);
    if (co) {
      if (parts.length === 2 && parts[1] === 'years') return yearsSince(co.since);
      cur = co;
      parts = parts.slice(1);
    }
    for (var i = 0; i < parts.length; i++) {
      cur = raw(cur);
      if (cur == null || typeof cur !== 'object') return undefined;
      // keep the sample wrapper of the final value so callers can detect it
      cur = cur[parts[i]];
    }
    return cur;
  };

  /* Replace {tokens} with facts. Returns { text, sample }. A fact may hold a
     token of its own ({minerals.since} is "{company.founded}"), so it repeats. */
  GG.fmt = function (value, extra) {
    if (value && typeof value === 'object' && !isS(value) && 'text' in value && 'sample' in value) return value;
    var sample = isS(value);
    var str = raw(value);
    if (str == null) return { text: '', sample: sample };
    var text = String(str);
    for (var pass = 0; pass < 4 && text.indexOf('{') > -1; pass++) {
      var before = text;
      text = text.replace(/\{([a-zA-Z0-9_.]+)\}/g, function (m, key) {
        var v;
        if (extra && Object.prototype.hasOwnProperty.call(extra, key)) v = extra[key];
        else v = GG.fact(key);
        if (v === undefined || (v && typeof v === 'object' && !isS(v) && !Array.isArray(v))) return m;
        if (hasS(v)) sample = true;
        var r = deep(v);
        return Array.isArray(r) ? r.join(', ') : String(r);
      });
      if (text === before) break;
    }
    return { text: text, sample: sample };
  };

  /* Links to the homepage's sections work from every page:
     "#about" stays "#about" on the homepage and becomes "index.html#about" elsewhere. */
  GG.home = function (href) {
    if (!href || href.charAt(0) !== '#') return href;
    return GG.page && !GG.page.isHome ? 'index.html' + (href === '#top' ? '' : href) : href;
  };
  GG.pad = function (n) { return (n < 10 ? '0' : '') + n; };
  GG.txt = function (v, extra) { return GG.fmt(v, extra).text; };

  /* ---- DOM builder ---------------------------------------------------------- */
  function setText(el, v, extra) {
    var r = GG.fmt(v, extra);
    el.textContent = r.text;
    if (r.sample) el.setAttribute('data-sample', '');
    return el;
  }
  GG.setText = setText;
  GG.markSample = function (el, v) { if (hasS(v)) el.setAttribute('data-sample', ''); return el; };

  GG.h = function (tag, attrs) {
    var el = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        var v = attrs[k];
        if (v == null || v === false) return;
        if (k === 'class') el.className = v;
        else if (k === 'text') setText(el, v);
        else if (k === 'html') el.innerHTML = v; /* trusted markup only (icons) */
        else if (k === 'sample') { if (hasS(v)) el.setAttribute('data-sample', ''); }
        else if (k === 'style' && typeof v === 'object') Object.keys(v).forEach(function (p) { el.style.setProperty(p, v[p]); });
        else if (k.slice(0, 2) === 'on' && typeof v === 'function') el.addEventListener(k.slice(2), v);
        else el.setAttribute(k, v === true ? '' : v);
      });
    }
    for (var i = 2; i < arguments.length; i++) append(el, arguments[i]);
    return el;
  };
  function append(el, kid) {
    if (kid == null || kid === false) return;
    if (Array.isArray(kid)) { kid.forEach(function (k) { append(el, k); }); return; }
    el.appendChild(typeof kid === 'string' || typeof kid === 'number' ? document.createTextNode(String(kid)) : kid);
  }
  GG.append = append;

  /* ---- Icons ---------------------------------------------------------------- */
  GG.icon = function (name, cls) {
    var span = document.createElement('span');
    var inner = (GG.ICONS || {})[name] || '';
    span.innerHTML = '<svg class="icon ' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + inner + '</svg>';
    return span.firstChild;
  };

  /* ---- Images ----------------------------------------------------------------
     value: { src, alt, srcset, width, height, focus } as made by photo() in
     site-content.js (a plain { src, alt } works too).
     opts.sizes: how wide the frame draws the image, so the browser can pick
     the right file from srcset. opts.alt overrides the description, for
     example '' when the image only decorates a labelled control. */
  GG.img = function (value, opts) {
    opts = opts || {};
    var v = deep(value) || {};
    var img = GG.h('img', {
      loading: opts.eager ? 'eager' : 'lazy',
      decoding: 'async',
      sizes: v.srcset ? (opts.sizes || '100vw') : null,
      srcset: v.srcset || null,
      src: v.src,
      alt: opts.alt != null ? opts.alt : (v.alt || ''),
      width: v.width || opts.width || 800,
      height: v.height || opts.height || 600,
      class: opts.cls || null,
      sample: value
    });
    if (v.focus) img.style.objectPosition = v.focus;
    return img;
  };

  /* ---- Section head (title, lede) ----------------------------------- */
  GG.head = function (data, id, opts) {
    opts = opts || {};
    return GG.h('div', { class: 'section-head ' + (opts.cls || '') },
      GG.sentences(data.title).length > 1 ? GG.markSample(GG.h(opts.level || 'h2', { class: 'h2', id: id, 'data-reveal': 'rise' }, GG.lines(data.title)), data.title)
        : GG.h(opts.level || 'h2', { class: 'h2', id: id, text: data.title, 'data-reveal': 'rise' }),
      data.lede ? GG.h('p', { class: 'lede', text: data.lede }) : null
    );
  };

  /* "Started in Bhuj in 1996. Still run by one family." as two lines, one per sentence */
  GG.sentences = function (text) {
    return (GG.txt(text).match(/[^.]+\.?/g) || []).map(function (s) { return s.trim(); }).filter(Boolean);
  };
  GG.lines = function (text) {
    var all = GG.sentences(text);
    return all.map(function (t, i) { return GG.h('span', { class: 'line' }, t + (i < all.length - 1 ? ' ' : '')); });
  };

  /* ---- The cut edge -------------------------------------------------------------
     Where a light section ends above the 3D world, you see the side of the ground
     it stands on: the same beds of rock as on the island. */
  var BEDS = [['#7F888A', 0.97], ['#A9B0B1', 0.80], ['#CF8F78', 0.66], ['#E9D6B2', 0.56], ['#D09A50', 0.37], ['#F3ECDD', 0.27]];
  GG.cut = function (seed) {
    var r = GG.rng(seed || 7), W = 1600, H = 120, N = 80, a = r() * 6, b = r() * 6, out = '';
    BEDS.forEach(function (bed, k) {
      var d = 'M0 0H' + W;
      for (var i = N; i >= 0; i--) {
        var x = i / N, y = bed[1] * H - 6 + Math.sin(x * 9 + a) * 4 + Math.sin(x * 23 + b + k * 0.5) * 2.2 + (r() - 0.5) * (k ? 2.6 : 7);
        d += 'L' + (x * W).toFixed(0) + ' ' + y.toFixed(1);
      }
      out += '<path fill="' + bed[0] + '" d="' + d + 'Z"/>';
    });
    return GG.h('div', { class: 'cut', 'aria-hidden': 'true', html: '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none" focusable="false">' + out + '</svg>' });
  };

  /* ---- What each company makes ------------------------------------------------- */
  /* its own list, or the five silica grades */
  GG.products = function (co) {
    if (co.products) return { items: deep(co.products.items) || [], src: co.products.items };
    var grades = (content().silica || {}).grades || [];
    return { items: grades.map(function (g) { var d = deep(g); return { name: d.name, spec: d.code, text: d.short, image: d.image }; }), src: grades };
  };
  GG.productsHref = function (co) { return co.page + (co.id === 'silica' ? '#silica' : '#products'); };
  GG.tint = function (id) { return 'var(--tint-' + (id === 'port' ? 'group' : id) + ')'; };

  /* Enquire links carry their company and product to the enquiry form */
  GG.wireEnquire = function (root) {
    root.addEventListener('click', function (e) {
      var a = e.target.closest('[data-enquire]');
      if (a) document.dispatchEvent(new CustomEvent('gg:enquire', { detail: { company: a.getAttribute('data-enquire'), product: a.getAttribute('data-product') || null } }));
    });
  };

  /* ---- Drill cores: what a material becomes, one core per industry ----------------- */
  GG.useImg = function (it, sizes) {
    var n = 'assets/img/uses/' + (it.object || it.icon);
    return GG.h('img', { src: n + '-740.webp', srcset: n + '-370.webp 370w, ' + n + '-740.webp 740w', sizes: sizes || '(max-width: 700px) 44vw, 260px', width: 740, height: 1000, alt: '', loading: 'lazy', decoding: 'async' });
  };
  GG.cores = function (items) {
    return GG.h('ul', { class: 'cores', role: 'list', 'data-n': items.length, style: { '--n': items.length } }, items.map(function (it, i) {
      return GG.h('li', { class: 'core', style: { '--i': i } }, GG.h('span', { class: 'core__label', text: it.label }), GG.h('span', { class: 'core__well', 'aria-hidden': 'true' }, GG.useImg(it)));
    }));
  };
  /* the cores wait underground until the section is on screen */
  GG.coresRise = function (root, stage) {
    if (!('IntersectionObserver' in window) || GG.reduced()) return;
    root.classList.add('is-under');
    var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { root.classList.remove('is-under'); io.disconnect(); } }, { rootMargin: '0px 0px -22% 0px' });
    io.observe(stage);
  };

  /* ---- Numbers ---------------------------------------------------------------- */
  GG.num = function (n) {
    var x = Number(String(n).replace(/,/g, ''));
    return isFinite(x) ? x.toLocaleString('en-IN') : String(n);
  };

  /* ---- Motion preferences --------------------------------------------------- */
  GG.reducedMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
  GG.reduced = function () { return GG.reducedMQ.matches; };
  /* may things move by themselves? (the pause button, and "reduce motion") */
  GG.moving = function () { return !(GG.stage && !GG.stage.moving) && !GG.reduced(); };

  /* ---- Seeded random (identical "random" offsets on every load) ------------ */
  GG.rng = function (seed) {
    var s = seed >>> 0;
    return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  };

  GG.clamp = function (v, lo, hi) { return Math.min(hi, Math.max(lo, v)); };
  GG.smoothstep = function (p, e0, e1) {
    var t = GG.clamp((p - e0) / (e1 - e0), 0, 1);
    return t * t * (3 - 2 * t);
  };

  /* ---- Entrances ----------------------------------------------------------------
     data-reveal="rise"  a headline whose words come up out of the ground
     data-reveal="fade"  anything else, used sparingly
     Both get .in when they scroll into view. */
  GG.words = function (el) {
    var i = 0;
    (function walk(el) { Array.prototype.slice.call(el.childNodes).forEach(function (n) {
      if (n.nodeType === 1) { walk(n); return; }
      if (n.nodeType !== 3) return;
      var f = document.createDocumentFragment();
      n.data.split(/(\s+)/).forEach(function (w) {
        if (!w) return;
        if (/^\s+$/.test(w)) { f.appendChild(document.createTextNode(' ')); return; }
        f.appendChild(GG.h('span', { class: 'w' }, GG.h('span', { style: { '--i': i++ } }, w)));
      });
      el.replaceChild(f, n);
    }); })(el);
  };
  GG.reveal = function (root) {
    var els = Array.prototype.slice.call((root || document).querySelectorAll('[data-reveal]:not(.in)'));
    els.forEach(function (el) { if (el.getAttribute('data-reveal') === 'rise' && !el.querySelector('.w')) GG.words(el); });
    if (!('IntersectionObserver' in window)) { els.forEach(function (el) { el.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.05 });
    els.forEach(function (el) { io.observe(el); });
  };

  /* ---- Living elements: pause when their section is off-screen ------------- */
  GG.pauseOffscreen = function (els) {
    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { e.target.classList.toggle('offscreen', !e.isIntersecting); });
    }, { rootMargin: '10% 0px' });
    els.forEach(function (el) { io.observe(el); });
  };
  document.addEventListener('visibilitychange', function () {
    document.body && document.body.classList.toggle('paused', document.hidden);
  });

  /* ---- Count-up numbers -------------------------------------------------------- */
  GG.countUp = function (el, to, opts) {
    opts = opts || {};
    var target = Number(String(to).replace(/,/g, ''));
    var suffix = opts.suffix || '';
    if (!isFinite(target) || GG.reduced()) { el.textContent = GG.num(to) + suffix; return; }
    var dur = opts.duration || 1.6;
    var t0 = performance.now();
    (function step(now) {
      var t = Math.min(1, (now - t0) / (dur * 1000));
      var e = 1 - Math.pow(1 - t, 3);
      el.textContent = GG.num(Math.round(target * e)) + suffix;
      if (t < 1) requestAnimationFrame(step);
    })(t0);
  };

  /* ---- A line that draws itself as you scroll through a row of steps -------
     opts: { track: the element scrolled past, fill: the line (scaled from 0 to
     1), steps: elements that light up (.is-lit) as the line reaches them,
     vertical: true when the line runs downwards (phones) }.
     Reduced motion shows the finished line. */
  GG.scrollLine = function (opts) {
    var last = -1, ticking = false;
    function update() {
      ticking = false;
      var vertical = typeof opts.vertical === 'function' ? opts.vertical() : !!opts.vertical;
      var r = opts.track.getBoundingClientRect();
      var vh = window.innerHeight;
      var p = vertical
        ? GG.clamp((vh * 0.6 - r.top) / Math.max(1, r.height), 0, 1)
        : GG.clamp((vh * 0.85 - r.top) / Math.max(1, vh * 0.55), 0, 1);
      if (GG.reduced()) p = 1;
      if (Math.abs(p - last) < 0.002) return;
      last = p;
      opts.fill.style.transform = (vertical ? 'scaleY(' : 'scaleX(') + p.toFixed(4) + ')';
      var n = opts.steps.length;
      opts.steps.forEach(function (s, i) { s.classList.toggle('is-lit', p >= (n > 1 ? i / (n - 1) : 1) - 0.02); });
    }
    function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', function () { last = -1; onScroll(); });
    GG.reducedMQ.addEventListener('change', function () { last = -1; update(); });
    update();
    return update;
  };

  /* ---- [label, value] rows as a definition list (values may hold {tokens}) - */
  GG.factList = function (rows, cls, sampleSrc) {
    return GG.h('dl', { class: cls, sample: sampleSrc },
      (GG.deep(rows) || []).map(function (f) {
        return GG.h('div', null, GG.h('dt', { text: f[0] }), GG.h('dd', { text: f[1] }));
      }));
  };

  /* ---- Short looping films (footage() in site-content.js) -----------------------
     GG.loop(m) makes the element; GG.playLoops(root) looks after it:
     - its preview picture loads only when it comes near the screen, so the
       first load stays light (pass { eager: true } for a film on the first screen)
     - the film downloads and plays only while it is on screen and its panel is open
     - phones, "reduce motion" and data-saver visitors keep the still, so they
       never download the film
     GG.refreshLoops(root) re-checks them, for a panel that has just opened. */
  GG.loop = function (m, opts) {
    opts = opts || {};
    var v = GG.h('video', {
      class: opts.cls || null, muted: true, loop: true, playsinline: true, preload: 'none',
      poster: opts.eager ? m.poster : null, 'data-poster': m.poster,
      'data-src': m.video, tabindex: '-1', 'aria-hidden': 'true'
    });
    v.muted = true;
    return v;
  };
  var loopIO = null, posterIO = null;
  function loopsAllowed() {
    var c = navigator.connection;
    return GG.moving() && !matchMedia('(max-width: 720px)').matches && !(c && c.saveData);
  }
  function isOpen(v) { return !v.closest('[inert]'); }
  function wantPoster(v) {
    var p = v.getAttribute('data-poster');
    if (p && !v.getAttribute('poster')) v.setAttribute('poster', p);
  }
  function playOrPause(v) {
    if (v.ggOnScreen && isOpen(v) && loopsAllowed()) {
      if (!v.getAttribute('src')) v.setAttribute('src', v.getAttribute('data-src'));
      var p = v.play();
      if (p && p.catch) p.catch(function () { /* autoplay refused: the poster stays */ });
    } else if (!v.paused) {
      v.pause();
    }
  }
  GG.playLoops = function (root) {
    var vids = Array.prototype.slice.call((root || document).querySelectorAll('video[data-src]'));
    if (!vids.length) return;
    if (!('IntersectionObserver' in window)) { vids.forEach(wantPoster); return; }
    if (!loopIO) {
      loopIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { e.target.ggOnScreen = e.isIntersecting; playOrPause(e.target); });
      }, { rootMargin: '120px 0px' });
      posterIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting && isOpen(e.target)) { wantPoster(e.target); posterIO.unobserve(e.target); }
        });
      }, { rootMargin: '700px 0px' });
      var refreshAll = function () { GG.refreshLoops(document); };
      GG.reducedMQ.addEventListener('change', refreshAll);
      document.addEventListener('gg:motion', refreshAll);
      matchMedia('(max-width: 720px)').addEventListener('change', refreshAll);
    }
    vids.forEach(function (v) { loopIO.observe(v); posterIO.observe(v); });
  };
  GG.refreshLoops = function (root) {
    (root || document).querySelectorAll('video[data-src]').forEach(function (v) {
      if (v.ggOnScreen === undefined) return;   /* not one of the watched loops */
      if (isOpen(v)) wantPoster(v);
      playOrPause(v);
    });
  };

  /* ---- Tabs: one row of buttons that swaps a panel (keyboard: arrows, Home, End) */
  GG.tabs = function (tabs, onSelect) {
    var cur = 0;
    function select(i, focus) {
      cur = i;
      tabs.forEach(function (t, k) {
        t.setAttribute('aria-selected', k === i ? 'true' : 'false');
        t.setAttribute('tabindex', k === i ? '0' : '-1');
      });
      if (focus) tabs[i].focus();
      onSelect(i);
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { if (i !== cur) select(i, false); });
      t.addEventListener('keydown', function (e) {
        var n = tabs.length, j = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') j = (i + 1) % n;
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') j = (i - 1 + n) % n;
        else if (e.key === 'Home') j = 0;
        else if (e.key === 'End') j = n - 1;
        if (j !== null) { e.preventDefault(); select(j, true); }
      });
    });
    return { select: select, current: function () { return cur; } };
  };
})();
