/* Land as dots for the globe:  node dots.mjs   (writes src/dots.js)
   Only land and sea: no borders are drawn anywhere. */
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { feature } from 'topojson-client';
const topo = createRequire(import.meta.url)('world-atlas/land-50m.json'), polys = [];
for (const f of [].concat(feature(topo, topo.objects.land).features ?? feature(topo, topo.objects.land))) (f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates).forEach(p => { let a = 180, b = -180, c = 90, d = -90; p[0].forEach(([x, y]) => { a = Math.min(a, x); b = Math.max(b, x); c = Math.min(c, y); d = Math.max(d, y); }); polys.push({ p, a, b, c, d }); });
const inside = (x, y, r) => { let k = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const [xi, yi] = r[i], [xj, yj] = r[j]; if (yi > y !== yj > y && x < (xj - xi) * (y - yi) / (yj - yi) + xi) k = !k; } return k; };
const land = (x, y) => polys.some(q => x >= q.a && x <= q.b && y >= q.c && y <= q.d && inside(x, y, q.p[0]) && !q.p.slice(1).some(h => inside(x, y, h)));
/* even rows of dots; closer together on the side of the globe that faces us */
const out = []; const add = (x, y, s) => out.push(Math.round((x + 180) / 360 * 65535), Math.round((y + 90) / 180 * 32767) * 2 + s);
const near = (x, y) => x > -30 && x < 150 && y > -44 && y < 64;
for (let y = -56; y <= 78; y += 1.55) { const n = Math.round(360 * Math.cos(y * Math.PI / 180) / 1.55); for (let i = 0; i < n; i++) { const x = -180 + 360 * (i + (Math.round(y / 1.55) % 2 ? .5 : 0)) / n; if (!near(x, y) && land(x, y)) add(x, y, 0); } }
let row = 0; for (let y = -44; y <= 64; y += .98) { const st = .98 / Math.cos(y * Math.PI / 180); for (let x = -30 + (row++ % 2 ? st / 2 : 0); x < 150; x += st) if (land(x, y)) add(x, y, 1); }
fs.writeFileSync(new URL('src/dots.js', import.meta.url), '/* Made by dots.mjs from Natural Earth land (public domain, via world-atlas). */\nexport default "' + Buffer.from(new Uint16Array(out).buffer).toString('base64') + '";\n');
console.log(out.length / 2, 'dots', Math.round(out.length * 2 / 1024), 'KB');
