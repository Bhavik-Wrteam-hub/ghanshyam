/* The surfaces. Land and buildings carry ray-traced light baked in Blender,
   split into sky, sun and lamps, so one set of files gives every hour of the day.
   Crystals, water and anything that moves are lit live. */
import { ShaderMaterial, FrontSide, BackSide, DoubleSide, CustomBlending, MaxEquation, OneFactor, NoBlending, Vector3, Vector4 } from 'three';
import { U, COMMON, DIALS } from './light.js';

/* where a corner stands, while the world is still growing out of the ground */
const PLACE = /* glsl */`
uniform vec4 uQ; uniform float uGrow; attribute vec4 aGro;
vec3 place(){
  vec3 p = position.xyz * uQ.w + uQ.xyz;
#ifdef GROUND
  float r = length(p.xz), g = clamp(uGrow * 1.75 - (r - 2.75) / 7.25 * .7, 0., 1.); g = 1. + 1.9*pow(g-1.,3.) + .9*pow(g-1.,2.);
  if (p.y > 0.) p.y *= g;
#endif
#ifdef RISE
  float dl = aGro.x * 4., ht = aGro.y * 8. - 1.;
  #ifdef CRYSTAL
  dl = .15 + .3 * fract(ht * 7.31);
  #endif
  float t = clamp((uGrow * 2.1 - .72 - dl * .9) / .5, 0., 1.); t = 1. + 2.3*pow(t-1.,3.) + 1.3*pow(t-1.,2.);
  p.y -= (1. - t) * (max(ht, .2) + .25);
#endif
#ifdef LEAF
  float k = clamp(p.y * .55, 0., 1.3); k *= k;
  p.xz += vec2(sin(uTime*1.15 + p.x*.9 + p.z*.6) + .5*sin(uTime*2.3 + p.z*2.1), cos(uTime*.95 + p.z*.8)) * .017 * k;
#endif
  return p;
}`;

const VERT = /* glsl */`
varying vec3 vW, vN, vP; varying vec2 vUv;
#ifndef GROUND
attribute vec4 aCol, aLig; varying vec4 vCol; varying vec3 vLig;
#endif
void main(){
  vec3 p = place(), nn = normal.xyz;
#ifdef FLY
  { float wd = aGro.x * .6667, an = sin(uTime * 5.2 + instanceMatrix[3].x * .9 + instanceMatrix[3].z * .7) * .62 + .10, sd = sign(p.z); p.y += wd * sin(an) * (1. + wd * .5); p.z -= sd * wd * (1. - cos(an)); nn = normalize(nn + vec3(0., 0., -sd * an * .7)); }
#endif
#ifdef USE_INSTANCING
  p = (instanceMatrix * vec4(p, 1.)).xyz; nn = normalize(mat3(instanceMatrix) * nn);
#endif
  vec4 w = modelMatrix * vec4(p, 1.); vW = w.xyz; vP = p; vN = mat3(modelMatrix) * nn;
#ifdef GROUND
  vUv = vec2(uv.x, 1. - uv.y);
#else
  vCol = aCol; vLig = aLig.rgb;
#endif
  gl_Position = projectionMatrix * viewMatrix * w;
}`;

