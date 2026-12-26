/* Photographs pages of the site in the installed Chrome, with the 3D running.
     node shoot.mjs <url> <out-prefix> <WxHxDPR> <step…>
   Steps run in order; most of them save <out-prefix>-<n>.jpg:
     open             wait until the opening has played, then photograph
     ready            the same without a photograph
     t=<ms>           wait, then photograph
     #id[+px | +50%]  go there (px or a part of its height further), then photograph
     js:<expression>  run it in the page and print the answer
     key:<Name>       press a key
     tap:<selector>   click something
     snap             photograph now
   RM=1 asks for reduced motion. HOLD=<ms> changes the pause after a move (1700). */
import puppeteer from 'puppeteer-core';
import { existsSync } from 'node:fs';

const CHROMES = [process.env.CHROME, '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', 'C:/Program Files/Google/Chrome/Application/chrome.exe'];
/* strict: the browser as a visitor has it, without leave to read other files on the disk */
export const launch = ({ strict = false } = {}) => puppeteer.launch({
  executablePath: CHROMES.find((p) => p && existsSync(p)), headless: true, protocolTimeout: 120000,
  args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--hide-scrollbars', '--no-first-run', '--no-default-browser-check', '--mute-audio', ...(strict ? [] : ['--allow-file-access-from-files'])],
});
export const nap = (ms) => new Promise((r) => setTimeout(r, ms));
/* Chrome sometimes goes without saying so, and waiting for its goodbye would hang the script for good */
export const shut = async (b) => { await Promise.race([b.close().catch(() => {}), nap(4000)]); setTimeout(() => process.exit(), 600).unref(); };

if (process.argv[1] && process.argv[1].endsWith('shoot.mjs')) {
  const [url, out, size, ...steps] = process.argv.slice(2);
  const [W, H, D] = size.split('x').map(Number), hold = Number(process.env.HOLD || 1700);
  const browser = await launch();
  try {
    const page = await browser.newPage(), phone = W < 700;
    await page.setViewport({ width: W, height: H, deviceScaleFactor: D || 1, isMobile: phone, hasTouch: phone });
    if (process.env.RM) await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
    page.on('console', (m) => { if (['error', 'warn', 'warning'].includes(m.type())) console.log('[' + m.type() + ']', m.text().slice(0, 300)); });
    page.on('pageerror', (e) => console.log('[page error]', String(e.stack || e).slice(0, 500)));
    page.on('requestfailed', (r) => { const f = r.failure(); if (!f || f.errorText !== 'net::ERR_ABORTED') console.log('[failed]', r.url()); });
    page.on('response', (r) => { if (r.status() >= 400) console.log('[' + r.status() + ']', r.url()); });
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    let n = 0;
    const shot = async (name) => { n++; const f = `${out}-${n}.jpg`; await page.screenshot({ path: f, type: 'jpeg', quality: 82 }); console.log(f.split('/').pop(), name); };
    const opened = async () => { await page.waitForFunction(() => document.documentElement.classList.contains('is-open'), { timeout: 60000, polling: 200 }).catch(() => console.log('!! never opened')); await nap(phone ? 2600 : 3200); };
    for (const s of steps) {
      if (s === 'open') { await opened(); await shot(s); }
      else if (s === 'ready') await opened();
      else if (s === 'snap') await shot(s);
      else if (s.startsWith('t=')) { await nap(Number(s.slice(2))); await shot(s); }
      else if (s.startsWith('js:')) console.log(s.slice(3, 60), '→', JSON.stringify(await page.evaluate(s.slice(3))));
      else if (s.startsWith('key:')) { await page.keyboard.press(s.slice(4)); await nap(350); }
      else if (s.startsWith('tap:')) { await page.click(s.slice(4)); await nap(900); }
      else if (s.startsWith('#')) {
        const m = s.match(/^(#[\w-]+)(?:\+(-?[\d.]+)(%?))?$/);
        const y = await page.evaluate((q, d, pc) => { const e = document.querySelector(q); if (!e) return null; const r = e.getBoundingClientRect(), y = r.top + scrollY + (pc ? r.height * d / 100 : d); scrollTo({ top: y, behavior: 'instant' }); return y; }, m[1], Number(m[2] || 0), m[3]);
        if (y === null) { console.log('!! not found', s); continue; }
        await nap(hold); await shot(s);
      }
    }
  } finally { await shut(browser); }
}
