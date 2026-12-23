/*
  Makes the lighter copy of each land that phones download.
      node slim.mjs [names ...]            all lands when no name is given
      node slim.mjs --try processors       prints the sizes at several limits, writes nothing

  It reads the full models in ghanshyam-group/assets/world/ (so nothing has to be
  baked again), removes the faces nobody can see are missing, and writes <name>-small.js.
  The limit is a distance: no surface may move further than LIMIT of the land's width.
  KEEP says how much the direction of a face, its colour and its baked light count.
*/
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { MeshoptDecoder } from 'meshoptimizer/decoder';
import { MeshoptEncoder } from 'meshoptimizer/encoder';
import { MeshoptSimplifier } from 'meshoptimizer/simplifier';

const OUT = path.resolve(import.meta.dirname, '../../ghanshyam-group/assets/world');
const ALL = ['silica', 'kaolin', 'minerals', 'processors', 'farm', 'works'];
const LIMIT = { ground: .0014, props: .0010 }, KEEP = [.4, .4, .4, .3, .3, .3, .3, .3, .2];
await Promise.all([MeshoptDecoder.ready, MeshoptEncoder.ready, MeshoptSimplifier.ready]);

const KINDS = { pos: [Uint16Array, 4], nor: [Int8Array, 4], gro: [Uint8Array, 4], uv: [Uint16Array, 2], col: [Uint8Array, 4], lig: [Uint8Array, 4] };
export function read(name) {
  const box = { window: {} }; vm.runInNewContext(fs.readFileSync(`${OUT}/${name}.js`, 'utf8'), box);
  const P = box.window.GGPACK[name], bin = new Uint8Array(Buffer.from(P.data, 'base64')), mesh = {};
  for (const k in P.mesh) {
    const m = P.mesh[k], at = {}; for (const a in KINDS) if (m.at[a]) { const [o, len, st] = m.at[a], out = new Uint8Array(m.n * st); MeshoptDecoder.decodeVertexBuffer(out, m.n, st, bin.subarray(o, o + len)); at[a] = new KINDS[a][0](out.buffer); }
    const [o, len] = m.at.idx, ix = new Uint8Array(m.tri * 4); MeshoptDecoder.decodeIndexBuffer(ix, m.tri, 4, bin.subarray(o, o + len));
    mesh[k] = { n: m.n, lo: [...m.lo], s: m.s, at, index: new Uint32Array(ix.buffer) };
  }
  return { light: P.light, info: P.info, mesh };
}

/* leaves come one by one: keep every other one */
function thin(m) {
  const up = new Uint32Array(m.n).map((_, i) => i), find = i => { while (up[i] !== i) i = up[i] = up[up[i]]; return i; };
  for (let t = 0; t < m.index.length; t += 3) { const a = find(m.index[t]); up[find(m.index[t + 1])] = a; up[find(m.index[t + 2])] = a; }
  const seen = new Map(), out = [];
  for (let t = 0; t < m.index.length; t += 3) { const r = find(m.index[t]); if (!seen.has(r)) seen.set(r, seen.size); if (seen.get(r) % 2 === 0) out.push(m.index[t], m.index[t + 1], m.index[t + 2]); }
  return Uint32Array.from(out);
}
export function slim(m, key, limit = LIMIT[key]) {
  if (key === 'leaves') return thin(m);
  if (!limit || m.index.length < 9000) return m.index;
  /* a face may only go when the shape, its colour and the light baked into it all stay as they were */
  const P = new Float32Array(m.n * 3), A = new Float32Array(m.n * 9), c = m.at.col, l = m.at.lig;
  for (let i = 0; i < m.n; i++) for (let k = 0; k < 3; k++) { P[i * 3 + k] = m.at.pos[i * 4 + k] / 65535; A[i * 9 + k] = m.at.nor[i * 4 + k] / 127; A[i * 9 + 3 + k] = c ? c[i * 4 + k] / 255 : 0; A[i * 9 + 6 + k] = l ? l[i * 4 + k] / 255 : 0; }
  const [r] = MeshoptSimplifier.simplifyWithAttributes(m.index, P, 3, A, 9, KEEP, null, 0, limit, key === 'ground' ? ['LockBorder'] : ['Prune']);
  return r.length < m.index.length * .94 ? Uint32Array.from(r) : m.index;
}
export function write(name, src, tail = '-small', limits = LIMIT, dry = false) {
  const meta = { light: src.light, info: src.info, mesh: {} }, chunks = []; let at = 0, faces = 0;
  const put = b => { const r = [at, b.length]; chunks.push(b); at += b.length; const pad = (4 - at % 4) % 4; if (pad) { chunks.push(Buffer.alloc(pad)); at += pad; } return r; };
  for (const k in src.mesh) {
    const m = src.mesh[k], index = Uint32Array.from(slim(m, k, limits[k])), [remap, unique] = MeshoptEncoder.reorderMesh(index, true, true), where = {};
    for (const a in m.at) { const w = KINDS[a][1], out = new KINDS[a][0](unique * w); for (let i = 0; i < m.n; i++) if (remap[i] !== 0xffffffff) for (let q = 0; q < w; q++) out[remap[i] * w + q] = m.at[a][i * w + q]; const st = w * out.BYTES_PER_ELEMENT; where[a] = [...put(Buffer.from(MeshoptEncoder.encodeVertexBuffer(new Uint8Array(out.buffer), unique, st))), st]; }
    where.idx = [...put(Buffer.from(MeshoptEncoder.encodeIndexBuffer(new Uint8Array(index.buffer), index.length, 4))), 4];
    meta.mesh[k] = { n: unique, tri: index.length, lo: m.lo, s: m.s, at: where }; faces += index.length / 3;
  }
  const text = `(window.GGPACK=window.GGPACK||{})["${name}"]=${JSON.stringify(meta)};window.GGPACK["${name}"].data="${Buffer.concat(chunks).toString('base64')}";\n`;
  if (!dry) fs.writeFileSync(`${OUT}/${name}${tail}.js`, text);
  return `${Math.round(text.length / 1024)} KB, ${faces | 0} faces`;
}

if (process.argv[1] && process.argv[1].endsWith('slim.mjs')) {
  const args = process.argv.slice(2), dry = args.includes('--try'), names = args.filter(a => a !== '--try');
  for (const name of names.length ? names : ALL) {
    if (!fs.existsSync(`${OUT}/${name}.js`)) { console.log(name, 'is not packed yet'); continue; }
    const src = read(name), full = Object.values(src.mesh).reduce((a, m) => a + m.index.length / 3, 0) | 0;
    if (dry) for (const f of [.0003, .0006, .0010, .002]) console.log(name.padEnd(11), 'limit', f, write(name, src, '', { ground: f * 1.5, props: f }, true), 'of', full);
    else console.log(name.padEnd(11), 'phone', write(name, src), 'of', full);
  }
}
