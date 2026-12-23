/* ==========================================================================
   THE STAGE: the 3D world behind the page.

   world.js (built from tools/world) draws it. This file decides what it shows:
   it loads the world, plays the opening, and turns scrolling into camera moves.

   A section that wants the world behind it asks for a window:

     GG.stage.window(sectionElement, {
       scene: 'island' | 'column' | 'globe',
       stops: [ { el, a, v, hold, state: { shot, mood, slide, ... } }, ... ],
       frame: function (info) { ... }        called on every picture while visible
     });

   A stop says: when the point a (0 top, 1 bottom) of el passes the point v
   (0 top, 1 bottom) of the screen, the world looks like this. Between two
   stops the camera travels. hold keeps a stop for that many screen heights.

   Without WebGL, with ?no3d, or if the files cannot load, the page gets the
   class no-3d and shows still pictures of the same world instead.
   ========================================================================== */
(function () {
  'use strict';
  var GG = window.GG;
  var ORDER = ['silica', 'kaolin', 'minerals', 'processors', 'farm'];
  var S = GG.stage = { world: null, windows: [], ORDER: ORDER, spin: 0, hover: -1, opened: false };
  var W = 1, H = 1, portrait = false, canvas = null, haze = null, loader = null, intro = null, ready = [];

  function clamp(x, a, b) { return Math.min(b, Math.max(a, x)); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function smooth(a, b, x) { var t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }
  function soft(t) { return t * t * t * (t * (t * 6 - 15) + 10); }
  function five(v) { return Array.isArray(v) ? v : [v, v, v, v, v]; }
  S.five = five; S.smooth = smooth; S.clamp = clamp; S.lerp = lerp;
  S.portrait = function () { return portrait; };

  /* ---- States --------------------------------------------------------------------- */
  var BASE = { mood: 'dawn', slide: 0, lift: 0, dim: 0, hot: 0, grow: 1, title: 0, haze: 0, hazeCol: [244, 247, 248], hazeTo: 60, refl: 1, birds: 1, tone: 'light' };
  function solve(st) {
    var o = {}, k;
    for (k in BASE) o[k] = st[k] !== undefined ? st[k] : BASE[k];
    ['slide', 'lift', 'dim', 'hot', 'grow'].forEach(function (n) { o[n] = five(o[n]); });
    o.shot = Object.assign({}, S.world.SHOT, st.shot, portrait ? st.tall : null);
    if (portrait && st.hazeTall !== undefined) o.haze = st.hazeTall;
    return o;
  }
  function mix(a, b, t) {
    var w = S.world.want, i, k, e = soft(t);
    for (k in a.shot) w.shot[k] = lerp(a.shot[k], b.shot[k], e);
    w.mood = [a.mood, b.mood, a.mood === b.mood ? 0 : e];
    ['slide', 'lift', 'dim', 'hot', 'grow'].forEach(function (n) { for (i = 0; i < 5; i++) w[n][i] = lerp(a[n][i], b[n][i], e); });
    w.birds = (t < .5 ? a : b).birds; w.refl = portrait ? 0 : 1;
    var hz = lerp(a.haze, b.haze, e);
    haze.style.opacity = hz.toFixed(3);
    if (hz > .004) haze.style.setProperty('--haze-to', lerp(a.hazeTo, b.hazeTo, e).toFixed(1) + '%');
    if (hz > .004) haze.style.setProperty('--haze', a.hazeCol.map(function (c, j) { return Math.round(lerp(c, b.hazeCol[j], e)); }).join(','));
  }

  /* ---- Measuring: where every stop sits on the page -------------------------------- */
  function top(el) { return el.getBoundingClientRect().top + window.scrollY; }
  function measure() {
    W = window.innerWidth; H = canvas ? canvas.clientHeight || window.innerHeight : window.innerHeight; portrait = W / H < .82;
    S.W = W; S.H = H;
    S.windows.forEach(function (w) {
      w.y = top(w.el); w.h = w.el.offsetHeight;
      if (!w.stops || !S.world) return;
      w.line = w.stops.map(function (s) { var y = top(s.el) + (s.a || 0) * s.el.offsetHeight - (s.v || 0) * H; return { y0: y, y1: y + (s.hold || 0) * H, st: solve(s.state), stop: s }; }).sort(function (a, b) { return a.y0 - b.y0; });
    });
    S.tops && S.tops.forEach(function (f) { f(); });
  }
  S.measure = measure; S.tops = [];

  /* ---- One picture ------------------------------------------------------------------- */
  var was = null;
  function frame(world, dt) {
    var y = window.scrollY, views = [], main = null, best = 0;
    S.windows.forEach(function (w) {
      var a = w.y - y, b = a + w.h; w.seen = b > 0 && a < H && w.scene;
      if (!w.seen) { if (w.was && w.leave) w.leave(); w.was = false; return; }
      if (!w.was && w.enter) w.enter(); w.was = true;
      var size = Math.min(H, b) - Math.max(0, a); if (size > best) { best = size; main = w; }
      views.push({ name: w.scene, y0: a, y1: b, w: w });
    });
    /* one island only: if two sections show it, the larger one leads */
    var lead = views.filter(function (v) { return v.name === 'island'; }).sort(function (a, b) { return (Math.min(H, b.y1) - Math.max(0, b.y0)) - (Math.min(H, a.y1) - Math.max(0, a.y0)); })[0];
    world.views = views.filter(function (v) { return v.name !== 'island' || v === lead; });
    if (lead) {
      var w = lead.w, L = w.line, i = 0;
      if (was !== w) { world.snap = !!was || !intro; was = w; }
      while (i < L.length - 1 && y >= L[i + 1].y0) i++;
      var a = L[i], b = L[Math.min(L.length - 1, i + 1)], t = b.y0 > a.y1 ? clamp((y - a.y1) / (b.y0 - a.y1), 0, 1) : 0;
      if (GG.reduced()) t = t < .5 ? 0 : 1;
      mix(a.st, b.st, t); w.at = i + t;
      world.want.title = w.title && S.opened ? 1 : 0;   /* the headline in the sky belongs to the opening alone */
      if (GG.reduced()) world.snap = true;
      if (w.live) w.live(world, y, dt);
      if (intro) intro(world, dt, y);
    } else haze.style.opacity = 0;
    views.forEach(function (v) { if (v.w.frame) v.w.frame({ world: world, y: y, dt: dt, W: W, H: H, a: v.y0, b: v.y1, scene: world.extra[v.name], p: clamp((y - v.w.y) / Math.max(1, v.w.h - H), 0, 1) }); });
  }
  S.window = function (el, o) { var w = Object.assign({ el: el }, o); S.windows.push(w); return w; };

  /* ---- The opening: the seal on the loader turns into the seal on the ground, the sun
     comes up and each company's land grows out of the salt. ------------------------------- */
  function opening(world) {
    var t = 0, born = [0, 0, 0, 0, 0], quick = 1, seal = loader && loader.querySelector('.loader__seal'), d = seal ? seal.getBoundingClientRect().width : Math.min(W, H) * .46;
    var span = 5.36 * W / d, topShot = { az: 0, el: 88, x: 0, y: 0, z: 0, w: span, h: span * H / W, fov: 24, sx: 0, sy: 0, hz: -2, hw: .1, sky: .5 };
    S.opened = false; S.playing = true;
    intro = function (w, dt, y) {
      if (y > H * .25) quick = 3.2;
      if (!w.paused || true) t += dt * quick;
      var k = w.want, p = clamp((t - .35) / 3.7, 0, 1), c = soft(p), name, i;
      var hero = Object.assign({}, k.shot);
      for (name in topShot) k.shot[name] = lerp(topShot[name], hero[name], name === 'hz' ? smooth(.0, .55, p) : c);
      /* the camera tilts down in an arc, not in a straight line */
      k.shot.az = hero.az - (1 - c) * 0 + Math.sin(c * Math.PI) * -9;
      k.mood = ['dark', k.mood[0], smooth(.10, .86, p)];
      for (i = 0; i < 5; i++) { if (ready[i]) born[i] += dt * quick; var g = clamp((Math.min(t - .75 - [0, .16, .34, .26, .1][i], born[i]) ) / 2.7, 0, 1); k.grow[i] = Math.min(k.grow[i], g); }
      k.nudge = c; k.title = smooth(1.9, 3.6, t) ; world.snap = t < .06;
      if (t > 2.35 && !S.opened) { S.opened = true; document.documentElement.classList.add('is-open'); }
      if (p >= 1 && k.grow.every(function (g) { return g >= 1; }) && k.title >= 1) { intro = null; k.nudge = 1; S.playing = false; }
    };
  }

  /* ---- Loading ------------------------------------------------------------------------- */
  function can3d() {
    if (/[?&]no3d\b/.test(location.search)) return false;
    try { var c = document.createElement('canvas'), g = c.getContext('webgl2'); if (!g) return false; var x = g.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); return true; } catch (e) { return false; }
  }
  /* files may be asked for before the engine itself has arrived */
  var asked = window.GGLOAD = window.GGLOAD || {};
  function script(src) {
    return asked[src] || (asked[src] = new Promise(function (yes, no) { var s = document.createElement('script'); s.src = src; s.async = true; s.onload = yes; s.onerror = function () { no(new Error('Could not load ' + src)); }; document.head.appendChild(s); }));
  }
  function finish() { if (!loader) return; loader.classList.add('is-done'); var l = loader; setTimeout(function () { l.remove(); }, 1000); loader = null; GG.loaded = true; }
  function flat(why) {
    if (why) console.warn('[stage] showing still pictures:', why && why.message || why);
    document.documentElement.classList.add('no-3d', 'is-open'); if (canvas) { canvas.remove(); canvas = null; } S.world = null; S.opened = true; finish();
    S.windows.forEach(function (w) { if (w.flat) w.flat(); });
  }
  S.arc = function (i, v) { var a = loader && loader.querySelectorAll('.a')[i]; if (a) a.style.strokeDashoffset = 1 - v; };

  /** names: the companies this page shows. opts.open plays the opening. */
  S.start = function (names, opts) {
    opts = opts || {}; loader = document.querySelector('.loader');
    haze = GG.h('div', { class: 'haze', 'aria-hidden': 'true' }); document.body.insertBefore(haze, document.body.firstChild);
    if (!S.windows.length || !can3d()) { flat(S.windows.length ? 'WebGL is not available' : ''); return; }
    canvas = GG.h('canvas', { class: 'stage', 'aria-hidden': 'true' }); document.body.insertBefore(canvas, haze);
    var base = 'assets/world/', files = opts.files || {}, small = matchMedia('(pointer: coarse)').matches || Math.min(innerWidth, innerHeight) < 620, tail = small ? '-small' : '';
    names.forEach(function (n) { var f = files[n] || n; script(base + f + tail + '.js').catch(function () {}); script(base + f + '-ground' + (small ? '-small' : '-large') + '.js').catch(function () {}); });
    script(base + 'parts.js').catch(function () {}); if (opts.plaza) script(base + 'plaza.js').catch(function () {});

    script('assets/js/world.js').then(function () {
      var world = S.world = window.GGWorld.create(canvas, { small: small, onLost: function () { flat('the graphics card stopped'); }, noPlaza: !opts.plaza, files: files });
      GG.stage.small = small; measure();
      S.windows.forEach(function (w) { if (w.open) w.open(world); });
      world.frameHooks.push(frame); world.idleHooks.push(function (w) { frame(w, 1 / 60); });
      S.motion(S.moving);
      addEventListener('resize', function () { world.resize(); measure(); if (S.onresize) S.onresize(); });
      new ResizeObserver(function () { measure(); }).observe(document.body);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
      var hold = new Promise(function (r) { setTimeout(r, 900); });
      var got = 0, begun = false;
      function begin() {
        if (begun) return; begun = true;
        var low = GG.reduced() || window.scrollY > H * .6 || !opts.open;
        if (low) { S.opened = true; document.documentElement.classList.add('is-open'); world.want.title = 1; } else { opening(world); }
        if (S.onready) S.onready(world);
        world.start(); requestAnimationFrame(function () { requestAnimationFrame(finish); });
      }
      return world.load(names, function (n, v) {
        var i = ORDER.indexOf(n); S.arc(opts.plaza ? i : -1, v); if (!opts.plaza) for (var k = 0; k < 5; k++) S.arc(k, v);
        if (v >= 1) { ready[i] = true; if (++got === 1) setTimeout(begin, 5200); }
      }).then(function () { return hold; }).then(function () { return new Promise(function (r) { setTimeout(r, opts.plaza ? 520 : 200); }); }).then(begin);
    }).catch(flat);
  };

  /* ---- Pause: one switch for everything that moves by itself ------------------------------- */
  S.moving = true; try { S.moving = localStorage.getItem('gg-motion') !== 'off'; } catch (e) { /* storage off */ }
  if (GG.reduced()) S.moving = false;
  S.motion = function (on) {
    S.moving = on; if (S.world) S.world.paused = !on; document.documentElement.classList.toggle('motion-off', !on);
    document.dispatchEvent(new CustomEvent('gg:motion', { detail: { on: on } }));
  };
  S.toggle = function () { S.motion(!S.moving); try { localStorage.setItem('gg-motion', S.moving ? 'on' : 'off'); } catch (e) { /* storage off */ } };

  /* where the pointer is: the camera leans a little towards it */
  addEventListener('pointermove', function (e) { if (S.world && e.pointerType === 'mouse') S.world.point(e.clientX, e.clientY); }, { passive: true });
  document.documentElement.addEventListener('pointerleave', function () { if (S.world) S.world.unpoint(); });
})();
