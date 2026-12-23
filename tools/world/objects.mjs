/* Turns the rendered industry objects (blender/objects.py) into the site's pictures:
     node objects.mjs <folder with the PNG files>  →  ghanshyam-group/assets/img/uses/<name>-370.webp and -740.webp */
import sharp from 'sharp';
import { mkdirSync, readdirSync, statSync } from 'node:fs';

const from = process.argv[2], out = new URL('../../ghanshyam-group/assets/img/uses/', import.meta.url).pathname; mkdirSync(out, { recursive: true });
let sum = 0;
for (const f of readdirSync(from).filter((f) => /^[a-z]+\.png$/.test(f))) for (const w of [370, 740]) {
  const to = `${out}${f.slice(0, -4)}-${w}.webp`; await sharp(`${from}/${f}`).resize(w, Math.round(w / .74)).webp({ quality: 84, alphaQuality: 92, effort: 6 }).toFile(to); sum += statSync(to).size;
}
console.log('done,', Math.round(sum / 1024), 'KB in all');
