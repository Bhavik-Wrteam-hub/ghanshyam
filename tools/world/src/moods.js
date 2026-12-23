/* The hours of the day. Every value is a number or a colour, so any two can be mixed. */
import { Vector3 } from 'three';
import { hex, lerp, dirFrom } from './util.js';
import { U } from './light.js';

/* az, el: where the sun (or moon) stands; the numbers match the light baked into each slice */
export const MOODS = {
  /* before sunrise: the loader's world */
  dark: { paint: ['#06151f', '#0b2c3a', '#1a4f58', '#2f7672'], zen: ['#04101c', 1], mid: ['#0b2a3a', 1.1], hor: ['#1f5560', 1.2], glow: ['#3f8a86', .35], sun: ['#7fb6d6', .28], ambT: ['#4d7fa0', .42], ambS: ['#3c7682', .34], lamp: ['#ffb865', 4], az: -56, el: 27, night: 1, moon: 0, lamps: 1, exp: 1.45, haze: [60, 92, .3], wet: .95, vig: .34, contrast: 1.24, sat: 1.25 },
  /* the opening: gold light, deep blue overhead */
  dawn: { paint: ['#2f74c4', '#9cc6ee', '#ffdcc2', '#ffbf8c'], zen: ['#2a68b0', 1], mid: ['#8fbbe0', 1.05], hor: ['#ffd9b4', 1.15], glow: ['#ff9a52', .60], sun: ['#ffdcb0', 2.55], ambT: ['#a9c6ec', .86], ambS: ['#efdccf', .62], lamp: ['#ffb865', 1.2], az: -56, el: 27, night: 0, moon: 0, lamps: .25, exp: 1.12, haze: [48, 92, .34], wet: .9, vig: 0.13, contrast: 1.30, sat: 1.30 },
  /* silica: a clear, crisp morning */
  morning: { paint: ['#3685da', '#9bcdf4', '#f2f1ea', '#ffe4bd'], zen: ['#3a80cc', 1], mid: ['#a3ccec', 1.05], hor: ['#f4ead8', 1.12], glow: ['#ffd7a0', .42], sun: ['#ffe6c6', 2.50], ambT: ['#aecbee', .90], ambS: ['#ede3d8', .66], lamp: ['#ffb865', 1], az: -56, el: 27, night: 0, moon: 0, lamps: 0, exp: 1.12, haze: [30, 80, .34], wet: .72, vig: 0.12, contrast: 1.30, sat: 1.30 },
  /* kaolin: high, milky, bright */
  noon: { paint: ['#1f9bcb', '#8bd9ea', '#e6f7f4', '#fdf8e6'], zen: ['#2a98c2', 1], mid: ['#98dbe4', 1.06], hor: ['#eef7f0', 1.12], glow: ['#fff2d8', .35], sun: ['#fff1da', 2.35], ambT: ['#b2dcf0', .96], ambS: ['#e1efea', .72], lamp: ['#ffb865', 1], az: -32, el: 27, night: 0, moon: 0, lamps: 0, exp: 1.10, haze: [30, 80, .30], wet: .8, vig: 0.1, contrast: 1.28, sat: 1.30 },
  /* minerals: violet sunset behind the crystals */
  sunset: { paint: ['#3a3088', '#b572c2', '#ffb79a', '#ff8d68'], zen: ['#332f78', 1], mid: ['#a26cb4', 1.05], hor: ['#ffb597', 1.20], glow: ['#ff7a5c', .80], sun: ['#ffad7c', 2.8], ambT: ['#a59ce6', .84], ambS: ['#eeb8ba', .64], lamp: ['#ffb074', 2.4], az: -98, el: 27, night: .25, moon: 0, lamps: .55, exp: 1.15, haze: [30, 80, .34], wet: .92, vig: 0.22, contrast: 1.32, sat: 1.32 },
  /* processors: night shift under the moon */
  night: { paint: ['#050f20', '#0d2c47', '#255b74', '#4c88a6'], zen: ['#030a16', 1], mid: ['#0b263e', 1.1], hor: ['#205066', 1.2], glow: ['#5b93b4', .22], sun: ['#86b8e6', .62], ambT: ['#4a7bab', .40], ambS: ['#33617a', .32], lamp: ['#ffb45c', 5.2], az: -82, el: 27, night: 1, moon: 1, lamps: 1, exp: 1.45, haze: [30, 80, .30], wet: .95, vig: 0.26, contrast: 1.24, sat: 1.30 },
  /* the farm: the next sunrise */
  sunrise: { paint: ['#4694dc', '#b4dde4', '#ffe9b8', '#ffc86c'], zen: ['#4488cc', 1], mid: ['#bcd9da', 1.05], hor: ['#ffe0a2', 1.16], glow: ['#ffb545', .62], sun: ['#ffdc9c', 2.7], ambT: ['#aecbea', .88], ambS: ['#f0e2c2', .66], lamp: ['#ffb865', 1], az: -48, el: 27, night: 0, moon: 0, lamps: .1, exp: 1.12, haze: [30, 80, .32], wet: .78, vig: 0.12, contrast: 1.30, sat: 1.34 },
  /* quiet daylight for text and tables over the salt */
  plain: { paint: ['#a9cbe6', '#dcebf3', '#f7f6f3', '#fbeedd'], zen: ['#8fb9da', 1], mid: ['#cfe2ec', 1.1], hor: ['#f6f3ee', 1.2], glow: ['#ffe3c4', .3], sun: ['#fff0dc', 2.2], ambT: ['#c4d9ee', 1.0], ambS: ['#efe9e2', .76], lamp: ['#ffb865', 1], az: -56, el: 27, night: 0, moon: 0, lamps: 0, exp: 1.15, haze: [30, 80, .3], wet: .55, vig: .08, contrast: 1.2, sat: 1.25 }
};
const COLS = ['zen', 'mid', 'hor', 'glow', 'sun', 'ambT', 'ambS', 'lamp'], NUMS = ['az', 'el', 'night', 'moon', 'lamps', 'exp', 'wet', 'vig', 'contrast', 'sat'];
/* a colour exactly as it should look in the picture */
export const rgb = h => new Vector3(parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255);
export const READY = {};
for (const k in MOODS) { const m = MOODS[k], r = READY[k] = { haze: m.haze }; COLS.forEach(c => { r[c] = hex(m[c][0], m[c][1]); }); r.paint = m.paint.map(rgb); NUMS.forEach(n => { r[n] = m[n]; }); }

