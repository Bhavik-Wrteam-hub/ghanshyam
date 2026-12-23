/* The globe: where the materials go. Kutch in the middle, routes to every market. */
import { AdditiveBlending, BufferAttribute, BufferGeometry, Group, Mesh, PerspectiveCamera, Points, Scene, ShaderMaterial, SphereGeometry, Vector3 } from 'three';
import DOTS from './dots.js';
import { triangle } from './sky.js';
import { RAD, clamp, damp, ease, smooth } from './util.js';

const at = (lon, lat, r = 1) => new Vector3(Math.cos(lat * RAD) * Math.sin(lon * RAD) * r, Math.sin(lat * RAD) * r, Math.cos(lat * RAD) * Math.cos(lon * RAD) * r);
const HOME = [69.67, 23.25];

export function makeGlobe(places) {
  const scene = new Scene(), cam = new PerspectiveCamera(26, 1, .1, 50), globe = new Group(); scene.add(globe);
  const T = { value: 0 }, show = { value: 0 }, px = { value: 1 }, hot = { value: -1 };

  /* the night behind it */
  const back = new Mesh(triangle(), new ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { uA: { value: 1 }, uC: { value: new Vector3(.5, .5, 1) }, uT: T },
    vertexShader: 'varying vec2 q; void main(){ q = position.xy; gl_Position = vec4(position.xy, 1., 1.); }',
    fragmentShader: `varying vec2 q; uniform float uA, uT; uniform vec3 uC; float h(vec2 p){ vec3 a = fract(vec3(p.xyx)*.1031); a += dot(a, a.yzx+33.33); return fract((a.x+a.y)*a.z); }
    void main(){ vec2 p = (q - uC.xy) * vec2(uA, 1.); float d = length(p); vec3 c = mix(vec3(.027, .118, .165), vec3(.016, .066, .102), smoothstep(.2, 2.2, d));
      c += vec3(.10, .42, .44) * exp(-max(d - uC.z, 0.) * 4.2) * .34; vec2 g = q * vec2(uA, 1.) * 70., i = floor(g); float r = h(i); float s = smoothstep(.10, 0., length(fract(g) - .5)) * step(.985, r); c += vec3(.7, .85, .9) * s * (.35 + .35 * sin(uT * (1. + r * 40.) + r * 900.));
      gl_FragColor = vec4(c + (h(gl_FragCoord.xy) - .5) / 255., 1.); }` }));
  back.frustumCulled = false; back.renderOrder = -5; scene.add(back);

  /* the ball: deep water, a lit edge */
  globe.add(new Mesh(new SphereGeometry(.995, 96, 64), new ShaderMaterial({ vertexShader: 'varying vec3 n, v; void main(){ vec4 w = modelMatrix * vec4(position, 1.); n = normalize(mat3(modelMatrix) * normal); v = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `varying vec3 n, v; void main(){ float f = 1. - max(dot(normalize(n), normalize(v)), 0.); float l = max(dot(normalize(n), normalize(vec3(-.5, .55, .7))), 0.);
      vec3 c = mix(vec3(.030, .130, .175), vec3(.050, .235, .280), l) + vec3(.16, .56, .55) * pow(f, 3.4) * .8; gl_FragColor = vec4(c, 1.); }` })));

  /* land */
  const raw = Uint8Array.from(atob(DOTS), c => c.charCodeAt(0)), u16 = new Uint16Array(raw.buffer), n = u16.length / 2, pos = new Float32Array(n * 3), inf = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) { const lon = u16[i * 2] / 65535 * 360 - 180, near = u16[i * 2 + 1] & 1, lat = (u16[i * 2 + 1] >> 1) / 32767 * 180 - 90, p = at(lon, lat); p.toArray(pos, i * 3); inf[i * 2] = near ? .0054 : .0080; inf[i * 2 + 1] = p.distanceTo(at(...HOME)); }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(pos, 3)); g.setAttribute('aI', new BufferAttribute(inf, 2));
  const land = new Points(g, new ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uT: T, uShow: show, uPx: px }, vertexShader: `attribute vec2 aI; uniform float uShow, uPx, uT; varying float vA, vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vec3 v = normalize(cameraPosition - w.xyz); float f = dot(normalize(w.xyz), v);
      float s = smoothstep(0., .25, uShow * 2.6 - aI.y); vA = s * smoothstep(.02, .34, f); float wave = fract(uT * .11) * 2.4; vW = exp(-pow((aI.y - wave) * 9., 2.)) * smoothstep(1.7, .2, wave); vec4 mv = viewMatrix * w; gl_Position = projectionMatrix * mv; gl_PointSize = max(1.4, aI.x * (1. + .5 * vW) * uPx * projectionMatrix[1][1] * 2. / -mv.z); }`,
    fragmentShader: `varying float vA, vW; void main(){ float r = length(gl_PointCoord - .5) * 2.; float a = smoothstep(1., .72, r) * vA; if (a < .01) discard; gl_FragColor = vec4(mix(vec3(.45, .74, .72), vec3(1., .86, .50), vW * .85), a * (.62 + .38 * vW)); }` }));
  land.frustumCulled = false; globe.add(land);

  /* routes: a line that rises over the sea, and a light that travels along it */
  const N = 72, home = at(...HOME), rib = [], len = places.length;
  places.forEach((p, k) => {
    const b = at(p.lon, p.lat), ang = home.angleTo(b), arc = i => { const t = i / N, s = Math.sin(ang) || 1e-5, q = home.clone().multiplyScalar(Math.sin((1 - t) * ang) / s).addScaledVector(b, Math.sin(t * ang) / s); return q.multiplyScalar(1.002 + Math.sin(t * Math.PI) * ang * .20); };
    const V = [], A = [], I = [];
    for (let i = 0; i <= N; i++) { const c = arc(i), d = arc(Math.min(N, i + 1)).sub(arc(Math.max(0, i - 1))).normalize(), side = d.cross(c).normalize(); for (const s of [-1, 1]) { V.push(c.x, c.y, c.z); A.push(side.x * s, side.y * s, side.z * s, i / N); } if (i < N) { const o = i * 2; I.push(o, o + 1, o + 2, o + 1, o + 3, o + 2); } }
    const q = new BufferGeometry(); q.setAttribute('position', new BufferAttribute(new Float32Array(V), 3)); q.setAttribute('aS', new BufferAttribute(new Float32Array(A), 4)); q.setIndex(I);
    const u = { uT: T, uShow: show, uK: { value: k / len }, uOn: { value: 0 }, uW: { value: p.sea ? .0040 : .0024 }, uSea: { value: p.sea ? 1 : 0 } };
    const m = new Mesh(q, new ShaderMaterial({ side: 2, transparent: true, depthWrite: false, uniforms: u, vertexShader: 'attribute vec4 aS; uniform float uW, uOn; varying float t, e; void main(){ t = aS.w; e = sign(aS.x + aS.y * 1.3 + aS.z * 1.7); gl_Position = projectionMatrix * modelViewMatrix * vec4(position + aS.xyz * uW * (1. + uOn * .9), 1.); }',
      fragmentShader: `uniform float uT, uShow, uK, uOn, uSea; varying float t; void main(){ float head = clamp(uShow * 2.4 - .8 - uK * .6, 0., 1.); if (t > head) discard; float run = fract(uT * (.16 + .05 * uSea) + uK * 5.3); float d = run - t; float glow = d > 0. ? exp(-d * 9.) : 0.;
        vec3 c = mix(vec3(.36, .78, .66), vec3(.95, .76, .32), uSea); gl_FragColor = vec4(mix(c, vec3(1., .96, .82), glow * .8), .34 + .30 * uOn + glow * .85); }` }));
    m.frustumCulled = false; globe.add(m); rib.push(u);
  });
  /* the pins: a disc that breathes */
  const pins = [{ lon: HOME[0], lat: HOME[1], home: 1 }, ...places], pp = [], pi = []; pins.forEach((p, i) => { const v = at(p.lon, p.lat, 1.004); pp.push(v.x, v.y, v.z); pi.push(p.home ? 1 : p.sea ? .62 : .42, i - 1); });
  const pg = new BufferGeometry(); pg.setAttribute('position', new BufferAttribute(new Float32Array(pp), 3)); pg.setAttribute('aI', new BufferAttribute(new Float32Array(pi), 2));
  const pin = new Points(pg, new ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, uniforms: { uT: T, uShow: show, uPx: px, uHot: hot }, vertexShader: `attribute vec2 aI; uniform float uPx, uShow, uHot; varying float vA, vI, vH; void main(){ vec4 w = modelMatrix * vec4(position, 1.); float f = dot(normalize(w.xyz), normalize(cameraPosition - w.xyz)); vI = aI.x; vH = aI.y < -.5 ? 1. : 1. - step(.5, abs(uHot - aI.y)); vA = smoothstep(.05, .25, f) * smoothstep(.45, .8, uShow); vec4 mv = viewMatrix * w; gl_Position = projectionMatrix * mv; gl_PointSize = (.052 * aI.x + .012 * vH) * 2.4 * uPx * projectionMatrix[1][1] / -mv.z; }`,
    fragmentShader: `varying float vA, vI, vH; uniform float uT; void main(){ float r = length(gl_PointCoord - .5) * 2.; float core = smoothstep(.34, .28, r), t = fract(uT * .45 + vI); float ring = smoothstep(.05, 0., abs(r - .34 - t * .6)) * (1. - t) * step(.9, vI + vH); vec3 c = vI > .9 ? vec3(1., .80, .30) : vI > .5 ? vec3(1., .88, .60) : vec3(.62, .93, .82); gl_FragColor = vec4(c, (core + ring * .8) * vA); }` }));
  pin.frustumCulled = false; pin.renderOrder = 4; globe.add(pin);

  const st = { lon: 58, lat: 14, vlon: 0, drag: false }, want = { lon: 58, lat: 14, dist: 3.1, sx: 0, sy: 0, show: 0 }, v = new Vector3();
  return {
    scene, cam, want, st, hot, places,
    turn(dx, dy) { want.lon -= dx * .16; want.lat = clamp(want.lat + dy * .12, -28, 48); st.vlon = -dx * .16; },
    update(time, dt, W, H, still) {
      T.value = still ? 6 : time; show.value = damp(show.value, want.show, 1.7, dt); if (still) show.value = want.show;
      if (!st.drag) { want.lon += st.vlon * dt * 22; st.vlon *= Math.exp(-dt * 3); }
      st.lon = damp(st.lon, want.lon, 7, dt); st.lat = damp(st.lat, want.lat, 7, dt); const sway = still ? 0 : Math.sin(time * .16) * 2.2;
      const dir = at(st.lon + sway, st.lat); cam.aspect = W / H; const d = want.dist * (1 + (1 - ease.out(show.value)) * .35); cam.position.copy(dir).multiplyScalar(d); cam.up.set(0, 1, 0); cam.lookAt(0, 0, 0); cam.updateProjectionMatrix(); cam.projectionMatrix.elements[8] = -want.sx; cam.projectionMatrix.elements[9] = -want.sy; cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert(); cam.updateMatrixWorld();
      back.material.uniforms.uA.value = W / H; const th = Math.tan(cam.fov * RAD / 2); back.material.uniforms.uC.value.set(want.sx, want.sy, 1 / Math.sqrt(d * d - 1) / th);
      px.value = H / 2 * (globe.userData.dpr || 1); rib.forEach((u, i) => { u.uOn.value = damp(u.uOn.value, hot.value === i ? 1 : 0, 9, dt); });
    },
    set dpr(x) { globe.userData.dpr = x; },
    spot(i, W, H, out = {}) { const p = i < 0 ? { lon: HOME[0], lat: HOME[1] } : places[i]; v.copy(at(p.lon, p.lat)); const f = v.dot(cam.position.clone().sub(v).normalize()); v.project(cam); out.x = (v.x * .5 + .5) * W; out.y = (.5 - v.y * .5) * H; out.a = smooth(.04, .25, f) * smooth(.75, .98, show.value); return out; }
  };
}
export { AdditiveBlending };
