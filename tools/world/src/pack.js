/* Loads the packed world (made by tools/world/pack.mjs). Each part is a script,
   so it also loads when the page is opened straight from a folder. */
import { BufferAttribute, BufferGeometry, Texture, SRGBColorSpace, NoColorSpace, LinearMipmapLinearFilter, LinearFilter, ClampToEdgeWrapping } from 'three';
import { MeshoptDecoder } from 'meshoptimizer/decoder';

/* the page may have asked for some of these files already */
const asked = window.GGLOAD ||= {};
export function script(src) {
  return asked[src] ||= new Promise((ok, no) => {
    const s = document.createElement('script'); s.src = src; s.async = true;
    s.onload = ok; s.onerror = () => { delete asked[src]; no(new Error('Could not load ' + src)); }; document.head.appendChild(s);
  });
}
const bytes = b64 => {
  if (Uint8Array.fromBase64) return Uint8Array.fromBase64(b64);
  const s = atob(b64), out = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) out[i] = s.charCodeAt(i); return out;
};

function geometry(m, bin) {
  const g = new BufferGeometry();
  const get = k => { const [at, len, st] = m.at[k], out = new Uint8Array(m.n * st); MeshoptDecoder.decodeVertexBuffer(out, m.n, st, bin.subarray(at, at + len)); return out.buffer; };
  g.setAttribute('position', new BufferAttribute(new Uint16Array(get('pos')), 4, true));
  g.setAttribute('normal', new BufferAttribute(new Int8Array(get('nor')), 4, true));
  g.setAttribute('aGro', new BufferAttribute(new Uint8Array(get('gro')), 4, true));
  if (m.at.uv) g.setAttribute('uv', new BufferAttribute(new Uint16Array(get('uv')), 2, true));
  if (m.at.col) g.setAttribute('aCol', new BufferAttribute(new Uint8Array(get('col')), 4, true));
  if (m.at.lig) g.setAttribute('aLig', new BufferAttribute(new Uint8Array(get('lig')), 4, true));
  const [at, len] = m.at.idx, ix = new Uint8Array(m.tri * 4);
  MeshoptDecoder.decodeIndexBuffer(ix, m.tri, 4, bin.subarray(at, at + len));
  g.setIndex(new BufferAttribute(new Uint32Array(ix.buffer), 1));
  g.userData = { lo: m.lo, s: m.s * 65535 };
  return g;
}

export async function loadPart(base, name, small) {
  await Promise.all([script(`${base}${name}${small ? '-small' : ''}.js`), MeshoptDecoder.ready]);
  const P = window.GGPACK[name], bin = bytes(P.data); delete window.GGPACK[name];
  const geo = {}; for (const k in P.mesh) geo[k] = geometry(P.mesh[k], bin);
  return { geo, info: P.info, light: P.light };
}

async function picture(b64, srgb, aniso) {
  const blob = new Blob([bytes(b64)], { type: 'image/webp' }); let img;
  try { img = await createImageBitmap(blob, { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }); }
  catch { img = new Image(); img.src = URL.createObjectURL(blob); await img.decode(); }
  const t = new Texture(img); t.flipY = false; t.colorSpace = srgb ? SRGBColorSpace : NoColorSpace; t.generateMipmaps = true; t.anisotropy = aniso;
  t.minFilter = LinearMipmapLinearFilter; t.magFilter = LinearFilter; t.wrapS = t.wrapT = ClampToEdgeWrapping; t.needsUpdate = true;
  return t;
}
export async function loadGround(base, name, light, aniso) {
  await script(`${base}${name}-ground-${light ? 'small' : 'large'}.js`);
  const P = window.GGPACK[name + '-ground']; delete window.GGPACK[name + '-ground'];
  const [col, lig] = await Promise.all([picture(P.col, true, aniso), picture(P.lig, false, aniso)]);
  return { col, lig };
}
