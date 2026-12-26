/* Reads every page the way a visitor does and lists what is wrong.
     node check.mjs <mode> <WxHxDPR> [page…]
   Modes:
     web      through the preview server (python3 tools/serve.py)
     file     opened by a double-click, from the disk
     calm     the visitor asks for less motion
     flat     the browser cannot draw 3D
     review   with ?review, which outlines the sample values
   It scrolls through the whole page, collects errors from the browser, and then looks
   for: words that never became visible, links that something always covers, dead links,
   missing names, repeated ids, a page wider than the screen, broken pictures and leftovers
   such as "undefined". */
import { fileURLToPath } from 'node:url';
import { launch, nap, shut } from './shoot.mjs';

const [mode = 'web', size = '1440x900x1', ...rest] = process.argv.slice(2), [W, H, D] = size.split('x').map(Number), phone = W < 700;
const pages = rest.length ? rest : ['index.html', 'silica-sand.html', 'kaolin.html', 'minerals.html', 'processors.html', 'farm-house.html'];
const base = mode === 'file' ? 'file://' + encodeURI(fileURLToPath(new URL('../../ghanshyam-group/', import.meta.url))) : 'http://localhost:8765/';
const pace = Number(process.env.PACE || (mode === 'calm' || mode === 'flat' ? 110 : 170));   /* ms on each half screen */
const query = { flat: '?no3d', review: '?review' }[mode] || '';

