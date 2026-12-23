/* The sieve test: two clear laboratory sieves over a pan, on a shaker. How far the test has
   come (0 to 1) decides where every grain is, so letting go too early lets the sand climb back.
   When the lot is done the sieves part, and each one shows what it held back. */
import { BufferAttribute, CanvasTexture, CircleGeometry, CylinderGeometry, Group, IcosahedronGeometry, InstancedBufferAttribute, InstancedBufferGeometry, LatheGeometry, Mesh, NoColorSpace, PerspectiveCamera, PlaneGeometry, Scene, ShaderMaterial, TorusGeometry, Vector2, Vector3 } from 'three';
import { triangle } from './sky.js';
import { RAD, TAU, clamp, damp, lerp, rng, smooth } from './util.js';

/* heights: the pan, the fine sieve, the coarse sieve, the lid. GAP: how far they part. */
const PAN = .03, M2 = .42, M1 = 1.25, E = [[0, .35], [.35, 1.17], [1.17, 2.06], [2.06, 2.13]], GAP = .40, HEAP = .46;

/* a bright room: white ceiling, a large lamp on the left, a small one on the right */
const ROOM = `vec3 room(vec3 r){ vec3 c = mix(vec3(.50, .535, .545), vec3(.92, .955, .975), smoothstep(-.22, .42, r.y)); c *= 1. - .52 * exp(-pow((r.y + .03) / .11, 2.));
  c += vec3(1., .97, .92) * smoothstep(.80, .91, dot(r, normalize(vec3(-.72, .34, .60)))) * .9; return c + vec3(.45, .52, .56) * smoothstep(.88, .96, dot(r, normalize(vec3(.92, .12, .34)))) * .6; }
float key(vec3 n){ return max(dot(n, normalize(vec3(-.52, .62, .58))), 0.); }`;
const V = 'varying vec3 n, w; varying vec2 q; void main(){ vec4 p = modelMatrix * vec4(position, 1.); w = p.xyz; q = uv; n = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * p; }';
const F = body => `varying vec3 n, w; varying vec2 q; ${ROOM} void main(){ vec3 N = normalize(n), v = normalize(cameraPosition - w); ${body} }`;
const metal = (r, g, b) => new ShaderMaterial({ vertexShader: V, fragmentShader: F(`vec3 c = max(room(reflect(-v, N)), vec3(.62) * smoothstep(.9, 1., dot(N, v))) * vec3(${r}, ${g}, ${b}); c *= .80 + .26 * key(N); gl_FragColor = vec4(c, 1.);`) });

function plate(text) {   /* the printed label on a sieve */
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 128; const g = cv.getContext('2d'); g.fillStyle = '#0a2a32'; g.font = '680 76px "Mona Sans", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 256, 66);
  const t = new CanvasTexture(cv); t.colorSpace = NoColorSpace; return t;
}

