/* Small maths helpers used by every part of the world. */
import { Color, Vector3 } from 'three';

export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const TAU = Math.PI * 2, RAD = Math.PI / 180;
export const ease = {
  out: t => 1 - Math.pow(1 - t, 3),
  inOut: t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
  soft: t => t * t * t * (t * (t * 6 - 15) + 10)
};
/** Ease a value towards its target, the same at any frame rate. */
export const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
/** '#rrggbb' as linear light, times a strength. */
export const hex = (h, s = 1) => { const c = new Color(h); return new Vector3(c.r * s, c.g * s, c.b * s); };
/** Blender's axes (z up, slice along -y) to the browser's (y up, slice along +z). */
export const V = p => new Vector3(p[0], p[2], -p[1]);
export const dirFrom = (az, el) => new Vector3(Math.sin(az * RAD) * Math.cos(el * RAD), Math.sin(el * RAD), Math.cos(az * RAD) * Math.cos(el * RAD));
export const rng = seed => () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };

export const R0 = 2.75, R1 = 10, SALT = -2.3, FLOOR = -2.75, FIFTH = 72 * RAD;
export const ORDER = ['silica', 'kaolin', 'minerals', 'processors', 'farm'];