const FRAG = /* glsl */`
varying vec3 vW, vN, vP; varying vec2 vUv;
uniform vec3 uLS, uBakeSun; uniform float uLampOn, uHot, uDim, uShade, uGrow;
#ifdef GROUND
uniform sampler2D uCol, uLig;
#else
varying vec4 vCol; varying vec3 vLig;
#endif
void main(){
  if (vW.y < uClipY) discard;
  vec3 n = normalize(vN), v = normalize(cameraPosition - vW);
#ifdef GROUND
  vec3 alb = texture2D(uCol, vUv).rgb, L = texture2D(uLig, vUv).rgb; float gloss = 0.;
  /* fine grain the pictures are too small to hold */
  vec2 q = abs(n.y) > .55 ? vP.xz : vec2(vP.x + vP.z * .7, vP.y * 1.6);
  float gr = vn(q * 34.) * .6 + vn(q * 83.) * .4; alb *= .90 + .20 * gr;
#else
  vec3 alb = vCol.rgb; alb = mix(alb / 12.92, pow((alb + .055) / 1.055, vec3(2.4)), step(.04045, alb)); vec3 L = vLig; float gloss = vCol.a;
#endif
  L = L * L * uLS;
#ifdef MATT
  gloss *= .30;      /* the seal keeps its own green, whatever the sky does */
#endif
#ifdef GROUND
  /* while a slice is still growing, nothing stands on it yet to shade it */
  L = mix(vec3(max(L.r, .52), max(L.g, .56), 0.), L, smoothstep(.34, .86, uGrow));
#endif
#ifdef LIVE
  L.g = max(dot(n, uBakeSun), 0.) * uShade;
  #ifdef SPIN
  L.r = .42 + .5 * n.y; L.b = uLampOn * (.10 + .16 * max(n.z, 0.));
  #endif
#endif
  vec3 amb = mix(uAmbS, uAmbT, clamp(n.y * .5 + .5, 0., 1.));
#ifdef LEAF
  L.r = max(L.r, .16) * 1.12; L.g *= 1.12; { float g0 = dot(alb, vec3(.3, .6, .1)); alb = max(mix(vec3(g0), alb, 1.28), 0.) * vec3(.94, 1., .82); }
#endif
  vec3 c = alb * (L.r * amb + L.g * uSunCol + L.b * uLampCol * uLampOn);
#ifdef LEAF
  c += alb * vec3(1.1, 1., .3) * uSunCol * pow(max(dot(-v, uBakeSun), 0.), 3.) * .5 * L.g;
#endif
#ifndef GROUND
  if (gloss > .02) {      /* paint, steel and glass catch the sun and the sky */
    vec3 h = normalize(uBakeSun + v), r = reflect(-v, n); float f = pow(1. - max(dot(n, v), 0.), 4.), vis = smoothstep(.02, .3, L.g);
    c += uSunCol * vis * pow(max(dot(n, h), 0.), mix(24., 160., gloss)) * gloss * 1.1;
    c = mix(c, skyCol(r) * (.35 + .65 * L.r), clamp((.04 + .8 * f) * gloss, 0., .75) * smoothstep(0., .25, L.r + .1));
  }
  c += alb * uLampCol * uLampOn * smoothstep(.93, 1., vLig.b) * 1.6;      /* lamps and lit windows glow */
#else
  /* sun on loose quartz: grains flash as the camera moves */
  vec3 cell = floor(vP * 46.), rd = h33(cell) * 2. - 1.; float br = dot(alb, vec3(.333));
  float fl = smoothstep(.985, 1., dot(normalize(rd + n * .8), normalize(uBakeSun + v))) * step(.55, br) * smoothstep(.3, .8, L.g) * smoothstep(26., 9., distance(cameraPosition, vW) * uPx);
  c += uSunCol * fl * 2.2;
#endif
  c *= 1. + uHot * .13; float lu = dot(c, vec3(.3, .6, .1)); c = mix(c, mix(vec3(lu), uHor * lu * 1.3, .45) * .55, uDim);
  gl_FragColor = outa(c, vW, 1.);
}`;

