/* The stage: one canvas behind the page. It shows the island, the glass column or
   the globe, each only inside the strip of the page that asks for it (world.views).
   The page says what it wants to see (world.want); the stage eases towards it. */
import { Scene, SRGBColorSpace, LinearSRGBColorSpace, Vector2, Vector3, Vector4, WebGLRenderer, NoToneMapping } from 'three';
import { loadGround, loadPart } from './pack.js';
import { U } from './light.js';
import { setMood, MOODS, rgb } from './moods.js';
import { KEYS, SHOT, makeCamera, mixShot } from './camera.js';
import { makeIsland } from './island.js';
import { makeHeadline, makeSky } from './sky.js';
import { makeSalt } from './salt.js';
import { makeLife } from './life.js';
import { makeGlobe } from './globe.js';
import { makeColumn } from './column.js';
import { makeSieve } from './sieve.js';
import { FIFTH, ORDER, RAD, SALT, V, clamp, damp, ease, hex, lerp, smooth } from './util.js';

/* where each company's label hangs, in its slice's own space (Blender axes) */
const ANCHOR = { silica: [.95, -6.35, 1.15], kaolin: [1.7, -7.6, 1.0], minerals: [-2.35, -6.0, 2.6], processors: [2.1, -6.1, 2.5], farm: [-2.0, -7.2, 2.3] };