export function makeSieve(o = {}) {
  const scene = new Scene(), cam = new PerspectiveCamera(20, 1, .1, 80), root = new Group(), lay = [0, 1, 2, 3].map(() => new Group()); scene.add(root); root.add(...lay);
  const U = { uP: { value: 0 }, uOpen: { value: 0 }, uShake: { value: 0 }, uT: { value: 0 } }, steel = metal('.94', '.96', '.97'), brass = metal('1.02', '.76', '.30');

  /* the page behind it, a little lighter round the tower */
  const back = new Mesh(triangle(), new ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { uC: { value: new Vector2() }, uA: { value: 1 } }, vertexShader: 'varying vec2 q; void main(){ q = position.xy; gl_Position = vec4(position.xy, 1., 1.); }',
    fragmentShader: 'varying vec2 q; uniform vec2 uC; uniform float uA; void main(){ float d = length((q - uC) * vec2(uA, 1.)); vec3 c = mix(vec3(.990, .995, .996), vec3(.957, .969, .973), smoothstep(.1, 1.25, d)); gl_FragColor = vec4(c + (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5) - .5) / 255., 1.); }' }));
  back.frustumCulled = false; back.renderOrder = -9; scene.add(back);
  const floor = new Mesh(new PlaneGeometry(9, 9).rotateX(-Math.PI / 2).translate(0, -.80, 0), new ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: V, fragmentShader: 'varying vec3 n, w; varying vec2 q; void main(){ float d = length(w.xz * vec2(1., 1.) - vec2(.16, -.10)), a = exp(-max(d - 1.02, 0.) * 2.1) * .42 + exp(-max(length(w.xz) - 1.1, 0.) * 9.) * .22; gl_FragColor = vec4(.035, .155, .190, a * smoothstep(4.4, 2.6, d)); }' }));
  floor.renderOrder = -8; scene.add(floor);

  /* the shaker: enamel, a dial and two small lamps */
  const drum = [[0, -.72], [1.10, -.72], [1.17, -.66], [1.19, -.58], [1.19, -.16], [1.17, -.09], [1.11, -.04], [1.03, -.02], [1.03, 0], [0, 0]].map(p => new Vector2(...p));
  root.add(new Mesh(new LatheGeometry(drum, 120), new ShaderMaterial({ vertexShader: V, side: 2, fragmentShader: F('if (dot(N, v) < 0.) N = -N; float f = .04 + .50 * pow(1. - max(dot(N, v), 0.), 4.); vec3 c = vec3(.035, .440, .315) * (.46 + .78 * key(N)); c = mix(c, room(reflect(-v, N)), f); c = mix(c, vec3(.88, .65, .15) * (.7 + .5 * key(N)), smoothstep(.012, .006, abs(w.y + .60)) * step(1.1, length(w.xz))); gl_FragColor = vec4(c, 1.);') })));
  for (let i = 0; i < 4; i++) { const a = (45 + i * 90) * RAD, f = new Mesh(new CylinderGeometry(.13, .15, .10, 24), metal('.30', '.36', '.38')); f.position.set(Math.sin(a) * .86, -.76, Math.cos(a) * .86); root.add(f); }
  const dial = new Mesh(new CylinderGeometry(.135, .15, .10, 40).rotateX(Math.PI / 2), brass); dial.position.set(0, -.34, 1.225); root.add(dial);
  const mark = new Mesh(new CylinderGeometry(.012, .012, .10, 8).translate(0, .05, 0), metal('.12', '.2', '.22')); mark.position.set(0, -.34, 1.278); root.add(mark);
  const lamp = new Mesh(new CircleGeometry(.030, 20), new ShaderMaterial({ uniforms: U, vertexShader: V, fragmentShader: 'uniform float uShake, uOpen; void main(){ gl_FragColor = vec4(mix(mix(vec3(.10, .22, .20), vec3(1., .78, .28), uShake), vec3(.55, 1., .78), uOpen), 1.); }' })); lamp.position.set(.30, -.34, 1.162); lamp.rotation.y = .25; root.add(lamp);

  /* the rods that hold the sieves together */
  const rods = [-1, 1].map(s => { const m = new Mesh(new CylinderGeometry(.032, .032, 1, 20).translate(0, .5, 0), steel); m.position.set(s * 1.13, -.06, 0); root.add(m); return m; }), bar = new Group(); root.add(bar);
  bar.add(new Mesh(new CylinderGeometry(.045, .045, 2.42, 24).rotateZ(Math.PI / 2), steel)); [-1, 0, 1].forEach(s => { const m = new Mesh(new CylinderGeometry(s ? .085 : .15, s ? .095 : .17, s ? .15 : .12, 32), brass); m.position.set(s * 1.13, s ? .06 : .08, 0); bar.add(m); });

  /* the clear walls, with steel round their edges */
  const wall = b => new ShaderMaterial({ side: b ? 1 : 0, transparent: true, depthWrite: false, vertexShader: V, fragmentShader: F(`vec3 m = N * ${b ? '-1.' : '1.'}, mh = normalize(vec3(m.x, 0., m.z)), vh = normalize(vec3(v.x, 0., v.z)); float f = pow(1. - abs(dot(mh, vh)), 2.6), a = atan(dot(cross(vh, mh), vec3(0., 1., 0.)), dot(vh, mh));
    float win = smoothstep(.05, .02, abs(a + .80) - .07) * .95 + smoothstep(.03, .01, abs(a + .60) - .014) * .6 + smoothstep(.04, .01, abs(a - .95) - .04) * .6; vec3 c = mix(vec3(.10, .36, .37), vec3(1.), clamp(win, 0., 1.)); gl_FragColor = vec4(c, ${b ? 'f * .34 + .035' : 'f * .46 + win * .44 + .022'});`) });
  E.slice(0, 3).forEach(([a, b], k) => {
    const g = new CylinderGeometry(1, 1, b - a, 128, 1, true).translate(0, (a + b) / 2, 0); [1, 0].forEach(s => { const m = new Mesh(g, wall(s)); m.renderOrder = s ? 2 : 8; lay[k].add(m); });
    [[a + .035, .07], [b - .03, .06]].forEach(([y, t]) => { const m = new Mesh(new LatheGeometry([[.985, -t / 2], [1.035, -t / 2], [1.045, -t / 2 + .012], [1.045, t / 2 - .012], [1.035, t / 2], [.985, t / 2], [.985, -t / 2]].map(p => new Vector2(...p)), 128), steel); m.position.y = y; lay[k].add(m); });
    if (k) { const p = new Mesh(new CylinderGeometry(1.012, 1.012, .16, 24, 1, true, -.32, .64).translate(0, b - .19, 0), new ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uL: { value: plate((o.labels || ['Mesh 100', 'Mesh 30'])[k - 1]) } }, vertexShader: V, fragmentShader: 'varying vec2 q; uniform sampler2D uL; void main(){ float t = texture2D(uL, q).a; gl_FragColor = vec4(mix(vec3(1.), vec3(.04, .165, .196), t), max(t, .84)); }' })); p.renderOrder = 9; lay[k].add(p); }
  });
  const lidTop = new Mesh(new CircleGeometry(1, 96).rotateX(-Math.PI / 2).translate(0, E[3][0] + .03, 0), new ShaderMaterial({ transparent: true, depthWrite: false, side: 2, vertexShader: V, fragmentShader: F('vec3 r = reflect(-v, vec3(0., 1., 0.)); float g = smoothstep(.10, .0, abs(dot(w.xz, vec2(.8, .6)) + .25) - .16) + smoothstep(.04, .0, abs(dot(w.xz, vec2(.8, .6)) - .12) - .05); gl_FragColor = vec4(mix(vec3(.80, .92, .92), vec3(1.), g), .16 + g * .34);') })); lidTop.renderOrder = 10;
  const lidRim = new Mesh(new TorusGeometry(1.015, .042, 20, 128).rotateX(Math.PI / 2).translate(0, E[3][0] + .02, 0), steel); lay[3].add(lidTop, lidRim);
  lay[0].add(new Mesh(new CircleGeometry(.99, 96).rotateX(-Math.PI / 2).translate(0, PAN - .01, 0), new ShaderMaterial({ vertexShader: V, fragmentShader: F('float d = length(w.xz); float ring = .5 + .5 * sin(d * 190.); vec3 c = room(reflect(-v, normalize(vec3(w.x * .05, 1., w.z * .05 + ring * .02)))) * .86; c *= .72 + .28 * smoothstep(1., .72, d); gl_FragColor = vec4(c, 1.);') })));

  /* woven wire: every thread is drawn, and far away the threads melt into an even grey */
  const weave = (y, step, k) => { const m = new Mesh(new CircleGeometry(.99, 96).rotateX(-Math.PI / 2).translate(0, y, 0), new ShaderMaterial({ transparent: true, depthWrite: false, side: 2, vertexShader: V, fragmentShader: `varying vec3 n, w; varying vec2 q; ${ROOM} float line(float x, float s){ float f = fwidth(x) / s, d = abs(fract(x / s) - .5) * 2.; float t = 1. - smoothstep(.30 - f * 1.4, .30 + f * 1.4, d); return mix(t, .30, smoothstep(.35, 1.1, f)); }
    void main(){ float a = line(w.x, ${step.toFixed(3)}), b = line(w.z, ${step.toFixed(3)}), t = max(a, b); float over = step(.5, fract((floor(w.x / ${step.toFixed(3)}) + floor(w.z / ${step.toFixed(3)})) * .5)); vec3 c = vec3(.44, .50, .52) * (.80 + .45 * mix(a, b, over)); gl_FragColor = vec4(c, t * .92); }` })); m.renderOrder = 4; lay[k].add(m); };
  weave(M2 - .012, .052, 1); weave(M1 - .012, .115, 2);

  /* the lot: coarse grains, sand in spec, fines */
  const small = !!o.small, N = small ? [34, 1500, 340] : [46, 2700, 620], total = N[0] + N[1] + N[2], r = rng(2017), A = new Float32Array(total * 4), B = new Float32Array(total * 4), C = new Float32Array(total * 4);
  const spread = (max, pow) => { for (;;) { const q = Math.sqrt(r()) * max; if (r() < 1 - Math.pow(q / max, pow) + .04) return q; } };
  let i = 0; N.forEach((n, kind) => { for (let k = 0; k < n; k++, i++) {
    const big = kind === 0 ? .066 + r() * .026 : kind === 1 ? (small ? .041 : .034) + r() * .010 : .012 + r() * .007, h = kind ? r() : .25 + .75 * r(), a0 = r() * TAU, a1 = a0 + (r() - .5) * .7;
    A.set([spread(.90, 1.7), a0, h, kind], i * 4); B.set([kind === 0 ? Math.sqrt(r()) * .80 : spread(.90, 1.7), a1, big, r()], i * 4); C.set([Math.sqrt(r()) * .84, a1 + (r() - .5), r(), r()], i * 4);
  } });
  const ico = new IcosahedronGeometry(1, 0), g = new InstancedBufferGeometry(), pv = ico.attributes.position.array.slice(), jr = rng(5), seen = {};
  for (let k = 0; k < pv.length; k += 3) { const id = [pv[k], pv[k + 1], pv[k + 2]].map(x => x.toFixed(2)).join(), m = seen[id] ||= .80 + jr() * .42; pv[k] *= m; pv[k + 1] *= m * .92; pv[k + 2] *= m; }
  g.setAttribute('position', new BufferAttribute(pv, 3)); g.computeVertexNormals(); ico.dispose();
  g.setAttribute('aA', new InstancedBufferAttribute(A, 4)); g.setAttribute('aB', new InstancedBufferAttribute(B, 4)); g.setAttribute('aC', new InstancedBufferAttribute(C, 4)); g.instanceCount = total;
  const grains = new Mesh(g, new ShaderMaterial({
    uniforms: U,
    vertexShader: `attribute vec4 aA, aB, aC; uniform float uP, uOpen, uShake, uT; varying vec3 n, w; varying vec3 vC; varying float vAO;
    mat3 turn(vec3 a, float t){ float c = cos(t), s = sin(t), k = 1. - c; return mat3(a.x*a.x*k+c, a.x*a.y*k+a.z*s, a.x*a.z*k-a.y*s, a.x*a.y*k-a.z*s, a.y*a.y*k+c, a.y*a.z*k+a.x*s, a.x*a.z*k+a.y*s, a.y*a.z*k-a.x*s, a.z*a.z*k+c); }
    float mound(float r){ return ${HEAP.toFixed(2)} * (1. - pow(min(r / .94, 1.), 1.7)); }
    void main(){
      float kind = aA.w, h = aA.z, s = aB.z, f = clamp((uP - .02) / .56, 0., 1.18), f2 = clamp((uP - .46) / .40, 0., 1.22), spin = aC.z * 40., lay = 2., y, rr = aA.x, an = aA.y, rel;
      if (kind < .5) { float t = smoothstep(0., 1., f); rr = mix(aA.x, aB.x, t); an = mix(aA.y, aB.y, t); y = ${M1.toFixed(3)} + s * .8 + max(h - f, 0.) * mound(aA.x); rel = 1.; }
      else {
        float t = clamp((f - h) / .17, 0., 1.); rel = (h - f) / max(1. - f, .05); y = ${M1.toFixed(3)} + s + max(h - f, 0.) * mound(aA.x);
        if (t > 0.) { rr = mix(aA.x, aB.x, t); an = mix(aA.y, aB.y, t); float land = ${M2.toFixed(3)} + s + h * mound(aB.x); y = mix(${M1.toFixed(3)} - s, land, t * t); spin += t * 9.; lay = 1.; rel = mix(1., h / clamp(f - .10, .08, 1.), step(1., t)); }
        if (kind > 1.5) { float u = clamp((f2 - h) / .2, 0., 1.); if (u > 0.) { y = mix(y, ${PAN.toFixed(3)} + s + .10 * h * (1. - aC.x), u * u); rr = mix(rr, aC.x, u); an = mix(an, aC.y, u); lay = 0.; rel = 1.; } }
      }
      vec3 p = vec3(sin(an) * rr, y, cos(an) * rr);
      float hop = uShake * (.35 + .65 * aC.w); p += vec3(sin(uT * 71. + aC.z * 50.), abs(sin(uT * 47. + aC.w * 60.)) * 1.7, cos(uT * 63. + aC.w * 40.)) * .011 * hop; spin += uShake * sin(uT * 19. + aC.z * 30.) * .6;
      p.y += uOpen * ${GAP.toFixed(2)} * lay;
      mat3 m = turn(normalize(vec3(aC.z - .5, aC.w - .4, aB.w - .5)), spin); vec4 q = modelMatrix * vec4(p + m * position * s, 1.);
      n = normalize(mat3(modelMatrix) * (m * normal)); w = q.xyz; vAO = mix(.52, 1., smoothstep(-.1, .75, rel)); if (kind > 1.5) vAO = mix(vAO, .9, .5);
      vC = kind < .5 ? mix(vec3(.84, .72, .54), vec3(.70, .60, .48), aC.z) : kind > 1.5 ? vec3(.93, .90, .85) : mix(vec3(.99, .975, .94), vec3(.955, .905, .80), smoothstep(.45, 1., aC.w)); vC *= .93 + .09 * aC.z;
      gl_Position = projectionMatrix * viewMatrix * q;
    }`,
    fragmentShader: `varying vec3 n, w, vC; varying float vAO; ${ROOM} void main(){ vec3 N = normalize(n), v = normalize(cameraPosition - w); float k = key(N); vec3 c = vC * (vec3(.60, .64, .67) + vec3(.52, .47, .40) * k + vec3(.06, .07, .08) * max(N.x, 0.)); c *= vAO; c += vec3(1., .98, .94) * pow(max(dot(reflect(-v, N), normalize(vec3(-.52, .62, .58))), 0.), 24.) * .5 * vAO; gl_FragColor = vec4(min(c, vec3(1.)), 1.); }`
  }));
  grains.frustumCulled = false; root.add(grains);

  const want = { p: 0, open: 0, shake: 0, turn: 0, sx: .34, sy: 0, fill: .80, full: .90 }, cur = { open: 0, shake: 0, turn: 0 }, v = new Vector3();
  return {
    scene, cam, want,
    update(time, dt, W, H, still) {
      cur.open = still ? want.open : damp(cur.open, want.open, 3.2, dt); cur.shake = still ? want.shake : damp(cur.shake, want.shake, 12, dt); cur.turn = damp(cur.turn, want.turn, 4, dt);
      const e = cur.open * cur.open * (3 - 2 * cur.open), top = E[3][1] + GAP * 3 * e, s = cur.shake; U.uP.value = want.p; U.uOpen.value = e; U.uShake.value = s; U.uT.value = time;
      lay.forEach((l, k) => { l.position.y = GAP * k * e; }); rods.forEach(m => { m.scale.y = top + .12; }); bar.position.y = top + .04;
      root.position.set(Math.sin(time * 74) * .010 * s, Math.abs(Math.sin(time * 37)) * .008 * s, Math.cos(time * 61) * .006 * s); root.rotation.z = Math.sin(time * 52) * .0035 * s; mark.rotation.z = -.9 + s * 1.6 - e * .4;
      const asp = W / H, tall = asp < .82, th = Math.tan(cam.fov * RAD / 2), low = -.86, high = top + .34, size = (high - low) / lerp(want.fill, want.full, e), d = Math.max(size / (2 * th), (tall ? 3.3 : 2.9) / (2 * th * asp * (tall ? .74 : .40))), ly = (low + high) / 2, el = lerp(11, 9, e) * RAD, an = (cur.turn + (still ? 0 : Math.sin(time * .25) * 2.5)) * RAD;
      cam.aspect = asp; cam.position.set(Math.sin(an) * Math.cos(el) * d, ly + Math.sin(el) * d, Math.cos(an) * Math.cos(el) * d); cam.lookAt(0, ly, 0); cam.updateProjectionMatrix();
      cam.projectionMatrix.elements[8] = -want.sx; cam.projectionMatrix.elements[9] = -want.sy; cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert(); cam.updateMatrixWorld(); back.material.uniforms.uC.value.set(want.sx, want.sy + .1); back.material.uniforms.uA.value = asp;
    },
    /** The right edge (or the left one) of a layer on the page: 0 the pan, 1 the fine sieve, 2 the coarse one. */
    spot(k, W, H, out = {}, side = 1) { v.set(0, (E[k][0] + E[k][1]) / 2 + lay[k].position.y, 0); const m = cam.matrixWorld.elements; v.x += m[0] * side * 1.045; v.z += m[2] * side * 1.045; v.project(cam); out.x = (v.x * .5 + .5) * W; out.y = (.5 - v.y * .5) * H; return out; }
  };
}
