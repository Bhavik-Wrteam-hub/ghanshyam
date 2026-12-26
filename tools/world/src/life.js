/* Everything that moves by itself: machines, falling sand, lamps, light on the
   crystals, smoke, and the flamingos that winter on the salt flats of Kutch. */
import { AdditiveBlending, BufferAttribute, BufferGeometry, CatmullRomCurve3, Group, InstancedMesh, Mesh, NormalBlending, Object3D, PlaneGeometry, Points, ShaderMaterial, Vector3 } from 'three';
import { baked } from './materials.js';
import { U, COMMON, DIALS } from './light.js';
import { SALT, TAU, V, clamp, ease, lerp, rng, smooth } from './util.js';

/* ---- points of light, dust and sand ------------------------------------------- */
function dots(n, attrs, vert, frag, uniforms, blending = AdditiveBlending) {
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(n * 3), 3));
  for (const k in attrs) g.setAttribute(k, new BufferAttribute(new Float32Array(attrs[k]), attrs[k].length / n));
  const m = new Points(g, new ShaderMaterial({ uniforms: { ...U, ...uniforms }, transparent: true, depthWrite: false, blending, vertexShader: DIALS + vert, fragmentShader: COMMON + frag }));
  m.frustumCulled = false; return m;
}
const SIZE = `float px(float s, vec4 mv){ return s * uPx * projectionMatrix[1][1] / -mv.z; }`;

export function lampGlow(info, d) {
  const n = info.lamps.length, p = info.lamps.flatMap(l => { const v = V(l); return [v.x, v.y, v.z, l[3]]; });
  const m = dots(n, { aP: p }, `attribute vec4 aP; varying float vI; uniform float uLampOn; ${SIZE}
    void main(){ vec4 mv = viewMatrix * modelMatrix * vec4(aP.xyz, 1.); vI = uLampOn * min(1., aP.w / 4.); gl_Position = projectionMatrix * mv; gl_PointSize = px(.62 + .10 * aP.w, mv) * (.96 + .04 * sin(uTime * 3. + aP.x * 9.)); }`,
    `varying float vI; void main(){ if (uClipY > -50.) discard; float r = length(gl_PointCoord - .5) * 2.; float g = pow(max(0., 1. - r), 3.) * .55 + pow(max(0., 1. - r * 3.2), 2.) * 1.1; gl_FragColor = vec4(finish(uLampCol * .42) * g * vI, 1.); }`, { uLampOn: d.uLampOn });
  m.renderOrder = 8; return m;
}
export function glints(info, d) {
  const T = info.tips || [], n = T.length, r = rng(5), p = T.flatMap(t => { const v = V(t); return [v.x, v.y, v.z, r()]; });
  const m = dots(n, { aP: p }, `attribute vec4 aP; varying float vI; uniform float uGrow; ${SIZE}
    void main(){ vec4 mv = viewMatrix * modelMatrix * vec4(aP.xyz, 1.); float k = pow(max(0., sin(uTime * (.45 + aP.w * .5) + aP.w * 40.)), 14.); vI = k * smoothstep(.9, 1., uGrow); gl_Position = projectionMatrix * mv; gl_PointSize = px(.9, mv) * (.35 + .65 * k); }`,
    `varying float vI; void main(){ if (uClipY > -50.) discard; vec2 q = abs(gl_PointCoord - .5) * 2.; float s = max(0., 1. - q.x * 1.02) * exp(-q.y * 34.) + max(0., 1. - q.y * 1.02) * exp(-q.x * 34.) + exp(-dot(q, q) * 60.); gl_FragColor = vec4(mix(uSunCol, vec3(1.6), .5) * s * vI * .8, 1.); }`, { uGrow: d.uGrow });
  m.renderOrder = 8; return m;
}
export function smoke(at, d) {
  const n = 26, r = rng(9), m = dots(n, { aS: Array.from({ length: n }, (_, i) => [i / n, r(), r()]).flat() }, `attribute vec3 aS; varying float vI, vR; uniform vec3 uAt; uniform float uGrow; ${SIZE}
    void main(){ float t = fract(aS.x + uTime * .045); vec3 p = uAt + vec3(t * t * 1.5 + (aS.y - .5) * .5 * t, t * 2.1, -t * .5 + (aS.z - .5) * .5 * t); vec4 mv = viewMatrix * modelMatrix * vec4(p, 1.); vI = smoothstep(0., .1, t) * pow(1. - t, 1.6) * smoothstep(.95, 1., uGrow); vR = aS.y * 9.; gl_Position = projectionMatrix * mv; gl_PointSize = px(.22 + t * 1.25, mv); }`,
    `varying float vI, vR; void main(){ if (uClipY > -50.) discard; vec2 q = gl_PointCoord - .5; float r = length(q) * 2.; float a = smoothstep(1., .1, r) * (.55 + .45 * vn(q * 5. + vR)); vec3 c = uAmbT * .85 + uSunCol * .32 + uLampCol * .02; gl_FragColor = vec4(finish(c), a * vI * .30); }`, { uAt: { value: V(at) }, uGrow: d.uGrow }, NormalBlending);
  m.renderOrder = 7; return m;
}
/* sand running off the belt onto its cone, then sliding down the face */
export function sandfall(info, d, small) {
  const n = small ? 420 : 900, r = rng(3), a = []; for (let i = 0; i < n; i++) a.push(r(), r(), r(), i < n * .55 ? 0 : 1);
  const m = dots(n, { aS: a }, `attribute vec4 aS; varying float vI; uniform vec3 uA, uB; uniform float uGrow; ${SIZE}
    void main(){ float t = fract(aS.x + uTime * (aS.w < .5 ? 1.15 : .16 + .1 * aS.y)); vec3 p;
      if (aS.w < .5) { p = mix(uA, uB, t * t); p.xz += (aS.yz - .5) * mix(.05, .10, t); vI = 1.; }
      else { float g = aS.y * 6.283; float q = t * (.5 + 1.4 * aS.z); p = uB + vec3(cos(g) * q, -.02 - q * .70 + .015, sin(g) * q); vI = smoothstep(0., .08, t) * smoothstep(1., .5, t) * .8; }
      vec4 mv = viewMatrix * modelMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; gl_PointSize = max(1.2, px(aS.w < .5 ? .030 : .022, mv)); vI *= smoothstep(.97, 1., uGrow); }`,
    `varying float vI; void main(){ if (uClipY > -50.) discard; float r = length(gl_PointCoord - .5) * 2.; vec3 c = vec3(.95, .92, .85) * (uAmbT * .8 + uSunCol * .72 + uLampCol * .05); gl_FragColor = vec4(finish(c), smoothstep(1., .5, r) * vI * .85); }`, { uA: { value: V(info.stream) }, uB: { value: V([info.peak[0], info.peak[1], info.peak[2] - .02]) }, uGrow: d.uGrow }, NormalBlending);
  m.renderOrder = 6; return m;
}
/* a soft shade under anything that drives */
function blob(w, l) {
  const m = new Mesh(new PlaneGeometry(l, w).rotateX(-Math.PI / 2), new ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, uniforms: { uClipY: U.uClipY },
    vertexShader: `varying vec2 q; void main(){ q = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`, fragmentShader: `varying vec2 q; uniform float uClipY; void main(){ if (uClipY > -50.) discard; vec2 a = abs(q); float d = length(max(a - vec2(.55, .45), 0.)) / .5; gl_FragColor = vec4(.03, .035, .05, smoothstep(1., 0., d) * .55); }` }));
  m.renderOrder = 1; m.position.y = .012; m.frustumCulled = false; return m;
}

