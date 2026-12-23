/* Bundles src/ into one plain script for the website:  node build.mjs [--watch] */
import esbuild from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
const out = path.resolve(import.meta.dirname, '../../ghanshyam-group/assets/js/world.js');
const banner = '/* The 3D world. Built from tools/world/src (do not edit here). Uses three.js (MIT, threejs.org) and meshoptimizer (MIT). */';
const o = { entryPoints: [path.resolve(import.meta.dirname, 'src/index.js')], bundle: true, minify: !process.argv.includes('--dev'), format: 'iife', target: 'es2020', outfile: out, legalComments: 'none', banner: { js: banner }, logLevel: 'info' };
if (process.argv.includes('--watch')) { const c = await esbuild.context(o); await c.watch(); } else { await esbuild.build(o); console.log(Math.round(fs.statSync(out).size / 1024) + ' KB'); }