const CRYSTAL = /* glsl */`
varying vec3 vW, vN, vP; varying vec2 vT;
uniform vec3 uBakeSun, uGlowAt; uniform float uLampOn, uHot, uDim, uBack;
float box(vec3 d, vec3 a, vec3 u, vec2 s){ float z = dot(d, a); if (z < 0.) return 0.; vec3 w = cross(a, u); vec2 q = abs(vec2(dot(d, u), dot(d, w)) / z) / s; return smoothstep(1., .82, max(q.x, q.y)); }
/* a small photo studio round the stones: the sky, tall soft windows of light, and dark flags between them */
vec3 studio(vec3 d){
  vec3 c = skyCol(vec3(d.x, abs(d.y) * .8 + uHz.x, d.z)) * (.30 + .52 * smoothstep(-.5, .7, d.y));
  float w = box(d, normalize(vec3(-.75, .45, .5)), vec3(0, 0, 1), vec2(.55, .20)) + box(d, normalize(vec3(.8, .35, .45)), vec3(0, 1, 0), vec2(.75, .16)) + box(d, normalize(vec3(.1, .9, -.4)), vec3(1, 0, 0), vec2(.8, .22)) * .8 + box(d, normalize(vec3(-.3, .15, -.95)), vec3(0, 1, 0), vec2(.8, .13)) + box(d, normalize(vec3(.75, .1, -.65)), vec3(0, 1, 0), vec2(.6, .10)) * .8;
  float k = box(d, normalize(vec3(-.95, .1, -.2)), vec3(0, 1, 0), vec2(.9, .24)) + box(d, normalize(vec3(.35, .05, .93)), vec3(0, 1, 0), vec2(.9, .18));
  return c * (1. - .62 * min(k, 1.)) + (uSunCol * .60 + uHor * .55 + uAmbT * .3) * w;
}
void main(){
  if (vW.y < uClipY) discard;
  vec3 v = normalize(cameraPosition - vW), n = normalize(cross(dFdx(vW), dFdy(vW))); if (dot(n, v) < 0.) n = -n;
  float tint = vT.x, gem = step(1.5, tint), f = pow(1. - max(dot(n, v), 0.), 3.);
  vec3 body = mix(mix(vec3(1., .91, .95), vec3(.83, .82, 1.), clamp(tint, 0., 1.)), mix(vec3(.60, .36, .95), vec3(.86, .60, 1.), fract(tint)), gem);
  vec3 r = reflect(-v, n), t1 = refract(-v, n, .66), t2 = refract(-v, n, .63);
  vec3 in1 = studio(t1); in1.b = studio(t2).b;                                /* a little fire: blue bends more */
  /* veils and frost near the foot, clear stone above */
  float ve = vn3(vP * 4.5 + t1 * 1.1) * .55 + vn3(vP * 13. + t1 * 2.) * .45, foot = smoothstep(2.1, .6, vP.y), milk = clamp(foot * .50 + smoothstep(.58, .82, ve) * (.08 + .5 * foot), 0., .85);
  float se = max(dot(-v, uBakeSun), 0.), nl = max(dot(n, uBakeSun), 0.);
  vec3 lit = uAmbT * .60 + uAmbS * .34 + uSunCol * (.16 + .62 * nl + .70 * pow(se, 3.));
  /* the far faces seen through the near one: cut bands of light and dark */
  vec3 cq = vP * .46 + t1 * 1.35; vec3 cp = abs(fract(vec3(dot(cq, vec3(.80, .22, .56)), dot(cq, vec3(-.62, .30, .72)), dot(cq, vec3(.36, .86, -.36)))) - .5); float cut = smoothstep(.15, .175, min(cp.x, cp.y)) * .62 + smoothstep(.28, .30, cp.z) * .34;
  vec3 inside = mix(in1 * body * (.42 + .95 * cut), body * lit * .80, milk);
  inside += body * uSunCol * (.20 * nl + .22 * pow(se, 2.)) + body * uLampCol * uLampOn * (.018 + .15 * smoothstep(1.9, .3, vP.y)) + body * uAmbT * uNight * .55;
  vec3 c = mix(inside, studio(r) * 1.35, clamp(.10 + .92 * f, 0., 1.));
  c += uSunCol * pow(max(dot(r, uBakeSun), 0.), 180.) * 6. + uSunCol * pow(max(dot(r, uBakeSun), 0.), 14.) * .34;
  c *= 1. + uHot * .15; float lu = dot(c, vec3(.3, .6, .1)); c = mix(c, vec3(lu) * .55, uDim);
  gl_FragColor = outa(c, vW, mix(mix(.50 + .45 * f + .35 * milk, 1., gem), 1., uBack));
}`;