export function create(canvas, opts = {}) {
  const coarse = matchMedia('(pointer: coarse)').matches || Math.min(innerWidth, innerHeight) < 620, small = opts.small ?? coarse;
  const Q = small ? { dpr: 1.75, crust: 1024, shade: 512, refl: .42, aniso: 4 } : { dpr: 2, crust: 2048, shade: 1024, refl: .5, aniso: 8 };
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance', stencil: false });
  renderer.outputColorSpace = SRGBColorSpace; renderer.toneMapping = NoToneMapping; renderer.autoClear = false; renderer.info.autoReset = true;
  const scene = new Scene(), camera = makeCamera(), sky = makeSky(), head = makeHeadline(), salt = makeSalt(renderer, Q), island = makeIsland(salt.AREA);
  scene.add(sky, head, salt.mesh, island.root); head.userData.u.uInk.value = rgb('#ffffff'); head.userData.u.uFoot.value = rgb('#ffffff');
  let life = null, alive = true, W = 1, H = 1, dpr = 1, scale = 1, raf = 0, last = 0, seen = true, shadeKey = '', focusOnly = null;

  const arr = v => [v, v, v, v, v];
  const want = { shot: { ...SHOT }, mood: ['dark', 'dawn', 0], slide: arr(0), lift: arr(0), hot: arr(0), dim: arr(0), grow: arr(0), lamps: null, rise: 0, title: 0, titleShift: 0, titleFade: 1, spin: 0, refl: 1, wet: null, nudge: 1 };
  const cur = { shot: { ...SHOT }, slide: arr(0), lift: arr(0), hot: arr(0), dim: arr(0), spin: 0, rise: 0 };
  const extra = {};
  const ptr = { x: 0, y: 0, sx: 0, sy: 0, inside: false }, world = { want, cur, camera, renderer, island, ORDER, small, time: 0, paused: false, views: [{ name: 'island', y0: 0, y1: 1e5 }], extra, SHOT, mixShot, MOODS, smooth, clamp, lerp, ease, frameHooks: [] };

  function resize() {
    W = canvas.clientWidth || innerWidth; H = canvas.clientHeight || innerHeight;
    const cap = small ? 2.4e6 : 5.2e6; dpr = Math.min(devicePixelRatio || 1, Q.dpr); if (W * H * dpr * dpr > cap) dpr = Math.sqrt(cap / (W * H)); dpr *= scale;
    renderer.setPixelRatio(dpr); renderer.setSize(W, H, false); const p = renderer.getDrawingBufferSize(new Vector2()); U.uRes.value.copy(p); U.uPx.value = p.y / 2;
    salt.resize(p.x * Q.refl, p.y * Q.refl); world.W = W; world.H = H; shadeKey = '';
  }
  /* slow graphics: draw fewer pixels, then drop the mirror */
  let slow = 0, fast = 0, count = 0;
  function watch(ms) {
    if (++count < 40 || opts.fixed) return; slow = ms > 26 ? slow + 1 : Math.max(0, slow - 2);
    if (slow > 36) { slow = 0; count = 0; if (scale > .62) { scale *= .82; resize(); } else if (want.refl) { want.refl = 0; world.lite = true; } }
  }

  /* draw only inside a strip of the page (CSS pixels from the top) */
  function strip(v) { const a = Math.max(0, v.y0), b = Math.min(H, v.y1); renderer.setRenderTarget(null); renderer.setScissorTest(a > .5 || b < H - .5); renderer.setScissor(0, H - b, W, b - a); renderer.setClearColor(0, 1); renderer.clear(); }
  function draw(dt) {
    world.time += world.paused ? 0 : dt; U.uTime.value = world.time;
    for (const v of world.views) { if (Math.min(H, v.y1) - Math.max(0, v.y0) < .5) continue; if (v.name === 'island') island_(dt, v); else if (extra[v.name]) { const e = extra[v.name]; e.dpr = dpr; e.update(world.time, dt, W, H, world.freeze); strip(v); renderer.render(e.scene, e.cam); } }
    renderer.setScissorTest(false);
  }
  function island_(dt, view) {
    const snap = opts.snap || world.snap, k = snap ? 1e3 : 9;
    for (const key of KEYS) cur.shot[key] = damp(cur.shot[key], want.shot[key], k, dt);
    const m = setMood(...want.mood); if (want.wet != null) salt.u.uWet.value = want.wet; else salt.u.uWet.value = m.wet;
    ptr.sx = damp(ptr.sx, ptr.x, 3.2, dt); ptr.sy = damp(ptr.sy, ptr.y, 3.2, dt); cur.spin = damp(cur.spin, want.spin, 7, dt); cur.rise = want.rise;
    let moved = '';
    island.slices.forEach((s, i) => {
      cur.slide[i] = damp(cur.slide[i], want.slide[i], snap ? 1e3 : 7, dt); cur.lift[i] = damp(cur.lift[i], want.lift[i], snap ? 1e3 : 7, dt); cur.hot[i] = damp(cur.hot[i], want.hot[i], 9, dt); cur.dim[i] = damp(cur.dim[i], want.dim[i], snap ? 1e3 : 6, dt);
      const g = s.ready ? want.grow[i] : 0, up = smooth(0, .42, g); s.slide = cur.slide[i]; s.lift = cur.lift[i] - (1 - ease.out(up)) * 3.4; s.g.visible = s.ready && g > .002 && (!focusOnly || focusOnly[i]);
      s.d.uGrow.value = clamp((g - .12) / .88); s.d.uHot.value = cur.hot[i]; s.d.uDim.value = cur.dim[i]; s.d.uLampOn.value = (want.lamps ? want.lamps[i] : m.lamps) * smooth(.8, 1, g);
      salt.slides[i].set(s.slide, Math.max(0, cur.lift[i]), s.g.visible ? up : 0, 1); moved += (s.slide * 60 | 0) + ',' + (s.lift * 60 | 0) + ',' + (g * 90 | 0) + ';';
    });
    const pl = island.plaza; pl.g.visible = !!pl.ready && !focusOnly; pl.d.uGrow.value = 1; pl.d.uDim.value = Math.min(...cur.dim); pl.g.position.y = want.plazaY || 0; salt.u.uRise.value = pl.g.visible ? 1 : 0;
    const nd = want.nudge, dist = camera.userData.apply(cur.shot, W / H, { az: cur.spin - ptr.sx * 3.2 * nd, el: ptr.sy * 1.5 * nd });
    U.uHz.value.set(cur.shot.hz, cur.shot.hw, cur.shot.sky); U.uHaze.value.x += dist; U.uHaze.value.y += dist;
    if (life) { life.birds.visible = want.birds !== false; life.flock(cur.shot.az + cur.spin); life.step(world.time, dt); life.clear(want.words || [], world.spot, W, H, snap ? 1 : 1 - Math.exp(-dt * 9)); }
    renderer.setScissorTest(false);
    island.place(); const key = moved + (m.az * 4 | 0) + salt.u.uRise.value + want.rise; if (key !== shadeKey) { shadeKey = key; salt.shade(island.flats); }
    sky.userData.follow(camera); sky.userData.u.uMoon.value = m.moon;
    const h = head.userData.u; head.visible = want.title > .001 && want.titleFade > .003; h.uShow.value = want.title; h.uShift.value = want.titleShift; h.uFade.value = want.titleFade;
    const refl = want.refl && !world.lite ? 1 : 0; salt.u.uReflOn.value = refl;
    if (refl) salt.reflect(scene, camera, () => { salt.mesh.visible = sky.visible = false; world._t = head.visible; head.visible = false; }, () => { salt.mesh.visible = sky.visible = true; head.visible = world._t; });
    strip(view); renderer.render(scene, camera); world.snap = false;
  }
  function loop(now) {
    raf = requestAnimationFrame(loop); if (!alive || !seen || document.hidden || !world.views.some(v => Math.min(H, v.y1) - Math.max(0, v.y0) > .5)) { last = now; for (const f of world.idleHooks) f(world); return; }
    const ms = now - last; last = now; const dt = Math.min(.05, Math.max(.001, ms / 1000));
    for (const f of world.frameHooks) f(world, dt, now); draw(dt); for (const f of world.afterHooks || []) f(world, dt, now); if (ms < 400) watch(ms);
  }

  /* ---- what the page can ask ----------------------------------------------------- */
  const v = new Vector3(), v4 = new Vector4();
  Object.assign(world, {
    resize, afterHooks: [], idleHooks: [],
    /** Make one of the smaller scenes: open('globe', places), open('column', layers) or open('sieve', { labels }). */
    open(name, data) { return extra[name] ||= name === 'globe' ? makeGlobe(data) : name === 'sieve' ? makeSieve({ small, ...data }) : makeColumn(data); },
    start() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); } }, stop() { cancelAnimationFrame(raf); raf = 0; }, setSeen(x) { seen = x; }, get seen() { return seen; },
    /** Draw one still picture (tests, posters). */
    still(t = 0, steps = 1) { for (let i = 0; i < steps; i++) { for (const f of world.frameHooks) f(world, 1 / 60, 0); draw(1 / 60); } if (t) { world.time = t; draw(.001); } },
    /** Draw a land once, unseen, so its first real picture does not stutter. */
    warm(i) { const v = world.views, g = want.grow[i]; if (!island.slices[i].ready) return; want.grow[i] = 1; world.snap = true; world.views = [{ name: 'island', y0: 0, y1: 1e5 }]; draw(.001); want.grow[i] = g; world.views = v; world.snap = true; },
    point(x, y, inside = true) { ptr.x = clamp(x / W * 2 - 1, -1, 1); ptr.y = clamp(y / H * 2 - 1, -1, 1); ptr.inside = inside; },
    unpoint() { ptr.x = ptr.y = 0; ptr.inside = false; },
    /** Which slice lies under a point of the page (or -1). */
    pick(x, y) {
      v.set(x / W * 2 - 1, 1 - y / H * 2, .5).unproject(camera).sub(camera.position).normalize();
      for (const lvl of [1.4, .2, -1.4]) { const t = (lvl - camera.position.y) / v.y; if (t < 0) continue; const X = camera.position.x + v.x * t, Z = camera.position.z + v.z * t, r = Math.hypot(X, Z); if (r > 2.75 && r < (lvl > 1 ? 8.8 : 10.15)) return ((Math.round(Math.atan2(X, Z) / FIFTH) % 5) + 5) % 5; }
      return -1;
    },
    /** Where a company's label belongs on the page, in CSS pixels. */
    anchor(i, out = {}, raise = 0) {
      const s = island.slices[i], a = ANCHOR[ORDER[i]]; v.copy(V(a)); v.y += raise; v.applyMatrix4(s.g.matrixWorld); v4.set(v.x, v.y, v.z, 1).applyMatrix4(camera.matrixWorldInverse).applyMatrix4(camera.projectionMatrix);
      out.x = (v4.x / v4.w * .5 + .5) * W; out.y = (.5 - v4.y / v4.w * .5) * H; out.front = v4.w > 0; return out;
    },
    spot(p, out = {}) { v4.set(p[0], p[1], p[2], 1).applyMatrix4(camera.matrixWorldInverse).applyMatrix4(camera.projectionMatrix); out.x = (v4.x / v4.w * .5 + .5) * W; out.y = (.5 - v4.y / v4.w * .5) * H; out.front = v4.w > 0; return out; },
    only(list) { focusOnly = list; }, headline: head.userData, rgb, salt,
    /** Fetch the world. done(name, share) is called as each piece arrives. opts.files names another
        file for a company: { silica: 'works' } shows the whole sand plant on its own page. */
    async load(names, done = () => {}) {
      const base = opts.base || 'assets/world/', partsP = loadPart(base, 'parts'), tick = async () => new Promise(r => setTimeout(r, 0));
      const plazaP = opts.noPlaza ? null : loadPart(base, 'plaza');
      const jobs = names.map(async n => {
        const f = opts.files && opts.files[n] || n, [part, tex] = await Promise.all([loadPart(base, f, small), loadGround(base, f, small, Q.aniso)]); done(n, .7);
        renderer.initTexture(tex.col); await tick(); renderer.initTexture(tex.lig); island.addSlice(n, part, tex); life ||= makeLife(island, await partsP, small), life.birds.parent || scene.add(life.birds); life.wake(n); shadeKey = ''; done(n, 1); await tick();
      });
      if (plazaP) jobs.push(plazaP.then(p => { island.addPlaza(p); shadeKey = ''; }));
      await Promise.all(jobs);
      /* compile everything now, not at the first scroll */
      try { await renderer.compileAsync(scene, camera); } catch { renderer.compile(scene, camera); }
      return world;
    },
    dispose() { alive = false; cancelAnimationFrame(raf); renderer.dispose(); }
  });
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); alive = false; opts.onLost && opts.onLost(); });
  resize(); return world;
}
export { SALT, RAD };
