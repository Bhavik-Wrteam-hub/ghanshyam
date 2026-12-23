/* Still pictures of the 3D world, taken with the site's own engine:
     node posters.mjs land      each company's slice on its own, on a clear background (menu, journey, quotes)
     node posters.mjs scenes    the views shown when 3D is not available (assets/img/world)
     node posters.mjs hours     one piece of ground at six hours of the day (brand page)
   Needs Google Chrome. Run it again after the 3D or the camera stops change. */
import sharp from 'sharp';
import { mkdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { launch, nap } from './shoot.mjs';

const SITE = fileURLToPath(new URL('../../ghanshyam-group/', import.meta.url)), what = process.argv[2] || 'land';
const url = (q = '') => 'file://' + encodeURI(SITE) + 'index.html' + q, kb = (f) => Math.round(statSync(f).size / 1024) + ' KB';
const browser = await launch();
try {
  const page = await browser.newPage(); page.on('pageerror', (e) => console.log('[page error]', String(e).slice(0, 300)));

  if (what === 'land') {
    const out = SITE + 'assets/img/land/'; mkdirSync(out, { recursive: true });
    const W = 1200, H = 900, only = process.argv[3];
    await page.setViewport({ width: W, height: H, deviceScaleFactor: 1 }); await page.goto(url('?no3d'), { waitUntil: 'load' });
    await page.evaluate(async (W, H) => {
      const c = document.createElement('canvas'); c.style.cssText = `position:fixed;left:0;top:0;width:${W}px;height:${H}px;z-index:9999`; document.body.append(c);
      await new Promise((yes, no) => { const s = document.createElement('script'); s.src = 'assets/js/world.js'; s.onload = yes; s.onerror = no; document.head.append(s); });
      const w = window.W = GGWorld.create(c, { base: 'assets/world/', small: false, snap: true, fixed: true, noPlaza: true }); await w.load(w.ORDER);
      const set = w.renderer.setClearColor.bind(w.renderer); window.back = 0; w.renderer.setClearColor = () => set(window.back, 1);
      w.want.refl = 0; w.want.birds = false; w.want.nudge = 0; w.want.grow.fill(1); w.salt.mesh.visible = false; w.salt.mesh.parent.children[0].visible = false;
    }, W, H);
    /* where the camera stands for each: turn, height, and what it looks at */
    const LOOK = { silica: ['morning', 16, 24], kaolin: ['noon', -14, 26], minerals: ['dawn', 12, 19, 1.0], processors: ['morning', -16, 20, .5], farm: ['sunrise', 12, 24] };
    for (const [name, [mood, turn, el, y = 0]] of Object.entries(LOOK)) {
      if (only && only !== name) continue;
      const shots = await page.evaluate((name, mood, turn, el, y) => {
        const w = window.W, i = w.ORDER.indexOf(name), a = i * 72 * Math.PI / 180; w.only(w.ORDER.map((_, k) => k === i)); w.want.mood = [mood, mood, 0];
        Object.assign(w.want.shot, w.SHOT, { az: i * 72 + turn, el, x: Math.sin(a) * 6.6, z: Math.cos(a) * 6.6, y: -.35 + y, w: 14.2, h: 10.4, fov: 20 });
        const one = (bg) => { window.back = bg; w.still(0, 3); w.salt.mesh.visible = false; w.still(0, 1); return document.querySelector('body > canvas:last-of-type').toDataURL('image/png').slice(22); }; return [one(0x000000), one(0xffffff)];
      }, name, mood, turn, el, y);
      const [b, w] = await Promise.all(shots.map((s) => sharp(Buffer.from(s, 'base64')).removeAlpha().raw().toBuffer({ resolveWithObject: true })));
      const n = b.info.width * b.info.height, px = Buffer.alloc(n * 4);
      for (let k = 0; k < n; k++) { const j = k * 3, al = 255 - ((w.data[j] - b.data[j]) + (w.data[j + 1] - b.data[j + 1]) + (w.data[j + 2] - b.data[j + 2])) / 3, a = Math.max(0, Math.min(255, al)); px[k * 4 + 3] = a; if (a > 1) for (let q = 0; q < 3; q++) px[k * 4 + q] = Math.min(255, b.data[j + q] * 255 / a); }
      const cut = await sharp(px, { raw: { width: b.info.width, height: b.info.height, channels: 4 } }).png().toBuffer(), trim = await sharp(cut).trim({ threshold: 4 }).toBuffer({ resolveWithObject: true });
      /* the same size on the page for all five: 4 by 3, standing on the same line */
      const S = Math.max(trim.info.width / 4, trim.info.height / 3) * 1.02, w4 = Math.round(S * 4), h3 = Math.round(S * 3), L = Math.round((w4 - trim.info.width) / 2), T = Math.round((h3 - trim.info.height) * .7);
      const full = await sharp(trim.data).extend({ left: L, right: w4 - trim.info.width - L, top: T, bottom: h3 - trim.info.height - T, background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
      for (const s of [480, 960]) { const f = `${out}${name}-${s}.webp`; await sharp(full).resize(s, s * .75, { fit: 'fill' }).webp({ quality: 82, alphaQuality: 90, effort: 6 }).toFile(f); console.log(f.split('/').pop(), kb(f)); }
    }
  }

  /* The site's own pages with everything but the 3D hidden, photographed where the camera stops.
     [page, name of the picture, where to scroll to, something to do first] */
  if (what === 'scenes') {
    const out = SITE + 'assets/img/world/', only = process.argv[3] && process.argv[3].split(','); mkdirSync(out, { recursive: true });
    const chapter = (id) => ['index.html', id, `.world--${id}`], first = (p, id) => [p + '.html', id + '-hero', null];
    const WIDE = [['index.html', 'dawn', null], ...['silica', 'kaolin', 'minerals', 'processors', 'farm'].map(chapter), ['index.html', 'night-wide', '.strength__win'], ['index.html', 'globe', '.beyond'],
      first('kaolin', 'kaolin'), first('minerals', 'minerals'), first('processors', 'processors'), first('farm-house', 'farm'), ['silica-sand.html', 'works', '.plant__win'], ['silica-sand.html', 'sieve', '.quality__win', 'sieve']];
    const TALL = WIDE.filter((x) => !['globe', 'night-wide'].includes(x[1]));
    for (const [list, W, H, D, tail, width] of [[WIDE, 1600, 900, 1.25, '', 1920], [TALL, 430, 880, 2, '-tall', 860]]) {
      let open = '';
      for (const [file, name, at, act] of list) {
        if (only && !only.includes(name)) continue;
        if (open !== file) {
          await page.setViewport({ width: W, height: H, deviceScaleFactor: D }); await page.goto('file://' + encodeURI(SITE) + file, { waitUntil: 'domcontentloaded' }); open = file;
          await page.waitForFunction(() => document.documentElement.classList.contains('is-open'), { timeout: 60000, polling: 200 }); await nap(3400);
          await page.addStyleTag({ content: 'body > *:not(.stage), body > *:not(.stage) * { visibility: hidden !important; transition: none !important; }' });
          await page.evaluate(() => { const w = GG.stage.world; w.frameHooks.push(() => { w.want.title = 0; }); });
        }
        await page.evaluate((q) => { scrollTo({ top: q ? document.querySelector(q).getBoundingClientRect().top + scrollY + 6 : 0, behavior: 'instant' }); }, at); await nap(1500);
        if (act === 'sieve') { await page.evaluate(() => document.querySelector('.hold').dispatchEvent(new KeyboardEvent('keydown', { key: ' ', bubbles: true }))); await nap(5200); }
        const f = `${out}${name}${tail}.webp`; await sharp(await page.screenshot({ type: 'png' })).resize(width).webp({ quality: 74, effort: 6 }).toFile(f); console.log(f.split('/').pop(), kb(f));
      }
    }
  }

  if (what === 'hours') {
    const out = SITE + 'assets/img/world/', W = 960, H = 640; mkdirSync(out, { recursive: true });
    await page.setViewport({ width: W, height: H, deviceScaleFactor: 1 }); await page.goto(url('?no3d'), { waitUntil: 'load' });
    await page.evaluate(async (W, H) => {
      const c = document.createElement('canvas'); c.style.cssText = `position:fixed;left:0;top:0;width:${W}px;height:${H}px;z-index:9999`; document.body.append(c);
      await new Promise((yes, no) => { const s = document.createElement('script'); s.src = 'assets/js/world.js'; s.onload = yes; s.onerror = no; document.head.append(s); });
      const w = window.W = GGWorld.create(c, { base: 'assets/world/', small: false, snap: true, fixed: true, noPlaza: true, files: { silica: 'works' } }); await w.load(['silica']); w.want.nudge = 0; w.want.grow.fill(1); w.want.title = 0;
      Object.assign(w.want.shot, w.SHOT, { az: 10, el: 12, x: 0, y: .8, z: 7, w: 15.5, h: 8, sx: 0, sy: -.3, hz: -.10, hw: .12, sky: .2 });
    }, W, H);
    for (const mood of ['dawn', 'morning', 'noon', 'sunset', 'night', 'sunrise']) {
      await page.evaluate((m) => { const w = window.W; w.want.mood = [m, m, 0]; w.snap = true; w.still(6, 3); }, mood); await nap(120);
      const f = `${out}hour-${mood}.webp`; await sharp(await page.screenshot({ type: 'png' })).webp({ quality: 78, effort: 6 }).toFile(f); console.log(f.split('/').pop(), kb(f));
    }
  }
} finally { await browser.close(); }