const WATER = /* glsl */`
varying vec3 vW, vN, vP; varying vec2 vT;
uniform vec3 uBakeSun; uniform float uLampOn, uDim, uGrow;
float hgt(vec2 p){ float t = uTime; return vn(p*3.1 + t*.35) * .5 + vn(p*6.7 - vec2(t*.42, t*.2)) * .3 + vn(p*15. + vec2(-t*.7, t*.5)) * .12; }
void main(){
  if (vW.y < uClipY) discard;
  vec3 v = normalize(cameraPosition - vW); vec2 p = vP.xz; float e = .035, h = hgt(p), k = floor(vT.y * 8. - 1. + .5);
  vec3 n = normalize(vec3((h - hgt(p + vec2(e, 0))) * 1.5, 1., (h - hgt(p + vec2(0, e))) * 1.5)); vec3 r = reflect(-v, n);
  float f = .04 + .96 * pow(1. - max(dot(n, v), 0.), 4.);
  vec3 tint = k < .5 ? vec3(.10, .55, .54) : k < 1.5 ? vec3(.34, .74, .69) : k < 2.5 ? vec3(.70, .86, .82) : vec3(.12, .34, .28); float a = k < .5 ? .42 : k < 1.5 ? .46 : k < 2.5 ? .90 : .55;
  vec3 lit = uAmbT * .8 + uSunCol * .5 + uLampCol * uLampOn * .10; vec3 c = tint * lit * (.9 + .25 * h);
  c = mix(c, skyCol(r), clamp(f * 1.5 + .05, 0., .9));
  vec3 hv = normalize(uBakeSun + v); c += uSunCol * pow(max(dot(n, hv), 0.), 420.) * 5.;
  float lu = dot(c, vec3(.3, .6, .1)); c = mix(c, vec3(lu) * .5, uDim);
  gl_FragColor = outa(c, vW, clamp(a + f, 0., 1.) * smoothstep(.45, .8, uGrow));
}`;

const SIMPLEV = /* glsl */`varying vec3 vW, vN, vP; varying vec2 vT;
void main(){ vec3 p = place(); vec4 w = modelMatrix * vec4(p, 1.); vW = w.xyz; vP = p; vN = mat3(modelMatrix) * normal.xyz; vT = vec2(aGro.x * 4., aGro.y); gl_Position = projectionMatrix * viewMatrix * w; }`;

/* the island's shadow on the salt: every corner slides down the sun's ray to the ground */
const FLATV = /* glsl */`uniform float uArea; varying float vH;
void main(){ vec4 w = modelMatrix * vec4(place(), 1.); vH = w.y + 2.3; vec3 q = w.xyz - uSunDir * (vH / max(uSunDir.y, .12)); gl_Position = vec4(q.x / uArea, -q.z / uArea, 0., 1.); }`;
const FLATF = /* glsl */`varying float vH; uniform float uSoft; void main(){ if (vH < 0.) discard; gl_FragColor = vec4(clamp(vH / 8., 0., 1.), uSoft, 0., 1.); }`;

const mk = (o, defs) => {
  const m = new ShaderMaterial({ vertexShader: DIALS + PLACE + o.v, fragmentShader: COMMON + o.f, uniforms: { ...U, ...o.u }, side: o.side ?? FrontSide, transparent: !!o.transparent, depthWrite: o.depthWrite ?? true });
  m.defines = Object.fromEntries((defs || []).map(d => [d, 1])); return m;
};
const q4 = g => new Vector4(...g.userData.lo, g.userData.s);

/** The land, its buildings, plants and machines. */
export function baked(geo, light, slice, defs, tex, extra = {}) {
  return mk({ v: VERT, f: FRAG, side: defs.includes('LEAF') || extra.double ? DoubleSide : FrontSide, u: { uQ: { value: q4(geo) }, uLS: { value: new Vector3(...light) }, uShade: { value: 1 }, ...slice, ...(tex ? { uCol: { value: tex.col }, uLig: { value: tex.lig } } : {}), ...extra.u } }, defs);
}
export const crystal = (geo, slice, back) => mk({ v: SIMPLEV, f: CRYSTAL, side: back ? BackSide : FrontSide, transparent: !back, u: { uQ: { value: q4(geo) }, uBack: { value: back ? 1 : 0 }, ...slice } }, ['RISE', 'CRYSTAL']);
export const water = (geo, slice) => mk({ v: SIMPLEV, f: WATER, transparent: true, depthWrite: false, u: { uQ: { value: q4(geo) }, ...slice } }, []);

/** The flat copy of a surface that draws its shadow. */
export function flat(geo, slice, defs, area, soft = 1) {
  const m = mk({ v: FLATV, f: FLATF, side: DoubleSide, u: { uQ: { value: q4(geo) }, uArea: { value: area }, uSoft: { value: soft }, uGrow: slice.uGrow } }, defs);
  m.blending = CustomBlending; m.blendEquation = MaxEquation; m.blendSrc = m.blendDst = OneFactor; m.depthTest = m.depthWrite = false; m.transparent = true; return m;
}
export { NoBlending };
