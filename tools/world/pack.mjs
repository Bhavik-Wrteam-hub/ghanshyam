/*
  Packs the baked world for the browser.
      node pack.mjs <folder with the baked files> [names ...]

  Every part becomes one small script in ghanshyam-group/assets/world/, for
  example silica.js. A script (and not a data file) because it also loads when
  the site is opened by double-clicking index.html, where a browser refuses to
  read data files. Inside: the meshes (quantised, then meshopt), and the ground's
  colour and light pictures as WebP in two sizes, all in base64.
*/
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { MeshoptEncoder } from 'meshoptimizer/encoder';
import { MeshoptSimplifier } from 'meshoptimizer/simplifier';

const [, , DIR, ...names] = process.argv;
const OUT = path.resolve(import.meta.dirname, '../../ghanshyam-group/assets/world');
const ALL = ['silica', 'kaolin', 'minerals', 'processors', 'farm', 'plaza', 'parts'];
fs.mkdirSync(OUT, { recursive: true });
await MeshoptEncoder.ready; await MeshoptSimplifier.ready;

/* ---- reading numpy files ------------------------------------------------ */
const f16 = h => { const s = h >> 15 ? -1 : 1, e = (h >> 10) & 31, m = h & 1023; return s * (e === 0 ? m * 2 ** -24 : e === 31 ? 65504 : (1 + m / 1024) * 2 ** (e - 15)); };
function npy(buf) {
  const v = buf[6], hl = v === 1 ? buf.readUInt16LE(8) : buf.readUInt32LE(8), hs = v === 1 ? 10 : 12;
  const h = buf.toString('latin1', hs, hs + hl), type = /'descr': '([^']+)'/.exec(h)[1];
  const shape = /'shape': \(([^)]*)\)/.exec(h)[1].split(',').map(s => s.trim()).filter(Boolean).map(Number);
  const raw = buf.subarray(hs + hl), ab = raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.byteLength);
  const T = { '<f4': Float32Array, '<f8': Float64Array, '<u4': Uint32Array, '<i8': BigInt64Array, '<f2': Uint16Array }[type];
  return { data: new T(ab), shape, type };
}
function npz(file) {
  const b = fs.readFileSync(file), out = {}; let p = 0;
  while (b.readUInt32LE(p) === 0x04034b50) {
    const nl = b.readUInt16LE(p + 26), el = b.readUInt16LE(p + 28); let size = b.readUInt32LE(p + 18);
    const name = b.toString('utf8', p + 30, p + 30 + nl);
    if (size === 0xffffffff) size = Number(b.readBigUInt64LE(p + 30 + nl + 4 + 8));
    const start = p + 30 + nl + el, [mesh, attr] = name.replace('.npy', '').split('/');
    (out[mesh] ??= {})[attr] = npy(b.subarray(start, start + size)); p = start + size;
  }
  return out;
}

