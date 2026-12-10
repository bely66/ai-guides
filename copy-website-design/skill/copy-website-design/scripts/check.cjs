#!/usr/bin/env node
// check.cjs <site folder | index.html | url> <outdir> [--ref <capture dir>] [--forbid "Brand,brand.com"] [--widths 1440,390]
// Screenshots the rebuild at the same widths as the capture, then runs RTL and copy checks.
// With --ref it also writes side-by-side images (original | rebuild) for each width.
// Exit code 0 = no FAIL. WARN lines need a look but do not fail.
const path = require('path');
const fs = require('fs');
const { pathToFileURL } = require('url');
const { loadPlaywright, launch } = require('./pw.cjs');

const args = process.argv.slice(2);
if (args.length < 2) { console.error('usage: check.cjs <site|url> <outdir> [--ref dir] [--forbid "A,B"] [--widths 1440,390]'); process.exit(2); }
const [target, out] = args;
const opt = (k, d) => { const i = args.indexOf(k); return i > 0 ? args[i + 1] : d; };
const ref = opt('--ref', null);
const forbid = opt('--forbid', '').split(',').map(s => s.trim()).filter(Boolean);
const widths = opt('--widths', '1440,390').split(',').map(Number);
fs.mkdirSync(out, { recursive: true });

let url = target, siteDir = null;
if (!/^https?:/.test(target)) {
  const p = path.resolve(target);
  const file = fs.statSync(p).isDirectory() ? path.join(p, 'index.html') : p;
  siteDir = path.dirname(file); url = pathToFileURL(file).href;
}

const results = [];
const add = (level, name, detail) => results.push({ level, name, detail });

// Static scan of the rebuild's own CSS: physical left/right properties break RTL mirroring.
function scanCss(dir) {
  const files = [];
  const walk = d => { for (const f of fs.readdirSync(d, { withFileTypes: true })) {
    if (f.name === 'node_modules' || f.name.startsWith('.')) continue;
    const p = path.join(d, f.name);
    if (f.isDirectory()) walk(p); else if (/\.(css|html)$/.test(f.name)) files.push(p);
  } };
  walk(dir);
  const bad = /(?<![-\w])(margin-left|margin-right|padding-left|padding-right|border-left|border-right|text-align\s*:\s*(left|right)|float\s*:\s*(left|right)|(?<![\w-])left\s*:|(?<![\w-])right\s*:)/g;
  const hits = [];
  for (const f of files) {
    const lines = fs.readFileSync(f, 'utf8').split('\n');
    let inCss = f.endsWith('.css');
    lines.forEach((ln, i) => {
      if (f.endsWith('.html')) { if (/<style/i.test(ln)) inCss = true; if (/<\/style/i.test(ln)) { inCss = false; } }
      if (!inCss || /rtl-ok/.test(ln)) return;
      const m = ln.match(bad); if (m) hits.push(`${path.relative(dir, f)}:${i + 1}  ${ln.trim().slice(0, 90)}`);
    });
  }
  return hits;
}