/* ---- machines ------------------------------------------------------------------ */
export function makeLife(island, parts, small) {
  const T = parts.geo, L = parts.light, things = [];
  const piece = (s, geo, defs = ['LIVE'], extra) => new Mesh(geo, baked(geo, L, s.d, defs, null, extra));
  const solo = (s, m, parent = s.g) => { m.frustumCulled = false; parent.add(m); return m; };

  /* a truck goes out loaded, turns, and comes back empty */
  function truck(s, o) {
    let P = s.info.road.map(V); if (o.flip) P.reverse(); const c = new CatmullRomCurve3(P, false, 'centripetal'), len = c.getLength() * (o.to - o.from);
    const g = new Group(), full = piece(s, T.truck), empty = piece(s, T.truck_empty); [full, empty].forEach(m => solo(s, m, g)); g.add(blob(.52, 1.35)); g.scale.setScalar(o.scale || 1); s.g.add(g);
    const go = len / (o.speed || .52), turn = 2.2, wait = 2.4, total = (go + turn + wait) * 2, p = new Vector3(), t = new Vector3(), aim = new Object3D();
    let yaw = null;
    things.push({ s, step(time, dt) {
      const on = clamp((s.d.uGrow.value - .92) / .08); g.visible = on > 0; if (!on) return;
      let q = (time + o.phase * total) % total, back = q > total / 2; if (back) q -= total / 2;
      const k = ease.inOut(clamp((q - turn - wait) / go)) * .35 + clamp((q - turn - wait) / go) * .65, u = back ? 1 - k : k, a = lerp(o.from, o.to, u);
      c.getPointAt(a, p); c.getTangentAt(a, t); if (back) t.negate();
      const want = Math.atan2(-t.z, t.x), flat = Math.hypot(t.x, t.z), pitch = Math.atan2(t.y, flat);
      if (q < turn) { const e = ease.inOut(q / turn); yaw = want + Math.PI * (1 - e) * (o.side || 1); } else yaw = want;
      full.visible = !back && q > turn + wait * .6; empty.visible = !full.visible;
      g.position.set(p.x, p.y + .004 + Math.sin(time * 23) * .0016, p.z); aim.rotation.set(0, yaw, pitch, 'YXZ'); g.quaternion.copy(aim.quaternion); g.scale.setScalar((o.scale || 1) * ease.out(on));
    } });
  }
  function digger(s) {
    const g = new Group(), at = V(s.info.dig); g.position.copy(at); s.g.add(g); g.add(blob(.5, .8));
    const base = solo(s, piece(s, T.ex_base), g), house = solo(s, piece(s, T.ex_house), g), boom = solo(s, piece(s, T.ex_boom), house), stick = solo(s, piece(s, T.ex_stick), boom), bucket = solo(s, piece(s, T.ex_bucket), stick);
    base.rotation.y = .7; boom.position.set(.13, .30, .02); stick.position.set(.615, .305, 0); bucket.position.set(.008, -.415, 0);
    /* time, slew, boom, stick, bucket */
    const K = [[0, .75, -.12, .55, .5], [1.5, .75, -.62, .75, .7], [2.8, .75, -.55, -.35, -.5], [3.9, .75, .05, -.30, -.95], [5.8, -2.3, .18, .05, -.95], [6.9, -2.3, .08, .45, .75], [8.0, -2.3, .12, .5, .6], [10, .75, -.12, .55, .5]];
    things.push({ s, step(time) {
      const on = clamp((s.d.uGrow.value - .9) / .1); g.visible = on > 0; g.scale.setScalar(1.12 * ease.out(on)); const t = time % 10; let i = 0; while (i < K.length - 2 && K[i + 1][0] <= t) i++;
      const a = K[i], b = K[i + 1], e = ease.inOut(clamp((t - a[0]) / (b[0] - a[0]))), v = [1, 2, 3, 4].map(k => lerp(a[k], b[k], e));
      house.rotation.y = v[0]; boom.rotation.z = v[1]; stick.rotation.z = v[2]; bucket.rotation.z = v[3];
    } });
  }
  function drums(s) {
    s.info.mills.forEach((c, i) => { const m = solo(s, piece(s, T.drum, ['LIVE', 'SPIN'])), at = V(c); m.position.copy(at); island.put && things.push({ s, step(time) { const on = clamp((s.d.uGrow.value - .45 - i * .05) / .3); m.position.y = at.y - (1 - ease.out(on)) * 1.7; m.rotation.x = time * (i % 2 ? -.55 : .62) + i; m.visible = on > .02; } }); });
  }
  function rake(s) { const m = solo(s, piece(s, T.rake)); const at = V(s.info.rake); things.push({ s, step(time) { const on = clamp((s.d.uGrow.value - .6) / .3); m.visible = on > .02; m.position.set(at.x, at.y - (1 - ease.out(on)) * .8, at.z); m.rotation.y = time * .16; } }); }

  /* ---- flamingos ------------------------------------------------------------------ */
  const birds = new Group(), bd = { uGrow: { value: 1 }, uBakeSun: U.uSunDir, uLampOn: { value: 0 }, uHot: { value: 0 }, uDim: { value: 0 } }, o = new Object3D(), R = rng(11);
  function flock(geo, list, fly) {
    const m = new InstancedMesh(geo, baked(geo, L, bd, fly ? ['LIVE', 'FLY'] : ['LIVE'], null, { double: fly }), list.length); m.frustumCulled = false; m.userData.list = list; birds.add(m); return m;
  }
  const spots = (cx, cz, n, w) => Array.from({ length: n }, () => ({ x: cx + (R() + R() - 1) * w, z: cz + (R() + R() - 1) * w * .7, r: R() * TAU, s: 1.75 + R() * .5, p: R() }));
  const groups = [[12.6, 9.2, 9, 2.2], [-15.2, 6.4, 7, 2.0], [16.8, -2.4, 6, 2.0], [-13.4, -9.6, 7, 2.2]].flatMap((a, g) => spots(...a).map(b => ({ ...b, g })));
  const up = flock(T.bird_up, groups.filter((_, i) => i % 5 !== 1 && i % 5 !== 3)), low = flock(T.bird_low, groups.filter((_, i) => i % 5 === 1 || i % 5 === 3));
  const stand = (m, b, i) => { o.position.set(b.x, SALT, b.z); o.rotation.set(0, b.r, 0); o.scale.setScalar(b.s * Math.max(b.k, 1e-4)); o.updateMatrix(); m.setMatrixAt(i, o.matrix); m.instanceMatrix.needsUpdate = true; };
  [up, low].forEach(m => { m.userData.list.forEach((b, i) => { b.k = 1; stand(m, b, i); }); m.geometry.computeBoundingBox(); const g = m.geometry.boundingBox; m.userData.tall = g.max.y; m.userData.wide = Math.max(g.max.x, -g.min.x, g.max.z, -g.min.z); });
  /* No bird stands behind words, or looks in over the bottom edge while there are words to
     read. One that would is taken off the flats, and comes back only while it is out of the
     picture, so nobody sees it appear. When a third of what is seen of a group has to go, all
     of it goes: one bird left behind looks lost. words: boxes in CSS pixels. */
  const foot = {}, top = {}, side = {}, all = [up, low].flatMap(m => m.userData.list.map((b, i) => ({ m, b, i })));
  function clear(words, spot, W, H, k) {
    const hits = [0, 0, 0, 0], shown = [0, 0, 0, 0];
    for (const { m, b } of all) {
      const q = m.userData.wide * b.s; spot([b.x, SALT, b.z], foot); spot([b.x, SALT + m.userData.tall * b.s, b.z], top);
      let w = Math.abs(spot([b.x + q, SALT, b.z], side).x - foot.x); w = Math.max(w, Math.abs(spot([b.x, SALT, b.z + q], side).x - foot.x));
      const l = foot.x - w, r = foot.x + w; b.seen = foot.front && r > 0 && l < W && foot.y > 0 && top.y < H;
      b.hit = b.seen && words.length > 0 && (foot.y > H || words.some(t => t.l < r && t.r > l && t.t < foot.y && t.b > top.y)); if (b.seen) shown[b.g]++; if (b.hit) hits[b.g]++;
    }
    for (const { m, b, i } of all) {
      if (!b.seen) b.gone = false; else if (b.hit || hits[b.g] && hits[b.g] * 3 >= shown[b.g]) b.gone = true;
      const to = b.gone ? 0 : 1; if (b.k === to) continue;
      b.k = Math.abs(to - b.k) < .02 ? to : lerp(b.k, to, k); stand(m, b, i);
    }
  }
  const nf = small ? 9 : 15, sky = flock(T.bird_fly, Array.from({ length: nf }, (_, i) => { const k = Math.ceil(i / 2), side = i % 2 ? 1 : -1; return { back: k * 1.25 + R() * .3, side: side * k * .95 + (R() - .5) * .3, h: (R() - .5) * .35, p: R() }; }), true);
  /* they cross the far side of the flats, seen from the opening view; when the camera
     goes round to the other side they are gone */
  let show = 1;
  function fly(time) {
    const run = 92, q = (time * 2.05 + 34) % run, on = smooth(0, 6, q) * smooth(run, run - 8, q) * show; sky.visible = on > .01; if (!sky.visible) return;
    sky.userData.list.forEach((b, i) => {
      const s = q - 46 - b.back, x = s, z = -25 - b.side * .9 + s * s * .0042, y = 2.7 + b.h + Math.sin(s * .11 + i) * .22 + Math.sin(q * .05) * .7 + s * .02;
      o.position.set(x, y, z); o.rotation.order = 'YXZ'; o.rotation.set(.06, -Math.atan(s * .0084), .03); o.scale.setScalar(1.55 * on); o.updateMatrix(); sky.setMatrixAt(i, o.matrix);
    }); sky.instanceMatrix.needsUpdate = true;
  }

  const by = n => island.slices.find(s => s.name === n);
  return {
    birds, things, clear,
    flock(az) { show = smooth(.50, .80, Math.cos(az * Math.PI / 180)); },
    /** Call once a slice's own files are in. */
    wake(name) {
      const s = by(name), add = m => s.g.add(m);
      if (name === 'silica') { digger(s); truck(s, { from: .10, to: .93, phase: .1, side: 1 }); add(sandfall(s.info, s.d, small)); }
      if (name === 'kaolin') { rake(s); truck(s, { from: .10, to: .90, phase: .55, flip: true }); }
      if (name === 'minerals') { truck(s, { from: .10, to: .92, phase: .3, flip: true, side: -1 }); add(glints(s.info, s.d)); }
      if (name === 'processors') { drums(s); truck(s, { from: .08, to: .94, phase: .15 }); add(smoke(s.info.stack, s.d)); }
      if (name === 'farm') truck(s, { from: .08, to: .92, phase: .7, scale: .86, speed: .40 });
      add(lampGlow(s.info, s.d));
    },
    step(time, dt) { for (const t of things) if (t.s.ready && t.s.g.visible) t.step(time, dt); fly(time); }
  };
}