/* ---- meshes ------------------------------------------------------------- */
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const LIGHT = { sky: 1.25, sun: 1.3 };           // the brightest value each kind of light can reach
const SLIM = { ground: .42, props: .46 };          // how many of its faces a phone's copy keeps
function mesh(m, lampMax, slim, key0) {
  const n = m.position.shape[0], P = m.position.data, N = m.normal.data, G = m.grow.data, UV = m.uv?.data, A = m.albedo?.data, L = m.light?.data;
  /* phones get every other leaf */
  let I = m.index.data; if (slim && key0 === 'leaves') { const k = []; for (let t = 0; t < I.length / 3; t++) if (((t >> 1) & 1) === 0) k.push(I[t * 3], I[t * 3 + 1], I[t * 3 + 2]); I = k; }
  const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
  for (let i = 0; i < n * 3; i++) { lo[i % 3] = Math.min(lo[i % 3], P[i]); hi[i % 3] = Math.max(hi[i % 3], P[i]); }
  const s = Math.max(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]) / 65535 || 1;
  const map = new Map(), rows = [], idx = new Uint32Array(I.length);
  const u8 = x => clamp(Math.round(x * 255), 0, 255);
  for (let q = 0; q < I.length; q++) {
    const i = I[q], p = [0, 1, 2].map(k => Math.round((P[i * 3 + k] - lo[k]) / s)), nn = [0, 1, 2].map(k => Math.round(clamp(N[i * 3 + k], -1, 1) * 127));
    const g = [u8(G[i * 2] / 4), u8((G[i * 2 + 1] + 1) / 8)], uv = UV ? [Math.round(clamp(UV[i * 2], 0, 1) * 65535), Math.round(clamp(UV[i * 2 + 1], 0, 1) * 65535)] : null;
    const a = A ? [0, 1, 2, 3].map(k => u8(A[i * 4 + k])) : null;
    const key = p.join() + '|' + nn.map(x => Math.round(x / 6)).join() + '|' + g.join() + '|' + (uv ? uv.join() : '') + '|' + (a ? a.map(x => Math.round(x / 14)).join() : '');
    let r = map.get(key);
    if (r === undefined) { r = rows.length; map.set(key, r); rows.push({ p, nn, g, uv, a, l: [0, 0, 0], c: 0, aa: [0, 0, 0, 0] }); }
    const R = rows[r]; idx[q] = r; R.c++;
    if (L) for (let k = 0; k < 3; k++) R.l[k] += L[i * 3 + k];
    if (a) for (let k = 0; k < 4; k++) R.aa[k] += a[k];
  }
  let index = [];
  for (let t = 0; t < idx.length; t += 3) { const [a, b, c] = [idx[t], idx[t + 1], idx[t + 2]]; if (a !== b && b !== c && a !== c) index.push(a, b, c); }
  index = new Uint32Array(index);
  /* a lighter copy for phones: fewer faces, and only the points those faces use */
  if (slim && SLIM[key0] && index.length > 9000) {
    const c = rows.length, f = new Float32Array(c * 3), att = new Float32Array(c * 3); rows.forEach((r, i) => { for (let k = 0; k < 3; k++) { f[i * 3 + k] = r.p[k] * s; att[i * 3 + k] = r.nn[k] / 127; } });
    const [r] = MeshoptSimplifier.simplifyWithAttributes(index, f, 3, att, 3, [.3, .3, .3], null, Math.floor(index.length * SLIM[key0] / 3) * 3, .02, key0 === 'ground' ? ['LockBorder'] : []);
    if (r.length < index.length * .9) index = Uint32Array.from(r);
  }
  const [remap, unique] = MeshoptEncoder.reorderMesh(index, true, true);
  const pos = new Uint16Array(unique * 4), nor = new Int8Array(unique * 4), gro = new Uint8Array(unique * 4), uvs = UV && new Uint16Array(unique * 2), col = A && new Uint8Array(unique * 4), lig = L && new Uint8Array(unique * 4);
  rows.forEach((r, i) => {
    const o = remap[i]; if (o === 0xffffffff) return;
    pos.set(r.p, o * 4); nor.set(r.nn, o * 4); gro.set(r.g, o * 4); if (uvs) uvs.set(r.uv, o * 2);
    if (col) col.set(r.aa.map(x => Math.round(x / r.c)), o * 4);
    if (lig) { const q = r.l.map(x => x / r.c); lig.set([u8(Math.sqrt(clamp(q[0] / LIGHT.sky, 0, 1))), u8(Math.sqrt(clamp(q[1] / LIGHT.sun, 0, 1))), u8(Math.sqrt(clamp(q[2] / lampMax, 0, 1))), 0], o * 4); }
  });
  const v = (a, stride) => Buffer.from(MeshoptEncoder.encodeVertexBuffer(new Uint8Array(a.buffer), unique, stride));
  const parts = { pos: [v(pos, 8), 8], nor: [v(nor, 4), 4], gro: [v(gro, 4), 4] };
  if (uvs) parts.uv = [v(uvs, 4), 4]; if (col) parts.col = [v(col, 4), 4]; if (lig) parts.lig = [v(lig, 4), 4];
  parts.idx = [Buffer.from(MeshoptEncoder.encodeIndexBuffer(new Uint8Array(index.buffer, index.byteOffset, index.byteLength), index.length, 4)), 4];
  return { parts, info: { n: unique, tri: index.length, lo, s } };
}