const cur = { haze: [0, 0, 0] }; COLS.forEach(c => { cur[c] = hex('#000000'); });
/** Mix mood a into mood b and hand the light to every surface. */
export function setMood(a, b, t) {
  const A = READY[a], B = READY[b] || A;
  COLS.forEach(c => cur[c].lerpVectors(A[c], B[c], t)); NUMS.forEach(n => { cur[n] = lerp(A[n], B[n], t); }); cur.haze = A.haze.map((v, i) => lerp(v, B.haze[i], t));
  [U.uPZen, U.uPMid, U.uPHor, U.uPGlow].forEach((u, i) => u.value.lerpVectors(A.paint[i], B.paint[i], t));
  U.uZen.value.copy(cur.zen); U.uMid.value.copy(cur.mid); U.uHor.value.copy(cur.hor); U.uGlow.value.copy(cur.glow); U.uSunCol.value.copy(cur.sun); U.uAmbT.value.copy(cur.ambT); U.uAmbS.value.copy(cur.ambS); U.uLampCol.value.copy(cur.lamp);
  U.uSunDir.value.copy(dirFrom(cur.az, cur.el)); U.uNight.value = cur.night; U.uExposure.value = cur.exp; U.uHaze.value.set(...cur.haze); U.uGrade.value.set(cur.sat, cur.contrast, cur.vig, 0);
  return cur;
}
