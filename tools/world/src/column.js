/* The glass column: every year of the story is a layer of sand, poured as you scroll. */
import { AdditiveBlending, BufferAttribute, BufferGeometry, CylinderGeometry, Group, Mesh, NormalBlending, PerspectiveCamera, PlaneGeometry, Points, Scene, ShaderMaterial, Vector3 } from 'three';
import { triangle } from './sky.js';
import { RAD, TAU, clamp, damp, lerp, rng } from './util.js';

const NOISE = `float h12(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float h13(vec3 p){ p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float vn(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(mix(h13(i), h13(i+vec3(1,0,0)), f.x), mix(h13(i+vec3(0,1,0)), h13(i+vec3(1,1,0)), f.x), f.y), mix(mix(h13(i+vec3(0,0,1)), h13(i+vec3(1,0,1)), f.x), mix(h13(i+vec3(0,1,1)), h13(i+vec3(1,1,1)), f.x), f.y), f.z); }`;

/* layers: [{ color: [r,g,b] linear, h }]  */
export function makeColumn(layers) {
  const scene = new Scene(), cam = new PerspectiveCamera(22, 1, .1, 120), root = new Group(); scene.add(root);
  const n = layers.length, tops = []; let y = 0; layers.forEach(l => { y += l.h; tops.push(y); }); const FULL = y, R = 1, top = FULL + 1.15;
  const MAX = 14, uTop = new Float32Array(MAX).fill(1e3), uCol = Array.from({ length: MAX }, (_, i) => new Vector3(...(layers[Math.min(i, n - 1)].color))); tops.forEach((t, i) => { uTop[i] = t; });
  const T = { value: 0 }, fill = { value: 0 }, pour = { value: 0 }, px = { value: 1 }, U = { uT: T, uFill: fill, uPour: pour, uTop: { value: uTop }, uCol: { value: uCol }, uHot: { value: 0 } };

  /* which layer a point belongs to: soft, uneven beds, as real sand settles */
  const LAYER = `uniform float uTop[${MAX}]; uniform vec3 uCol[${MAX}]; uniform float uFill, uT, uPour, uHot;
  ${NOISE}
  float edge(int i, vec3 p){ float a = atan(p.x, p.z), s = float(i) * 2.7; return .10 * sin(a + s) + .055 * sin(a * 2. + s * 1.7) + .035 * (vn(vec3(p.xz * 2.4, s)) - .5) * 2.; }
  vec3 sand(vec3 p, out float line){ vec3 c = uCol[0]; line = 1.; int k = 0; for (int i = 0; i < ${n}; i++) { float t = uTop[i] + edge(i, p); float d = p.y - t; if (d > 0.) k = i + 1; line = min(line, smoothstep(.0, .016, abs(d))); }
    k = min(k, ${n - 1}); for (int i = 0; i < ${n}; i++) if (i == k) c = uCol[i];
    float g = vn(p * 95.) * .55 + vn(p * 41.) * .3 + vn(p * vec3(6., 26., 6.)) * .35; c *= .72 + .46 * g; float sp = step(.985, h13(floor(p * 130.))); return c + sp * .22; }
  float heap(float r, float a){ return .24 * uPour * (1. - r * r) - .07 * r + .02 * sin(a * 3. + uFill * 4.) * r; }`;
  const LIGHT = `vec3 lit(vec3 alb, vec3 n){ float k = max(dot(n, normalize(vec3(-.50, .42, .76))), 0.), r = pow(max(dot(n, normalize(vec3(.95, .15, -.25))), 0.), 1.4), b = n.y * .5 + .5; return alb * (vec3(1.30, 1.17, 1.0) * k * 1.06 + vec3(.36, .52, .55) * r * .60 + mix(vec3(.12, .14, .15), vec3(.23, .27, .29), b)); }
  vec3 tone(vec3 c){ c = max(c, 0.); c = c / (1. + c * .32) * 1.10; return mix(c * 12.92, 1.055 * pow(max(c, vec3(1e-5)), vec3(1./2.4)) - .055, step(.0031308, c)); }`;

  const back = new Mesh(triangle(), new ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { uA: { value: 1 }, uX: { value: .3 }, uT: T, uTint: { value: new Vector3(.1, .3, .3) } }, vertexShader: 'varying vec2 q; void main(){ q = position.xy; gl_Position = vec4(position.xy, 1., 1.); }',
    fragmentShader: `varying vec2 q; uniform float uA, uX, uT; uniform vec3 uTint; ${NOISE} void main(){ vec2 p = vec2((q.x - uX) * uA, q.y); float d = length(p * vec2(1., .62)); vec3 c = mix(vec3(.043, .165, .200), vec3(.022, .080, .110), smoothstep(0., 1.9, d)); c += uTint * exp(-d * d * 2.2) * .30; float beam = smoothstep(.75, 0., abs(p.x + (p.y - 1.) * .42 + .1)) * smoothstep(-1.4, 1., q.y); c += vec3(.26, .36, .34) * beam * .15 * (.8 + .2 * vn(vec3(p * 2., uT * .1))); gl_FragColor = vec4(c + (h12(gl_FragCoord.xy) - .5) / 255., 1.); }` }));
  back.frustumCulled = false; back.renderOrder = -9; scene.add(back);

  /* the sand */
  const sideG = new CylinderGeometry(R * .955, R * .955, 1, 128, 1, true).translate(0, .5, 0);
  const side = new Mesh(sideG, new ShaderMaterial({ uniforms: U, vertexShader: `varying vec3 p, n; ${LAYER} void main(){ vec3 q = position; float a = atan(q.x, q.z); q.y *= max(0., uFill + edge(int(floor(uFill)), vec3(q.x, 0., q.z)) * .5 + heap(1., a)); p = q; n = vec3(normalize(position.xz), 0.).xzy; gl_Position = projectionMatrix * modelViewMatrix * vec4(q, 1.); }`,
    fragmentShader: `varying vec3 p, n; ${LAYER} ${LIGHT} void main(){ float l; vec3 c = sand(p, l); c *= .55 + .45 * l; vec3 o = lit(c, normalize(n)); o *= smoothstep(-.1, .55, p.y) * .5 + .5; gl_FragColor = vec4(tone(o), 1.); }` }));
  const V = [], I = [], RR = 26, AA = 96; for (let i = 0; i <= RR; i++) for (let j = 0; j < AA; j++) { const r = i / RR * R * .955, a = j / AA * TAU; V.push(Math.sin(a) * r, 0, Math.cos(a) * r); if (i < RR) { const o = i * AA + j, b = i * AA + (j + 1) % AA; I.push(o, o + AA, b, b, o + AA, b + AA); } }
  const capG = new BufferGeometry(); capG.setAttribute('position', new BufferAttribute(new Float32Array(V), 3)); capG.setIndex(I);
  const cap = new Mesh(capG, new ShaderMaterial({ side: 2, uniforms: U, vertexShader: `varying vec3 p; ${LAYER} void main(){ vec3 q = position; float r = length(q.xz) / .955, a = atan(q.x, q.z); q.y = max(.002, uFill + edge(int(floor(uFill)), vec3(q.x, 0., q.z)) * .5 * r + heap(r, a)); p = q; gl_Position = projectionMatrix * modelViewMatrix * vec4(q, 1.); }`,
    fragmentShader: `varying vec3 p; ${LAYER} ${LIGHT} void main(){ float l; vec3 c = sand(p - vec3(0., .05, 0.), l); vec3 n = normalize(cross(dFdx(p), dFdy(p))); if (n.y < 0.) n = -n; float r = length(p.xz); c *= 1. - .35 * smoothstep(.55, .95, r); gl_FragColor = vec4(tone(lit(c, n)), 1.); }` }));
  side.frustumCulled = cap.frustumCulled = false; root.add(side, cap);

  /* the glass: only its edges and its lights are seen */
  const glassV = 'varying vec3 n, w; varying float y; void main(){ y = position.y; vec4 q = modelMatrix * vec4(position, 1.); w = q.xyz; n = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * q; }';
  const glassF = b => `varying vec3 n, w; varying float y; uniform float uFill; void main(){ vec3 v = normalize(cameraPosition - w), m = normalize(n) * ${b ? '-1.' : '1.'}; vec3 mh = normalize(vec3(m.x, 0., m.z)), vh = normalize(vec3(v.x, 0., v.z)); float f = pow(1. - abs(dot(mh, vh)), 3.); float ang = atan(dot(cross(vh, mh), vec3(0., 1., 0.)), dot(vh, mh));
    float win = smoothstep(.05, .02, abs(ang + .82) - .055) * .85 + smoothstep(.03, .01, abs(ang + .62) - .012) * .5 + smoothstep(.04, .01, abs(ang - .98) - .035) * .42; float air = smoothstep(uFill - .05, uFill + .1, y);
    float a = ${b ? 'f * .30 + .02 * air' : 'f * .62 + win * mix(.20, .42, air) + .018'}; vec3 c = mix(vec3(.62, .90, .92), vec3(1.), win); gl_FragColor = vec4(c, a * smoothstep(${(top + .02).toFixed(2)}, ${(top - .25).toFixed(2)}, y)); }`;
  const gg = new CylinderGeometry(R, R, top + .12, 128, 1, true).translate(0, (top + .12) / 2 - .12, 0);
  const glass = [1, 0].map(b => { const m = new Mesh(gg, new ShaderMaterial({ uniforms: U, side: b ? 1 : 0, transparent: true, depthWrite: false, vertexShader: glassV, fragmentShader: glassF(b) })); m.renderOrder = b ? -2 : 6; m.frustumCulled = false; root.add(m); return m; });
  const rim = new Mesh(new CylinderGeometry(R * 1.03, R * 1.05, .16, 96).translate(0, -.12, 0), new ShaderMaterial({ vertexShader: 'varying vec3 n; void main(){ n = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: `varying vec3 n; ${LIGHT} void main(){ gl_FragColor = vec4(tone(lit(vec3(.72, .46, .08), normalize(n)) + vec3(1., .8, .4) * pow(max(dot(normalize(n), normalize(vec3(-.5, .5, .75))), 0.), 24.) * .7), 1.); }` })); root.add(rim);

  /* a pool of light under it */
  const floor = new Mesh(new PlaneGeometry(14, 14).rotateX(-Math.PI / 2).translate(0, -.2, 0), new ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: 'varying vec2 q; void main(){ q = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'varying vec2 q; void main(){ float d = length(q * 7. - vec2(.9, .3)); float s = exp(-max(length(q * 7.) - 1., 0.) * 2.4); vec3 c = vec3(.18, .46, .46) * exp(-d * .7) * .5; gl_FragColor = vec4(c * (1. - s * .7), exp(-d * .55) * .8 * smoothstep(1., .5, length(q))); }' })); floor.renderOrder = -4; root.add(floor);

  /* the stream: grains falling in a thin line, and the ones that bounce */
  const NP = 1500, r = rng(21), a = new Float32Array(NP * 4); for (let i = 0; i < NP; i++) { a[i * 4] = r(); a[i * 4 + 1] = r(); a[i * 4 + 2] = r(); a[i * 4 + 3] = i < NP * .72 ? 0 : 1; }
  const pg = new BufferGeometry(); pg.setAttribute('position', new BufferAttribute(new Float32Array(NP * 3), 3)); pg.setAttribute('aS', new BufferAttribute(a, 4));
  const grain = new Points(pg, new ShaderMaterial({ uniforms: { ...U, uPx: px, uTopY: { value: top + 1.4 }, uNow: { value: new Vector3(1, 1, 1) } }, transparent: true, depthWrite: false, blending: NormalBlending, vertexShader: `attribute vec4 aS; uniform float uT, uFill, uPour, uPx, uTopY; varying float vA; void main(){ vec3 p; float y0 = uFill + .24 * uPour;
      if (aS.w < .5) { float t = fract(aS.x + uT * (.85 + .1 * aS.y)); float g = aS.z * 6.283, s = (.022 + .050 * t * t) * sqrt(aS.y); p = vec3(cos(g) * s, mix(uTopY, y0, t * t), sin(g) * s); vA = 1.; }
      else { float t = fract(aS.x + uT * (.7 + aS.y * .6)); float g = aS.z * 6.283, q = t * (.12 + .5 * aS.y); p = vec3(cos(g) * q, y0 - .20 * q * q - .02 + sin(t * 3.14) * .10 * aS.y, sin(g) * q); vA = 1. - t; }
      vA *= uPour; vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; gl_PointSize = max(1.6, (.017 + .016 * aS.y) * uPx * projectionMatrix[1][1] / -mv.z); }`,
    fragmentShader: `varying float vA; uniform vec3 uNow; ${LIGHT} void main(){ float d = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(tone(uNow * 1.25), smoothstep(1., .4, d) * vA); }` }));
  grain.frustumCulled = false; grain.renderOrder = 3; root.add(grain);

  /* the body of the stream, behind the loose grains */
  const jet = new Mesh(new CylinderGeometry(1, 1, 1, 14, 1, true).translate(0, .5, 0), new ShaderMaterial({ uniforms: grain.material.uniforms, transparent: true, depthWrite: false, vertexShader: 'uniform float uFill, uPour, uTopY; varying vec3 p; varying float k; void main(){ vec3 q = position; k = q.y; float y0 = uFill + .17 * uPour; q.xz *= mix(.052, .024, k) * uPour; q.y = mix(y0, uTopY, k); p = q; gl_Position = projectionMatrix * modelViewMatrix * vec4(q, 1.); }',
    fragmentShader: `varying vec3 p; varying float k; uniform float uT, uPour; uniform vec3 uNow; ${NOISE} ${LIGHT} void main(){ float v = p.y * 1.4 + uT * (7. - 2.5 * k); float g = vn(vec3(p.x * 60., v * 3.2, p.z * 60.)) * .6 + vn(vec3(p.x * 160., v * 11., 3.)) * .4; float a = smoothstep(.22, .62, g + .16) * uPour; gl_FragColor = vec4(tone(uNow * (.70 + .62 * g)), a * .92); }` }));
  jet.frustumCulled = false; jet.renderOrder = 2; root.add(jet);

  /* dust in the light */
  const ND = 130, dv = new Float32Array(ND * 4); for (let i = 0; i < ND * 4; i++) dv[i] = r(); const dg = new BufferGeometry(); dg.setAttribute('position', new BufferAttribute(new Float32Array(ND * 3), 3)); dg.setAttribute('aS', new BufferAttribute(dv, 4));
  const dust = new Points(dg, new ShaderMaterial({ uniforms: { uT: T, uPx: px, uY: { value: 0 } }, transparent: true, depthWrite: false, blending: AdditiveBlending, vertexShader: 'attribute vec4 aS; uniform float uT, uPx, uY; varying float vA; void main(){ vec3 p = vec3((aS.x - .5) * 9., uY + (fract(aS.y + uT * .012 * (.4 + aS.w)) - .5) * 6., (aS.z - .5) * 6. + 1.); p.x += sin(uT * .2 + aS.w * 20.) * .3; vA = .5 + .5 * sin(uT * .6 + aS.w * 40.); vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; gl_PointSize = max(1.5, (.008 + .02 * aS.w * aS.w) * uPx * projectionMatrix[1][1] / -mv.z); }', fragmentShader: 'varying float vA; void main(){ float d = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vec3(.8, .9, .8) * smoothstep(1., 0., d) * vA * .28, 1.); }' }));
  dust.frustumCulled = false; dust.renderOrder = 7; root.add(dust);

  const want = { t: 0, sx: .28, w: 5.2, wide: 0, turn: 0 }, cur = { t: 0, wide: 0, turn: 0, pour: 0 }, v = new Vector3(), col = new Vector3(); let old = 0;
  return {
    scene, cam, want, tops, FULL, n,
    /** t: 0 = empty, 1 = the first layer full, n = all of them. */
    update(time, dt, W, H, still) {
      T.value = still ? 3 : time; cur.t = still ? want.t : damp(cur.t, want.t, 4.2, dt); cur.wide = still ? want.wide : damp(cur.wide, want.wide, 3.4, dt); cur.turn = damp(cur.turn, want.turn, 4, dt);
      const t = clamp(cur.t, 0, n), i = Math.min(n - 1, Math.floor(t)), f = (i ? tops[i - 1] : 0) + (t - i) * layers[i].h; fill.value = Math.max(.02, f);
      const run = Math.abs(cur.t - old) / Math.max(dt, .001); old = cur.t; cur.pour = still ? (want.t < n - .02 ? 1 : 0) : damp(cur.pour, t >= n - .01 || t < .02 ? 0 : clamp(.35 + run * 3), 5, dt); pour.value = cur.pour;
      col.copy(uCol[i]); grain.material.uniforms.uNow.value.lerp(col, still ? 1 : 1 - Math.exp(-6 * dt)); back.material.uniforms.uTint.value.lerp(v.set(col.x * .35 + .04, col.y * .55 + .10, col.z * .60 + .12), still ? 1 : 1 - Math.exp(-3 * dt));
      const ph = W < H * .8, w = want.w, th = Math.tan(cam.fov * RAD / 2), asp = W / H, near = Math.max(w / (2 * th * asp), 4.4 / (2 * th)), far = Math.max((FULL + 2.6) / (2 * th), ph ? near * .98 : 0), d = lerp(near, far, cur.wide), ly = lerp(f - .25, FULL * .5 + .25, cur.wide), an = (cur.turn + (still ? 0 : Math.sin(time * .22) * 3)) * RAD, el = lerp(13, 5, cur.wide) * RAD;
      cam.aspect = asp; cam.position.set(Math.sin(an) * Math.cos(el) * d, ly + Math.sin(el) * d, Math.cos(an) * Math.cos(el) * d); cam.lookAt(0, ly, 0); cam.updateProjectionMatrix(); cam.projectionMatrix.elements[8] = -want.sx; cam.projectionMatrix.elements[9] = ph ? -.30 : 0; cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert(); cam.updateMatrixWorld();
      back.material.uniforms.uA.value = asp; back.material.uniforms.uX.value = want.sx; dust.material.uniforms.uY.value = ly; px.value = H / 2 * (root.userData.dpr || 1);
    },
    set dpr(x) { root.userData.dpr = x; },
    /** The page position of the glass beside layer i (side: -1 left, 1 right). */
    spot(i, side, W, H, out = {}) { const y0 = i ? tops[i - 1] : 0; v.set(0, (y0 + tops[i]) / 2, 0); const e = cam.matrixWorld.elements; v.x += e[0] * side * R; v.z += e[2] * side * R; v.project(cam); out.x = (v.x * .5 + .5) * W; out.y = (.5 - v.y * .5) * H; out.full = clamp((fill.value - y0) / layers[i].h); return out; }
  };
}