// Runs in the page: checks that need the real layout.
function pageChecks(forbid) {
  const AR = /[؀-ۿ]/;
  const r = { lang: document.documentElement.lang, dir: getComputedStyle(document.documentElement).direction, dirAttr: document.documentElement.getAttribute('dir') };
  r.hScroll = document.documentElement.scrollWidth - innerWidth;
  const ls = [], fonts = {}, small = [], imgsBad = [], noAlt = [];
  let western = 0, eastern = 0;
  for (const el of document.body.querySelectorAll('*')) {
    const s = getComputedStyle(el); const b = el.getBoundingClientRect();
    if (s.display === 'none' || s.visibility === 'hidden' || b.width < 1) continue;
    const t = [...el.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join('').trim();
    if (t && AR.test(t)) {
      if (s.letterSpacing !== 'normal' && Math.abs(parseFloat(s.letterSpacing)) > 0.01) ls.push(`${el.tagName.toLowerCase()} "${t.slice(0, 30)}" letter-spacing ${s.letterSpacing}`);
      const fam = s.fontFamily.split(',')[0].replace(/["']/g, '').trim(); fonts[fam] = (fonts[fam] || 0) + t.length;
      western += (t.match(/[0-9]/g) || []).length; eastern += (t.match(/[٠-٩]/g) || []).length;
    }
    if ((el.tagName === 'A' || el.tagName === 'BUTTON') && innerWidth < 768 && b.height < 40 && b.height > 0 && el.innerText.trim()) small.push(`"${el.innerText.trim().slice(0, 24)}" ${Math.round(b.height)}px`);
    if (el.tagName === 'IMG') { if (el.complete && el.naturalWidth === 0) imgsBad.push(el.getAttribute('src')); if (!el.hasAttribute('alt')) noAlt.push(el.getAttribute('src')); }
  }
  r.letterSpacing = ls.slice(0, 10);
  r.arabicFonts = Object.entries(fonts).sort((a, b) => b[1] - a[1]).map(([f, n]) => ({ f, n, ok: document.fonts.check(`16px "${f}"`, 'مرحبا') && [...document.fonts].some(ff => ff.family.replace(/["']/g, '') === f && ff.status === 'loaded') }));
  r.digits = { western, eastern };
  r.smallTargets = small.slice(0, 10); r.brokenImgs = imgsBad.slice(0, 10); r.noAlt = noAlt.slice(0, 10);
  // The credit line ("Design inspired by X") may name the original: mark it with data-credit.
  const clone = document.documentElement.cloneNode(true); clone.querySelectorAll('[data-credit]').forEach(e => e.remove());
  const html = clone.outerHTML.toLowerCase();
  const text = (clone.querySelector('body') || clone).textContent.toLowerCase();
  r.forbidden = forbid.filter(w => text.includes(w.toLowerCase()) || html.includes(w.toLowerCase()));
  r.arabicShare = (() => { const t = document.body.innerText.replace(/\s/g, ''); const a = (t.match(/[؀-ۿ]/g) || []).length; const l = (t.match(/[A-Za-z]/g) || []).length; return a + l ? a / (a + l) : 0; })();
  return r;
}

async function sideBySide(browser, a, b, outFile, w) {
  const pg = await browser.newPage({ viewport: { width: 1600, height: 900 } });
  const d64 = f => 'data:image/png;base64,' + fs.readFileSync(f).toString('base64');
  await pg.setContent(`<body style="margin:0;background:#222;display:flex;gap:16px;padding:16px;font:14px sans-serif;color:#ccc;align-items:flex-start">
    <figure style="margin:0;flex:1"><figcaption>original (${w}px)</figcaption><img src="${d64(a)}" style="width:100%"></figure>
    <figure style="margin:0;flex:1"><figcaption>rebuild (${w}px)</figcaption><img src="${d64(b)}" style="width:100%"></figure></body>`);
  await pg.waitForTimeout(300);
  await pg.screenshot({ path: outFile, fullPage: true });
  await pg.close();
}

(async () => {
  const pw = loadPlaywright();
  const browser = await launch(pw);
  const per = {};
  for (const w of widths) {
    const mobile = w < 768;
    const ctx = await browser.newContext({ viewport: { width: w, height: mobile ? 844 : 900 }, deviceScaleFactor: mobile ? 2 : 1, isMobile: mobile, hasTouch: mobile });
    const pg = await ctx.newPage();
    const errs = []; pg.on('pageerror', e => errs.push(e.message)); pg.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    await pg.goto(url, { waitUntil: 'load', timeout: 60000 });
    try { await pg.waitForLoadState('networkidle', { timeout: 8000 }); } catch (e) {}
    await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(600);
    await pg.screenshot({ path: path.join(out, `${w}_first.png`) });
    await pg.screenshot({ path: path.join(out, `${w}_full.png`), fullPage: true });
    per[w] = { ...(await pg.evaluate(pageChecks, forbid)), errors: errs.slice(0, 5) };
    await ctx.close();
    if (ref) {
      for (const k of ['first', 'full']) {
        const a = path.join(ref, `${w}_${k}.png`), b = path.join(out, `${w}_${k}.png`);
        if (fs.existsSync(a)) await sideBySide(browser, a, b, path.join(out, `compare_${w}_${k}.png`), w);
      }
    }
  }
  await browser.close();

  const d = per[widths[0]];
  add(d.lang && d.lang.startsWith('ar') ? 'PASS' : 'FAIL', 'html lang="ar"', `lang=${d.lang || 'missing'}`);
  add(d.dirAttr === 'rtl' && d.dir === 'rtl' ? 'PASS' : 'FAIL', 'html dir="rtl"', `dir attr=${d.dirAttr}, computed=${d.dir}`);
  for (const w of widths) add(per[w].hScroll <= 1 ? 'PASS' : 'FAIL', `no side scroll at ${w}px`, `overflow ${per[w].hScroll}px`);
  const ls = widths.flatMap(w => per[w].letterSpacing);
  add(ls.length ? 'FAIL' : 'PASS', 'no letter-spacing on Arabic text', ls.slice(0, 5).join(' | '));
  const af = d.arabicFonts[0];
  add(af && af.ok ? 'PASS' : 'FAIL', 'Arabic web font loaded', af ? `${af.f} (${af.ok ? 'loaded' : 'NOT loaded, falls back'})` : 'no Arabic text found');
  add(d.arabicShare >= 0.7 ? 'PASS' : 'WARN', 'copy is mostly Arabic', `${Math.round(d.arabicShare * 100)}% Arabic letters`);
  add(d.digits.western && d.digits.eastern ? 'WARN' : 'PASS', 'one digit style (0-9 or ٠-٩), not both', `western ${d.digits.western}, eastern ${d.digits.eastern}`);
  if (forbid.length) add(d.forbidden.length ? 'FAIL' : 'PASS', 'no original brand name, domain or asset URL', d.forbidden.join(', ') || `checked: ${forbid.join(', ')}`);
  const broken = widths.flatMap(w => per[w].brokenImgs);
  add(broken.length ? 'FAIL' : 'PASS', 'no broken images', broken.join(', '));
  add(d.noAlt.length ? 'WARN' : 'PASS', 'images have alt', d.noAlt.join(', '));
  const m = per[widths.find(w => w < 768)] || null;
  if (m) add(m.smallTargets.length ? 'WARN' : 'PASS', 'tap targets >= 40px on mobile', m.smallTargets.join(', '));
  const errs = [...new Set(widths.flatMap(w => per[w].errors))];
  add(errs.length ? 'WARN' : 'PASS', 'no console errors', errs.join(' | ').slice(0, 300));
  if (siteDir) { const hits = scanCss(siteDir); add(hits.length ? 'WARN' : 'PASS', 'logical CSS (no margin-left, padding-right, left:, text-align:left ...)', hits.length ? `${hits.length} lines, first: ${hits.slice(0, 4).join(' || ')}  (add /* rtl-ok */ when physical is meant)` : ''); }

  const lines = results.map(r => `${r.level.padEnd(4)}  ${r.name}${r.detail ? '  -  ' + r.detail : ''}`);
  const fails = results.filter(r => r.level === 'FAIL').length, warns = results.filter(r => r.level === 'WARN').length;
  lines.push('', `${results.length - fails - warns} PASS, ${warns} WARN, ${fails} FAIL`, `screenshots: ${out}/<width>_first.png, <width>_full.png${ref ? ', compare_<width>_first.png' : ''}`);
  fs.writeFileSync(path.join(out, 'CHECK.txt'), lines.join('\n') + '\n');
  console.log(lines.join('\n'));
  process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
