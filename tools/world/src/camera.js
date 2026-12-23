/* The camera works like a photographer's: a long lens, a subject, and a frame.
   A shot says what must fit in the picture and where in the picture it sits, so
   the same shot works on a wide screen and on a phone. */
import { PerspectiveCamera, Vector3 } from 'three';
import { RAD, lerp } from './util.js';

export const SHOT = { az: 0, el: 24, x: 0, y: 0, z: 0, w: 26, h: 12, fov: 24, sx: 0, sy: 0, hz: -.12, hw: .16, sky: .5 };
export const KEYS = Object.keys(SHOT);
export const mixShot = (a, b, t, out = {}) => { for (const k of KEYS) out[k] = lerp(a[k], b[k], t); return out; };

export function makeCamera() {
  const cam = new PerspectiveCamera(24, 1, 1, 900), look = new Vector3(), dir = new Vector3();
  cam.userData.apply = (s, aspect, nudge) => {
    cam.fov = s.fov; cam.aspect = aspect;
    const th = Math.tan(s.fov * RAD / 2), d = Math.max(s.h / (2 * th), s.w / (2 * th * aspect)), az = (s.az + nudge.az) * RAD, el = Math.min(88, Math.max(1.5, s.el + nudge.el)) * RAD;
    dir.set(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)); look.set(s.x, s.y, s.z);
    cam.position.copy(look).addScaledVector(dir, d); cam.up.set(0, 1, 0); cam.lookAt(look); cam.updateMatrixWorld();
    cam.near = Math.max(1, d * .12); cam.far = d + 420; cam.updateProjectionMatrix();
    cam.projectionMatrix.elements[8] = -s.sx; cam.projectionMatrix.elements[9] = -s.sy; cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
    cam.userData.dist = d; return d;
  };
  return cam;
}