const browser = await launch({ strict: mode === 'file' });
try {
  for (const pg of pages) {
    const page = await browser.newPage(), bad = [];
    await page.setViewport({ width: W, height: H, deviceScaleFactor: D || 1, isMobile: phone, hasTouch: phone });
    if (mode === 'calm') await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
    page.on('console', (m) => { if (['error', 'warn', 'warning'].includes(m.type()) && !(mode === 'flat' && /still pictures/.test(m.text()))) bad.push('[' + m.type() + '] ' + m.text().slice(0, 220)); });
    page.on('pageerror', (e) => bad.push('[page error] ' + String(e.stack || e).slice(0, 300)));
    page.on('requestfailed', (r) => { const f = r.failure(); if (!f || f.errorText !== 'net::ERR_ABORTED') bad.push('[failed] ' + r.url()); });
    page.on('response', (r) => { if (r.status() >= 400) bad.push('[' + r.status() + '] ' + r.url()); });

    const t0 = Date.now(); await page.goto(base + pg + query, { waitUntil: 'domcontentloaded' });
    if (pg !== 'brand.html') await page.waitForFunction(() => document.documentElement.classList.contains('is-open'), { timeout: 40000, polling: 100 }).catch(() => bad.push('!! never opened'));
    const opened = Date.now() - t0; await nap(1200);

    /* down the page, half a screen at a time, noting how visible every piece of text gets */
    await page.evaluate(() => {
      const list = [...document.querySelectorAll('main :is(h1, h2, h3, h4, p, li, dt, dd, a, button, blockquote, figcaption, label, summary)')].filter((e) => e.textContent.trim() && ![...e.children].some((c) => c.matches('h1, h2, h3, h4, p, ul, dl')) && !e.closest('dialog, .sr-only, noscript, details:not([open]) > :not(summary)'));
      window.__seen = new Map(list.map((e) => [e, 0]));
      window.__look = () => { for (const [e, was] of window.__seen) { if (was > .9) continue; const r = e.getBoundingClientRect(); if (r.width < 2 || r.height < 2) { if (r.bottom > 0 && r.top < innerHeight) window.__seen.set(e, 1); continue; } if ( r.bottom < 20 || r.top > innerHeight - 20 ) continue; if (r.right < 0 || r.left > innerWidth) { if (e.closest('[tabindex="0"], .belt__track, .places__list, [data-side]') || (() => { for (let n = e; n; n = n.parentElement) if (/auto|scroll/.test(getComputedStyle(n).overflowX) && n.scrollWidth > n.clientWidth + 4) return true; return false; })()) window.__seen.set(e, 1); continue; } let o = 1; for (let n = e; n && n !== document.body; n = n.parentElement) { const c = getComputedStyle(n); if (n === e && c.visibility === 'hidden') { o = 0; break; } o *= +c.opacity; } if (o > was) window.__seen.set(e, o); } };
      /* what a finger would really hit in the middle of each link: '' once a tap has reached it, else what lay on top */
      window.__taps = new Map();
      window.__tap = () => { for (const e of document.querySelectorAll('main :is(a[href], button)')) {
        const r = e.getClientRects()[0]; if (window.__taps.get(e) === '' || e.disabled || !r || r.width < 4) continue;
        const x = r.left + r.width / 2, y = r.top + r.height / 2; if (x < 4 || x > innerWidth - 4 || y < 4 || y > innerHeight - 4) continue;
        let o = 1; for (let n = e; n && n !== document.body; n = n.parentElement) { const c = getComputedStyle(n); o *= c.visibility === 'hidden' ? 0 : +c.opacity; } if (o < .6) continue;
        const hit = document.elementFromPoint(x, y); if (hit && hit.closest('.site-header, [class*="fab"]')) continue;
        const mate = hit && e.matches('.spot') && hit.closest('.spot');   /* the plant's markers pass a tap on to the nearest one */
        window.__taps.set(e, e.contains(hit) || mate ? '' : hit ? hit.tagName.toLowerCase() + '.' + String(hit.getAttribute('class') || '').split(' ')[0] : 'nothing');
      } };
    });
    const tall = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < tall; y += H * .5) { await page.evaluate((y) => { scrollTo({ top: y, behavior: 'instant' }); }, y); await nap(pace); await page.evaluate(() => { window.__look(); window.__tap(); }); }

    const found = await page.evaluate((mode) => {
      const out = [], root = document.documentElement, vis = (e) => { const c = getComputedStyle(e); return c.display !== 'none' && c.visibility !== 'hidden'; };
      const name = (e) => (e.getAttribute('aria-label') || e.textContent || (e.querySelector('img') || {}).alt || (e.getAttribute('aria-labelledby') ? 'x' : '') || e.title || '').trim();
      const ids = {}; document.querySelectorAll('[id]').forEach((e) => { ids[e.id] = (ids[e.id] || 0) + 1; }); Object.entries(ids).forEach(([id, n]) => { if (n > 1) out.push('id used ' + n + ' times: ' + id); });
      document.querySelectorAll('img:not([alt])').forEach((e) => out.push('picture without alt: ' + e.src.split('/').pop()));
      document.querySelectorAll('button, a[href]').forEach((e) => { if (!e.closest('[aria-hidden="true"]') && !name(e)) out.push('no name: ' + e.outerHTML.slice(0, 120)); });
      ['aria-controls', 'aria-labelledby', 'aria-describedby'].forEach((a) => document.querySelectorAll('[' + a + ']').forEach((e) => e.getAttribute(a).split(/\s+/).forEach((id) => { if (id && !document.getElementById(id)) out.push(a + ' points at nothing: #' + id); })));
      document.querySelectorAll('[aria-hidden="true"] :is(a[href], button, input):not([tabindex="-1"])').forEach((e) => { if (vis(e) && !e.closest('[inert]')) out.push('can be focused though hidden: ' + e.outerHTML.slice(0, 100)); });
      document.querySelectorAll('a[href^="#"]').forEach((e) => { const id = decodeURIComponent(e.getAttribute('href').slice(1)); if (id && !document.getElementById(id) && !/^(grade|product)-/.test(id)) out.push('dead link: #' + id); });
      const h1 = document.querySelectorAll('main h1').length; if (h1 !== 1) out.push('main headings: ' + h1);
      [...document.querySelectorAll('main h1, main h2, main h3, main h4')].filter((e) => getComputedStyle(e).display !== 'none').map((e) => +e.tagName[1]).forEach((x, i, a) => { if (i && x > a[i - 1] + 1) out.push('heading jumps from h' + a[i - 1] + ' to h' + x); });
      (document.body.innerText.match(/undefined|NaN|\[object|\{[a-z]+\.[a-z.]+\}|\u2014/g) || []).forEach((x) => out.push('leftover in the text: ' + x));
      if (root.scrollWidth > root.clientWidth) out.push('page wider than the screen: ' + root.scrollWidth + ' > ' + root.clientWidth);
      document.querySelectorAll('img').forEach((e) => { if (e.complete && !e.naturalWidth && e.currentSrc) out.push('broken picture: ' + e.currentSrc.split('/').pop()); });
      window.__taps.forEach((by, e) => { if (by) out.push('a tap never reaches "' + name(e).slice(0, 40) + '": covered by ' + by); });
      const shown = [...window.__seen].filter(([e]) => getComputedStyle(e).display !== 'none' && e.offsetParent !== null && !e.closest('[aria-hidden="true"], [inert]')), never = shown.filter(([, o]) => o < .3), by = {};
      never.forEach(([e]) => { let n = e, top = e; while ((n = n.parentElement) && n !== document.body) { const c = getComputedStyle(n); if (+c.opacity < .3 || c.visibility === 'hidden') top = n; } const k = ((e.closest('section') || {}).id || '?') + ' .' + String(top.className || top.tagName).trim().split(/\s+/).join('.'); (by[k] = by[k] || []).push(e.textContent.trim().slice(0, 26)); });
      if (never.length) out.push('never became visible, ' + never.length + ' of ' + shown.length + ':' + Object.entries(by).slice(0, 14).map(([k, v]) => '\n      ' + k + ' (' + v.length + ') ' + v.slice(0, 2).join(' / ')).join(''));
      if (mode === 'calm') { const run = document.getAnimations().filter((a) => a.playState === 'running'); if (run.length) out.push('still moving: ' + [...new Set(run.map((a) => (a.animationName || a.transitionProperty) + ' on .' + (a.effect.target || {}).className))].slice(0, 5).join(', ')); document.querySelectorAll('video').forEach((v) => { if (!v.paused) out.push('film still playing: ' + v.currentSrc.split('/').pop()); }); }
      if (mode === 'review') { const n = document.querySelectorAll('[data-sample]').length, badge = document.querySelector('.review-badge'); out.push('(' + n + ' sample values outlined, badge ' + (badge && vis(badge) ? 'shown' : 'missing') + ')'); }
      return [...new Set(out)].slice(0, 16);
    }, mode);
    const all = [...new Set(bad)].slice(0, 8).concat(found), real = all.filter((x) => x[0] !== '(');
    console.log(`${pg} ${mode} ${W}x${H}: opened in ${opened} ms, ${Math.round(tall / H)} screens, ${real.length ? 'look at:' : 'OK'}${all.length ? '\n   ' + all.join('\n   ') : ''}`);
    await page.close();
  }
} finally { await shut(browser); }
