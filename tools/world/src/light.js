/* The light every surface shares: one set of values, one piece of shader code. */
import { Vector2, Vector3, Vector4 } from 'three';

export const U = {
  uTime: { value: 0 }, uExposure: { value: 1 }, uLinear: { value: 0 }, uClipY: { value: -99 },
  uZen: { value: new Vector3() }, uMid: { value: new Vector3() }, uHor: { value: new Vector3() }, uGlow: { value: new Vector3() },
  uPZen: { value: new Vector3() }, uPMid: { value: new Vector3() }, uPHor: { value: new Vector3() }, uPGlow: { value: new Vector3() },   // the sky as it looks in the picture
  uSunDir: { value: new Vector3(0, 1, 0) }, uSunCol: { value: new Vector3() },
  uAmbT: { value: new Vector3() }, uAmbS: { value: new Vector3() }, uLampCol: { value: new Vector3() },
  uHz: { value: new Vector3(0, .1, .5) },             // where the horizon sits, how soft it is, how tall the sky is
  uNight: { value: 0 }, uHaze: { value: new Vector3(60, 90, .3) },
  uRes: { value: new Vector2(1, 1) }, uPx: { value: 1 }, uGrain: { value: 1 }, uGrade: { value: new Vector4(1.0, 1.0, 0, 0) }
};

/* the values alone, for vertex shaders */
export const DIALS = /* glsl */`
uniform float uTime, uExposure, uLinear, uClipY, uNight, uPx, uGrain;
uniform vec3 uZen, uMid, uHor, uGlow, uPZen, uPMid, uPHor, uPGlow, uSunDir, uSunCol, uAmbT, uAmbS, uLampCol, uHz, uHaze;
uniform vec2 uRes; uniform vec4 uGrade;`;

/* values and functions, for fragment shaders */
export const COMMON = DIALS + /* glsl */`
float h12(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float h13(vec3 p){ p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
vec3 h33(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h12(i), h12(i+vec2(1,0)), f.x), mix(h12(i+vec2(0,1)), h12(i+vec2(1,1)), f.x), f.y); }
float vn3(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(mix(h13(i), h13(i+vec3(1,0,0)), f.x), mix(h13(i+vec3(0,1,0)), h13(i+vec3(1,1,0)), f.x), f.y),
             mix(mix(h13(i+vec3(0,0,1)), h13(i+vec3(1,0,1)), f.x), mix(h13(i+vec3(0,1,1)), h13(i+vec3(1,1,1)), f.x), f.y), f.z); }
float fbm(vec2 p){ float s = 0., a = .5; for (int i = 0; i < 4; i++) { s += a*vn(p); p = mat2(1.6,1.2,-1.2,1.6)*p + 7.3; a *= .5; } return s; }

/* the sky, from any direction. uHz.x moves the horizon, so a camera that looks
   down at the island still sees haze turn into sky at the top of the picture */
vec3 skyCol(vec3 d){
  float h = (d.y - uHz.x) / uHz.z;
  vec3 c = mix(uHor, uMid, smoothstep(0., .42, h)); c = mix(c, uZen, smoothstep(.30, 1.05, h));
  float s = max(dot(normalize(d * vec3(1., .6, 1.)), normalize(uSunDir * vec3(1., .6, 1.))), 0.);
  c += uGlow * (pow(s, 5.) * .55 + pow(s, 28.) * .5) * smoothstep(1.4, -.1, h);
  return c;
}
/* the same sky in picture colours, so a chosen blue stays that blue */
vec3 skyPaint(vec3 d){
  float h = (d.y - uHz.x) / uHz.z;
  vec3 c = mix(uPHor, uPMid, smoothstep(-.04, .40, h)); c = mix(c, uPZen, smoothstep(.26, 1.02, h));
  float s = max(dot(normalize(d * vec3(1., .5, 1.)), normalize(uSunDir * vec3(1., .5, 1.))), 0.);
  return mix(c, uPGlow, clamp((pow(s, 4.) * .62 + pow(s, 22.) * .30) * smoothstep(1.15, -.05, h), 0., 1.));
}
/* the AgX film curve (as in Blender and three.js), so bright salt and sand stay soft, then a grade */
vec3 agx(vec3 c){
  const mat3 TO = mat3(.6274, .0691, .0164, .3293, .9195, .0880, .0433, .0113, .8956), BACK = mat3(1.6605, -.1246, -.0182, -.5876, 1.1329, -.1006, -.0728, -.0083, 1.1187);
  const mat3 IN = mat3(.856627153315983, .137318972929847, .11189821299995, .0951212405381588, .761241990602591, .0767994186031903, .0482516061458583, .101439036467562, .811302368396859);
  const mat3 OUT = mat3(1.1271005818144368, -.1413297634984383, -.14132976349843826, -.11060664309660323, 1.157823702216272, -.11060664309660294, -.016493938717834573, -.016493938717834257, 1.2519364065950405);
  c = IN * (TO * c); c = clamp((log2(max(c, 1e-10)) + 12.47393) / 16.5, 0., 1.);
  vec3 x2 = c*c, x4 = x2*x2; c = 15.5*x4*x2 - 40.14*x4*c + 31.96*x4 - 6.868*x2*c + .4298*x2 + .1191*c - .00232;
  /* the look: more contrast round the middle, richer colour */
  c = pow(max(c, 0.), vec3(uGrade.y)); float l = dot(c, vec3(.2126, .7152, .0722)); c = max(l + (c - l) * uGrade.x, 0.);
  c = OUT * c; c = pow(max(c, 0.), vec3(2.2)); return clamp(BACK * c, 0., 1.);
}
vec3 film(vec3 c){ c = agx(max(c * uExposure, 0.)); return mix(c * 12.92, 1.055 * pow(max(c, vec3(1e-5)), vec3(1./2.4)) - .055, step(.0031308, c)); }
vec3 post(vec3 c){
  vec2 q = gl_FragCoord.xy / uRes; float v = dot((q-.5)*vec2(1.1,1.), (q-.5)*vec2(1.1,1.)); c *= 1. - uGrade.z * smoothstep(.12, .62, v);
  return c + (h12(gl_FragCoord.xy + fract(uTime)*61.) - .5) * (1.6/255.) * uGrain;
}
vec3 finish(vec3 c){ return post(film(c)); }
vec4 outc(vec3 c, float a){ return vec4(uLinear > .5 ? c : finish(c), a); }
/* a surface at wp: far things take the colour of the air */
vec4 outa(vec3 c, vec3 wp, float a){
  float f = smoothstep(uHaze.x, uHaze.y, distance(wp, cameraPosition)) * uHaze.z;
  return uLinear > .5 ? vec4(mix(c, mix(uHor, uMid, .35), f), a) : vec4(post(mix(film(c), mix(uPHor, uPMid, .30), f)), a);
}
`;