/* ---- the ground's pictures ---------------------------------------------- */
const q99 = a => { const b = Float32Array.from(a).sort(); return b[Math.floor(b.length * .998)]; };
async function pictures(name) {
  const cf = `${DIR}/${name}_color.png`; if (!fs.existsSync(cf)) return { lampMax: 1, parts: {} };
  const L = npy(fs.readFileSync(`${DIR}/${name}_light.npy`)), [h, w] = L.shape, D = L.data, out = Buffer.alloc(w * h * 3), lamp = [];
  for (let i = 2; i < D.length; i += 3 * 17) lamp.push(f16(D[i]));
  const lampMax = Math.max(.02, q99(lamp) * 1.4);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const s = ((h - 1 - y) * w + x) * 3, o = (y * w + x) * 3;
    out[o] = Math.sqrt(clamp(f16(D[s]) / LIGHT.sky, 0, 1)) * 255 + .5; out[o + 1] = Math.sqrt(clamp(f16(D[s + 1]) / LIGHT.sun, 0, 1)) * 255 + .5; out[o + 2] = Math.sqrt(clamp(f16(D[s + 2]) / lampMax, 0, 1)) * 255 + .5;
  }
  const light = () => sharp(out, { raw: { width: w, height: h, channels: 3 } }), color = () => sharp(cf).removeAlpha();
  const webp = (q, extra) => ({ quality: q, effort: 6, smartSubsample: true, ...extra });
  return {
    lampMax,
    parts: {
      colL: await color().webp(webp(80)).toBuffer(), ligL: await light().webp(webp(78)).toBuffer(),
      colS: await color().resize(1024).webp(webp(76)).toBuffer(), ligS: await light().resize(1024).webp(webp(74)).toBuffer()
    }
  };
}

const round = o => typeof o === 'number' ? +o.toFixed(4) : Array.isArray(o) ? o.map(round) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([a, b]) => [a, round(b)])) : o;
for (const name of names.length ? names : ALL) {
  if (!fs.existsSync(`${DIR}/${name}.npz`)) { console.log(name, 'is not baked yet'); continue; }
  const src = npz(`${DIR}/${name}.npz`), pic = await pictures(name), info = round(JSON.parse(fs.readFileSync(`${DIR}/${name}.json`, 'utf8'))), said = [];
  if (!src.ground) { let mx = .02; for (const k in src) if (src[k].light) for (let i = 2; i < src[k].light.data.length; i += 3) mx = Math.max(mx, Math.min(1.2, src[k].light.data[i])); pic.lampMax = mx; }
  for (const slim of src.ground ? [false, true] : [false]) {
    const meta = { light: [LIGHT.sky, LIGHT.sun, pic.lampMax], info, mesh: {} }, chunks = []; let at = 0;
    const put = b => { const r = [at, b.length]; chunks.push(b); at += b.length; const pad = (4 - at % 4) % 4; if (pad) { chunks.push(Buffer.alloc(pad)); at += pad; } return r; };
    for (const k in src) { const m = mesh(src[k], pic.lampMax, slim, k); meta.mesh[k] = { ...m.info, at: Object.fromEntries(Object.entries(m.parts).map(([a, [b, st]]) => [a, [...put(b), st]])) }; }
    const f = `${OUT}/${name}${slim ? '-small' : ''}.js`;
    fs.writeFileSync(f, `(window.GGPACK=window.GGPACK||{})["${name}"]=${JSON.stringify(meta)};window.GGPACK["${name}"].data="${Buffer.concat(chunks).toString('base64')}";\n`);
    said.push(`${slim ? 'phone' : 'large'} ${Math.round(fs.statSync(f).size / 1024)} KB, ${Object.values(meta.mesh).reduce((a, m) => a + m.tri / 3, 0) | 0} faces`);
  }
  /* the ground's pictures travel apart, so a phone never downloads the large ones */
  if (pic.parts.colL) for (const z of ['L', 'S']) { const f = `${OUT}/${name}-ground-${z === 'L' ? 'large' : 'small'}.js`; fs.writeFileSync(f, `(window.GGPACK=window.GGPACK||{})["${name}-ground"]={col:"${pic.parts['col' + z].toString('base64')}",lig:"${pic.parts['lig' + z].toString('base64')}"};\n`); said.push(`ground ${Math.round(fs.statSync(f).size / 1024)} KB`); }
  console.log(name.padEnd(11), said.join(' | '), 'lamp', pic.lampMax.toFixed(3));
}
