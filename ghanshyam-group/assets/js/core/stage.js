/* ==========================================================================
   THE STAGE: the 3D world behind the page.

   world.js (built from tools/world) draws it. This file decides what it shows:
   it loads the world, plays the opening, and turns scrolling into camera moves.

   A section that wants the world behind it asks for a window:

     GG.stage.window(sectionElement, {
       scene: 'island' | 'column' | 'globe' | 'sieve',
       stops: [ { el, a, v, hold, state: { shot, mood, slide, ... } }, ... ],
       frame: function (info) { ... }        called on every picture while visible
     });

   A stop says: when the point a (0 top, 1 bottom) of el passes the point v
   (0 top, 1 bottom) of the screen, the world looks like this. Between two
   stops the camera travels. hold keeps a stop for that many screen heights.
   A stop with when() counts only while that says yes. state.shot may be a function,
   asked again whenever the page is measured. hidden(y) says when something covers
   the window, so nothing is drawn behind it.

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

  /** Puts the horizon at a height of the screen (0 is the top edge, 1 the bottom). A phone
      looks down on the land, so without this its picture would be all salt and no sky.
      .2126 is half the lens, see camera.js. */
  S.horizon = function (o, at, run) {
    var ray = function (y) { return Math.sin(Math.atan((1 - 2 * y - o.sy) * .2126) - o.el * Math.PI / 180); };
    o.hz = ray(at); o.sky = (ray(0) - o.hz) / (run || .64); if (o.hw === undefined) o.hw = .07; return o;   /* run: how far up the sky the top edge reaches. The logo stands there, so not to the darkest blue */
  };

  function inside(el, pin) { for (var y = 0; el && el !== pin; el = el.offsetParent) y += el.offsetTop; return y; }   /* how far down its pin an element stands, whatever moves it for the moment */
  /** Upright screens: the land stands in the room above its words, as large as it fits, and the
      veil begins where they do. o.w: the width that must fit when there is room to spare; o.tip: how
      high the land stands above the point the camera looks at. Its foot follows from out, y, el and
      slide: the rim lies 10.1 from the centre and 2.35 deep. sink: the share of it that has to show. */
  S.above = function (words, pin, o) {
    var room = inside(words, pin), a = o.el * Math.PI / 180, low = ((o.y + 2.35) * Math.cos(a) + (10.1 + (o.slide || 0) - o.out) * Math.sin(a)) * 1.055 * (o.sink || 1);
    var fit = Math.max(90, room - 16), px = Math.min(W / o.w, fit / (o.tip + low)), look = room - 8 - Math.max(0, fit - px * (o.tip + low)) * .3 - low * px;
    return S.horizon({ w: W / px, h: 9, el: o.el, sx: 0, sy: 1 - 2 * look / H, up: (1 - room / H) * 100 + 12 }, (look - 1.67 * px) / H);
  };

  /* ---- States --------------------------------------------------------------------- */
  var BASE = { mood: 'dawn', slide: 0, lift: 0, dim: 0, hot: 0, grow: 1, title: 0, haze: 0, hazeCol: [244, 247, 248], hazeTo: 60, hazeUp: 66, refl: 1, birds: 1, tone: 'light' };
  function solve(st) {
    var o = {}, k;
    for (k in BASE) o[k] = st[k] !== undefined ? st[k] : BASE[k];
    ['slide', 'lift', 'dim', 'hot', 'grow'].forEach(function (n) { o[n] = five(o[n]); });
    o.shot = Object.assign({}, S.world.SHOT, typeof st.shot === 'function' ? st.shot() : st.shot, portrait ? (typeof st.tall === 'function' ? st.tall() : st.tall) : null);
    if (portrait && st.hazeTall !== undefined) o.haze = st.hazeTall;
    if (o.shot.up !== undefined) { o.hazeUp = o.shot.up; delete o.shot.up; }   /* where the veil ends, from S.above */
    return o;
  }
  function mix(a, b, t) {
    var w = S.world.want, i, k, e = soft(t);
    for (k in a.shot) w.shot[k] = lerp(a.shot[k], b.shot[k], e);
    w.mood = [a.mood, b.mood, a.mood === b.mood ? 0 : e];
    ['slide', 'lift', 'dim', 'hot', 'grow'].forEach(function (n) { for (i = 0; i < 5; i++) w[n][i] = lerp(a[n][i], b[n][i], e); });
    w.birds = !!(t < .5 ? a : b).birds; w.refl = portrait ? 0 : 1;
    var hz = lerp(a.haze, b.haze, e);
    haze.style.opacity = hz.toFixed(3);
    if (hz > .004) haze.style.setProperty(portrait ? '--haze-up' : '--haze-to', (portrait ? lerp(a.hazeUp, b.hazeUp, e) : lerp(a.hazeTo, b.hazeTo, e)).toFixed(1) + '%');
    if (hz > .004) haze.style.setProperty('--haze', a.hazeCol.map(function (c, j) { return Math.round(lerp(c, b.hazeCol[j], e)); }).join(','));
  }

  /* ---- Cameras. Every company's land lies 72 degrees after the one before it. A place
     on it is given as out (away from the centre), side (to the right) and y (up). ------ */
  var RAD = Math.PI / 180;
  S.place = function (i, out, side, y) { var a = i * 72 * RAD; return { x: Math.sin(a) * out + Math.cos(a) * side, y: y, z: Math.cos(a) * out - Math.sin(a) * side }; };
  S.near = function (i, o) { return Object.assign({ az: i * 72 + (o.turn || 0) }, S.place(i, o.out, o.side || 0, o.y), o.shot); };
  S.slot = function (i, v) { var a = [0, 0, 0, 0, 0]; a[i] = v; return a; };
  /* the veil behind the words, in the colour of each hour of the day */
  S.HOUR = {
    dawn: { hazeCol: [244, 247, 248], tone: 'light' }, morning: { hazeCol: [240, 243, 243], tone: 'light' }, noon: { hazeCol: [230, 246, 245], tone: 'light' },
    sunset: { hazeCol: [74, 38, 92], tone: 'dark' }, night: { hazeCol: [7, 27, 40], tone: 'dark' }, sunrise: { hazeCol: [253, 243, 220], tone: 'light' }
  };
  S.toneOf = function (w) { var L = w.line, i = Math.round(w.at || 0); return L && L[i] ? L[i].st.tone : 'light'; };

  /* ---- Headlines drawn inside the picture, so the land can stand in front of them. Each
     letter's place is read from the real heading, which stays on the page for readers,
     search engines and copy and paste. ----------------------------------------------- */
  S.letters = function (title, base, rows) {
    var cs = getComputedStyle(title), fs = parseFloat(cs.fontSize), top = base.getBoundingClientRect();
    var pct = parseFloat(cs.fontStretch) || 100, stretch = pct >= 118 ? 'expanded' : pct >= 106 ? 'semi-expanded' : pct >= 94 ? 'normal' : pct >= 81 ? 'semi-condensed' : 'condensed';
    var font = stretch + ' ' + cs.fontWeight + ' ' + fs + 'px "Mona Sans", sans-serif', g = document.createElement('canvas').getContext('2d'); g.font = font;
    var m = g.measureText('Hg'), A = m.fontBoundingBoxAscent, D = m.fontBoundingBoxDescent, out = { font: font, glyphs: [], lines: [], size: fs }, range = document.createRange();
    rows.forEach(function (el) {
      var n = el.firstChild, box = null; if (!n || n.nodeType !== 3) return;
      for (var i = 0; i < n.length; i++) {
        var ch = n.data[i]; if (!ch.trim()) continue; range.setStart(n, i); range.setEnd(n, i + 1); var r = range.getBoundingClientRect();
        var y = r.top - top.top + (r.height - (A + D)) / 2 + A; if (!box || Math.abs(box.y - y) > 2) { box = { y: y, cap: fs * .73 }; out.lines.push(box); }
        out.glyphs.push({ ch: ch, x: r.left - top.left, y: y });
      }
    });
    return out;
  };
  var drawn = '';
  S.sky = function (title, base, rows, ink, foot) {
    var w = S.world; if (!w || !title) return;
    var cs = getComputedStyle(title), key = [S.W, S.H, cs.fontSize, document.fonts && document.fonts.check(cs.fontWeight + ' ' + cs.fontSize + ' "Mona Sans"')].join();
    if (key === drawn) return; drawn = key;
    var t = S.letters(title, base, rows); if (!t.glyphs.length) return;
    w.headline.draw(S.W, S.H, Math.min(2, devicePixelRatio || 1), t.font, t.glyphs, t.lines.slice(0, 3));
    w.headline.u.uInk.value = w.rgb(ink); w.headline.u.uFoot.value = w.rgb(foot);
    document.documentElement.classList.add('has-title');
  };

  /* ---- Measuring: where every stop sits on the page -------------------------------- */
  function top(el) { return el.getBoundingClientRect().top + window.scrollY; }
  function measure() {
    W = window.innerWidth; H = canvas ? canvas.clientHeight || window.innerHeight : window.innerHeight; portrait = W / H < .82;
    S.W = W; S.H = H;
    S.windows.forEach(function (w) {
      w.y = top(w.el); w.h = w.el.offsetHeight;
      if (!w.stops || !S.world) return;
      w.line = w.stops.filter(function (s) { return !s.when || s.when(); }).map(function (s) { var y = top(s.el) + (s.a || 0) * s.el.offsetHeight - (s.v || 0) * H; return { y0: y, y1: y + ((typeof s.hold === 'function' ? s.hold() : s.hold) || 0) * H, st: solve(s.state), stop: s }; }).sort(function (a, b) { return a.y0 - b.y0; });
    });
    var bar = document.querySelector('.site-header'); bar = bar ? bar.offsetHeight : 0; words.forEach(function (w) { place(w, bar); });
    S.tops && S.tops.forEach(function (f) { f(); });
  }
  S.measure = measure; S.tops = [];

  /* ---- Words that share the screen with the land. The land stands still while the page moves,
     so words that simply scrolled away would cross it on a phone, run into the logo on a wide
     screen and end up in the light of the next scene. They fade as the page carries them off.
     el: what fades; pin: what holds it on the screen; box: the section the pin travels
     through; first: where the words begin; from: how near its place el has to be before it
     shows, in screens, upright and wide, for words that would come in over another scene. -- */
  var words = [];
  S.words = function (o) { o.el.classList.add('words'); o.o = 1; words.push(o); };
  function place(w, bar) {
    var at = (inside(w.first || w.el, w.pin) - bar) / H;   /* the way from the first line to the logo */
    w.lines = Array.prototype.slice.call(w.el.querySelectorAll('h1, h2, h3, h4, p, li, dt, dd, a, button'));
    w.y0 = top(w.box); w.y1 = w.y0 + w.box.offsetHeight - Math.min(w.pin.offsetHeight, H); w.end = portrait ? .2 : clamp(at, .2, .45);
  }
  function fade(y) {
    words.forEach(function (w) {
      var o = 1, near = w.from && w.from[portrait ? 0 : 1];
      if (y !== null) { o = 1 - smooth(w.end * .1, w.end, (y - w.y1) / H); if (near) o = Math.min(o, 1 - smooth(near - .2, near, (w.y0 - y) / H)); }
      o = o > .996 ? 1 : o < .004 ? 0 : o; if (o === w.o) return;
      w.o = o; w.el.style.opacity = o === 1 ? '' : o.toFixed(3); w.el.classList.toggle('is-gone', o < .05);
    });
  }
  /* what can be read right now, as boxes on the screen: the 3D world keeps its birds away from there */
  function lines(y) {
    var out = [];
    if (S.opened) words.forEach(function (w) {
      if (w.o > .9 && y > w.y0 - H && y < w.y1 + H) w.lines.forEach(function (e) { var r = e.getBoundingClientRect(); if (r.width > 2 && r.bottom > 0 && r.top < H) out.push({ l: r.left - 6, r: r.right + 6, t: r.top - 4, b: r.bottom + 4 }); });
    });
    return out;
  }

  /* ---- One picture ------------------------------------------------------------------- */
  var was = null;
  function frame(world, dt) {
    var y = window.scrollY, views = [], main = null, best = 0;
    S.windows.forEach(function (w) {
      var a = w.y - y, b = a + w.h; w.seen = b > 0 && a < H && w.scene && !(w.hidden && w.hidden(y));
      if (!w.seen) { if (w.was && w.leave) w.leave(); w.was = false; return; }
      if (!w.was && w.enter) w.enter(); w.was = true;
      var size = Math.min(H, b) - Math.max(0, a); if (size > best) { best = size; main = w; }
      views.push({ name: w.scene, y0: a, y1: b, w: w });
    });
    fade(y); world.want.words = lines(y);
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
      haze.style.clipPath = 'inset(' + Math.max(0, lead.y0).toFixed(1) + 'px 0 ' + Math.max(0, H - lead.y1).toFixed(1) + 'px 0)';   /* the veil belongs to the land alone */
      if (w.live) w.live(world, y, dt);
      if (intro) intro(world, dt, y, w.title);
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
    intro = function (w, dt, y, named) {   /* named: the name in the sky only shows over the first screen, also for a visitor who scrolls on early */
      if (y > H * .25) quick = 3.2;
      if (!w.paused || true) t += dt * quick;
      var k = w.want, p = clamp((t - .35) / 3.7, 0, 1), c = soft(p), name, i;
      var hero = Object.assign({}, k.shot);
      for (name in topShot) k.shot[name] = lerp(topShot[name], hero[name], name === 'hz' ? smooth(.0, .55, p) : c);
      /* the camera tilts down in an arc, not in a straight line */
      k.shot.az = hero.az - (1 - c) * 0 + Math.sin(c * Math.PI) * -9;
      k.mood = ['dark', k.mood[0], smooth(.10, .86, p)];
      for (i = 0; i < 5; i++) { if (ready[i]) born[i] += dt * quick; var g = clamp((Math.min(t - .75 - [0, .16, .34, .26, .1][i], born[i]) ) / 2.7, 0, 1); k.grow[i] = Math.min(k.grow[i], g); }
      k.nudge = c; k.title = named ? smooth(1.9, 3.6, t) : 0; world.snap = t < .06;
      if (t > 2.35 && !S.opened) open();
      if (p >= 1 && k.grow.every(function (g) { return g >= 1; }) && t >= 3.6) { intro = null; k.nudge = 1; S.playing = false; }
    };
  }

  /* ---- A company's page opens closer in: the light comes on while the camera swings
     down to its land and the land grows out of the salt. -------------------------------- */
  function arrival(i) {
    var t = 0, quick = 1;
    S.opened = false; S.playing = true;
    intro = function (w, dt, y, named) {
      if (y > H * .25) quick = 3.2;
      t += dt * quick;
      var k = w.want, p = clamp((t - .1) / 2.9, 0, 1), c = 1 - Math.pow(1 - p, 3), far = 1 - c, el = k.shot.el;
      k.shot.az += far * -38; k.shot.el = el + far * 24; k.shot.hz -= Math.sin(k.shot.el * RAD) - Math.sin(el * RAD); k.shot.w *= 1 + far * .45; k.shot.h *= 1 + far * .45;
      k.mood = ['dark', k.mood[0], smooth(0, .72, p)]; k.grow[i] = Math.min(k.grow[i], smooth(.02, .9, p)); k.title = named ? smooth(1.1, 2.7, t) : 0; k.nudge = c; w.snap = t < .06;
      if (t > 1.5 && !S.opened) open();
      if (p >= 1 && t >= 2.7) { intro = null; k.nudge = 1; S.playing = false; }
    };
  }
  /* from here on the page is open: the words appear, and films and pours may begin */
  function open() { S.opened = true; document.documentElement.classList.add('is-open'); document.dispatchEvent(new CustomEvent('gg:open')); }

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
    document.documentElement.classList.add('no-3d'); if (canvas) { canvas.remove(); canvas = null; } S.world = null; fade(null); finish(); if (!S.opened) open();
    S.windows.forEach(function (w) { if (w.flat) w.flat(); });
  }
  S.arc = function (i, v) { var a = loader && loader.querySelectorAll('.a')[i]; if (a) a.style.strokeDashoffset = 1 - v; };

  /** names: the companies this page shows. opts.open plays the opening, opts.arrive the
      shorter one of a company's page. opts.wait: open after this many ms at the latest.
      opts.warm: the land comes later on the page, so get it ready behind the loader. */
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
        var low = GG.reduced() || window.scrollY > H * .6 || !(opts.open || opts.arrive);
        if (low) { open(); world.want.title = 1; } else if (opts.open) opening(world); else arrival(ORDER.indexOf(names[0]));
        if (S.onready) S.onready(world);
        if (opts.warm) world.warm(ORDER.indexOf(names[0]));   /* the land appears later on this page: draw it once now, unseen */
        world.start(); requestAnimationFrame(function () { requestAnimationFrame(finish); });
      }
      if (opts.wait) setTimeout(begin, opts.wait);
      setTimeout(function () { if (!begun) { begun = true; flat('the 3D files are taking too long'); } }, 20000);   /* a very slow line: show the page with still pictures */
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
