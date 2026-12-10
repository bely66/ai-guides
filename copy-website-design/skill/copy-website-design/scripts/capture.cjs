#!/usr/bin/env node
// capture.cjs <url> <outdir> [--widths 1440,390] [--max-height 14000]
// Opens a page with Playwright at desktop and mobile widths. Saves screenshots
// (first screen + full page) and the real computed styles: colours, fonts,
// type scale, spacing, radii, shadows, CSS variables, section map, every visible word.
// Output: <outdir>/<w>_first.png, <w>_full.png, capture_<w>.json, SUMMARY.md
const path = require('path');
const fs = require('fs');
const { loadPlaywright, launch } = require('./pw.cjs');

const args = process.argv.slice(2);
if (args.length < 2) { console.error('usage: capture.cjs <url> <outdir> [--widths 1440,390] [--max-height 14000]'); process.exit(2); }
const [url, out] = args;
const opt = (k, d) => { const i = args.indexOf(k); return i > 0 ? args[i + 1] : d; };
const widths = opt('--widths', '1440,390').split(',').map(Number);
const MAXH = +opt('--max-height', 14000);
fs.mkdirSync(out, { recursive: true });

const UA_DESK = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';
const UA_MOB = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1';

// Runs inside the page. Reads computed styles of every visible element.
function extract() {
  const vw = innerWidth;
  const vis = el => {
    const b = el.getBoundingClientRect();
    if (b.width < 1 || b.height < 1) return null;
    const s = getComputedStyle(el);
    if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity === 0) return null;
    return { b, s };
  };
  const ownText = el => [...el.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join(' ').replace(/\s+/g, ' ').trim();
  const bump = (m, k, w = 1) => { if (k == null || k === '') return; m[k] = (m[k] || 0) + w; };
  const top = (m, n) => Object.entries(m).sort((a, b) => b[1] - a[1]).slice(0, n).map(([v, c]) => ({ v, n: Math.round(c) }));
  const transparent = c => !c || c === 'transparent' || /rgba\([^)]*,\s*0\)$/.test(c);
  const rgbToHex = c => {
    const m = c && c.match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)/);
    if (!m) return c;
    const h = [m[1], m[2], m[3]].map(x => (+x | 0).toString(16).padStart(2, '0')).join('');
    return '#' + h + (m[4] !== undefined && +m[4] < 1 ? ` @${(+m[4]).toFixed(2)}` : '');
  };

  const textColor = {}, bgColor = {}, borderColor = {}, families = {}, radii = {}, spacing = {}, shadows = {}, gradients = {};
  const typeMap = {};
  const words = [];
  const all = document.body.querySelectorAll('*');
  for (const el of all) {
    if (['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEMPLATE', 'META', 'LINK'].includes(el.tagName)) continue;
    const v = vis(el); if (!v) continue;
    const { b, s } = v;
    const area = Math.min(b.width, vw) * Math.min(b.height, 2000);
    if (!transparent(s.backgroundColor)) bump(bgColor, rgbToHex(s.backgroundColor), area / 1000);
    if (s.backgroundImage && s.backgroundImage.includes('gradient')) bump(gradients, s.backgroundImage.slice(0, 220), 1);
    if (parseFloat(s.borderTopWidth) > 0 && !transparent(s.borderTopColor)) bump(borderColor, rgbToHex(s.borderTopColor), 1);
    if (s.borderTopLeftRadius !== '0px') bump(radii, s.borderTopLeftRadius, 1);
    if (s.boxShadow !== 'none') bump(shadows, s.boxShadow.slice(0, 160), 1);
    for (const p of ['paddingTop', 'paddingLeft', 'marginTop', 'marginBottom', 'rowGap', 'columnGap']) {
      const n = parseFloat(s[p]); if (n > 0 && n < 400) bump(spacing, Math.round(n) + 'px', 1);
    }
    const t = ownText(el);
    if (t) {
      const w = t.length;
      bump(textColor, rgbToHex(s.color), w);
      bump(families, s.fontFamily, w);
      const key = [s.fontSize, s.fontWeight, s.lineHeight, s.letterSpacing, s.fontFamily.split(',')[0].replace(/["']/g, ''), s.textTransform].join('|');
      if (!typeMap[key]) typeMap[key] = { size: s.fontSize, weight: s.fontWeight, lineHeight: s.lineHeight, letterSpacing: s.letterSpacing, family: s.fontFamily.split(',')[0].replace(/["']/g, ''), transform: s.textTransform, chars: 0, tags: {}, sample: t.slice(0, 60) };
      typeMap[key].chars += w; bump(typeMap[key].tags, el.tagName.toLowerCase(), 1);
      words.push({ tag: el.tagName.toLowerCase(), text: t, y: Math.round(b.top + scrollY), x: Math.round(b.left), w: Math.round(b.width), size: s.fontSize, weight: s.fontWeight, color: rgbToHex(s.color), align: s.textAlign, href: el.closest('a') ? el.closest('a').getAttribute('href') : undefined });
    }
  }

  // CSS custom properties on :root (often the site's own design tokens).
  const vars = {};
  const rs = getComputedStyle(document.documentElement);
  for (const sh of document.styleSheets) {
    let rules; try { rules = sh.cssRules; } catch (e) { continue; }
    for (const r of rules || []) {
      if (r.selectorText && /(^|,)\s*(:root|html)\s*(,|$)/.test(r.selectorText)) {
        for (const p of r.style) if (p.startsWith('--') && Object.keys(vars).length < 300) vars[p] = rs.getPropertyValue(p).trim().slice(0, 120);
      }
    }
  }

  // Section map: descend from body while there is one big wrapper, then list the vertical blocks.
  const big = el => { const v = vis(el); return v && v.b.width >= vw * 0.6 && v.b.height >= 40; };
  let root = document.body;
  for (let i = 0; i < 8; i++) {
    const kids = [...root.children].filter(big);
    if (kids.length === 1) root = kids[0]; else break;
  }
  // Expand <main> and tall wrappers until each block is about one section.
  const expand = (el, depth = 0) => {
    const h = el.getBoundingClientRect().height;
    const kids = [...el.children].filter(big).filter(k => !['absolute', 'fixed'].includes(getComputedStyle(k).position));
    // A wrapper whose 3+ big children stack top to bottom is a page wrapper, whatever its height.
    const stacked = kids.length >= 3 && kids.every((k, i) => i === 0 || k.getBoundingClientRect().top >= kids[i - 1].getBoundingClientRect().bottom - 8);
    if (depth > 6 || (el.tagName !== 'MAIN' && !stacked && h < innerHeight * 1.6)) return [el];
    if (kids.length === 0) return [el];
    if (kids.length === 1) return expand(kids[0], depth + 1);
    return kids.flatMap(k => k.getBoundingClientRect().height > innerHeight * 2.5 ? expand(k, depth + 1) : [k]);
  };
  const blocks = [...root.children].filter(big).filter(el => getComputedStyle(el).position !== 'fixed').flatMap(el => expand(el));
  const sections = blocks.map((el, i) => {
    const { b, s } = vis(el);
    const heads = [...el.querySelectorAll('h1,h2,h3')].filter(vis).slice(0, 4).map(h => h.innerText.replace(/\s+/g, ' ').trim().slice(0, 90));
    const inner = [...el.querySelectorAll('*')].find(c => { const v = vis(c); return v && (v.s.display === 'grid' || v.s.display === 'flex') && c.children.length >= 2; });
    const is = inner ? getComputedStyle(inner) : null;
    return {
      i, tag: el.tagName.toLowerCase(), id: el.id || undefined, cls: (el.className + '').slice(0, 80) || undefined,
      y: Math.round(b.top + scrollY), h: Math.round(b.height), bg: transparent(s.backgroundColor) ? 'transparent' : rgbToHex(s.backgroundColor),
      bgImage: s.backgroundImage !== 'none' ? s.backgroundImage.slice(0, 160) : undefined,
      padding: s.padding, headings: heads,
      text: el.innerText.replace(/\s+/g, ' ').trim().slice(0, 240),
      counts: { links: el.querySelectorAll('a').length, buttons: el.querySelectorAll('button,[role=button]').length, images: el.querySelectorAll('img,picture,video,canvas').length, svgs: el.querySelectorAll('svg').length, inputs: el.querySelectorAll('input,select,textarea').length },
      layout: is ? { display: is.display, dir: is.flexDirection, cols: is.gridTemplateColumns.slice(0, 80), gap: is.gap, justify: is.justifyContent, align: is.alignItems, maxWidth: getComputedStyle(inner).maxWidth } : undefined,
    };
  });

  const buttons = [...document.querySelectorAll('a,button,[role=button]')].map(el => {
    const v = vis(el); if (!v) return null; const { b, s } = v;
    if (transparent(s.backgroundColor) && parseFloat(s.borderTopWidth) === 0) return null;
    const t = el.innerText.replace(/\s+/g, ' ').trim(); if (!t || t.length > 40) return null;
    return { text: t, bg: rgbToHex(s.backgroundColor), color: rgbToHex(s.color), radius: s.borderRadius, padding: s.padding, h: Math.round(b.height), font: `${s.fontWeight} ${s.fontSize}`, border: s.border.slice(0, 50) };
  }).filter(Boolean).slice(0, 25);

  const images = [...document.querySelectorAll('img,picture source,video,svg')].map(el => {
    const v = vis(el); if (!v || v.b.width < 24) return null;
    return { tag: el.tagName.toLowerCase(), alt: el.getAttribute('alt') || el.getAttribute('aria-label') || undefined, w: Math.round(v.b.width), h: Math.round(v.b.height), y: Math.round(v.b.top + scrollY) };
  }).filter(Boolean).slice(0, 80);

  // Merge runs of 1-2 character items on one line (animated counters split into one span per digit).
  const merged = [];
  for (const w of words) {
    const last = merged[merged.length - 1];
    if (last && w.text.length <= 2 && last.y === w.y && last.size === w.size && (last._short || last.text.length <= 2)) { last.text += w.text; last._short = true; continue; }
    merged.push({ ...w });
  }
  merged.forEach(w => delete w._short);
  words.length = 0; words.push(...merged);
  const types = Object.values(typeMap).map(t => ({ ...t, tags: Object.keys(t.tags).join(',') }))
    .sort((a, b) => parseFloat(b.size) - parseFloat(a.size) || b.chars - a.chars).filter(t => t.chars >= 3).slice(0, 30);
  const fontsLoaded = [...document.fonts].filter(f => f.status === 'loaded').map(f => `${f.family} ${f.weight} ${f.style}`);
  const container = sections.map(s => s.layout && s.layout.maxWidth).filter(m => m && m !== 'none');

  return {
    url: location.href, title: document.title, lang: document.documentElement.lang, dir: getComputedStyle(document.documentElement).direction,
    viewport: { w: innerWidth, h: innerHeight }, pageHeight: document.documentElement.scrollHeight,
    body: { bg: rgbToHex(getComputedStyle(document.body).backgroundColor), color: rgbToHex(getComputedStyle(document.body).color), font: getComputedStyle(document.body).fontFamily },
    colors: { text: top(textColor, 12), background: top(bgColor, 12), border: top(borderColor, 8), gradients: top(gradients, 6) },
    fonts: { families: top(families, 8), loaded: [...new Set(fontsLoaded)].slice(0, 30) },
    typeScale: types, radii: top(radii, 10), spacing: top(spacing, 16), shadows: top(shadows, 6), containerMaxWidths: [...new Set(container)].slice(0, 5),
    cssVariables: vars, sections, buttons, images, words,
  };
}

// Best effort: close cookie and consent banners so they do not cover the design.
async function dismissBanners(pg) {
  const labels = [/^accept( all)?( cookies)?$/i, /^allow all/i, /^agree$/i, /^i agree/i, /^got it$/i, /^ok$/i, /^close$/i, /^reject( all)?$/i, /^decline$/i];
  for (const re of labels) {
    const btn = pg.getByRole('button', { name: re }).first();
    try { if (await btn.isVisible({ timeout: 300 })) { await btn.click({ timeout: 1500 }); await pg.waitForTimeout(400); } } catch (e) {}
  }
}

(async () => {
  const pw = loadPlaywright();
  const browser = await launch(pw);
  const summary = [];
  for (const w of widths) {
    const mobile = w < 768;
    const ctx = await browser.newContext({ viewport: { width: w, height: mobile ? 844 : 900 }, deviceScaleFactor: mobile ? 2 : 1, isMobile: mobile, hasTouch: mobile, userAgent: mobile ? UA_MOB : UA_DESK, locale: 'en-US' });
    const pg = await ctx.newPage();
    try { await pg.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 }); } catch (e) { console.error(`[${w}] goto: ${e.message.split('\n')[0]}`); }
    try { await pg.waitForLoadState('networkidle', { timeout: 15000 }); } catch (e) {}
    await pg.waitForTimeout(1500);
    await dismissBanners(pg);
    await pg.screenshot({ path: path.join(out, `${w}_first.png`) });
    // Scroll down slowly so lazy images and scroll animations load.
    const H = await pg.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < Math.min(H, MAXH); y += 500) { await pg.evaluate(v => window.scrollTo(0, v), y); await pg.waitForTimeout(150); }
    await pg.evaluate(() => window.scrollTo(0, 0)); await pg.waitForTimeout(1200);
    const data = await pg.evaluate(extract);
    const fullH = Math.min(data.pageHeight, MAXH);
    await pg.screenshot({ path: path.join(out, `${w}_full.png`), fullPage: fullH === data.pageHeight, clip: fullH < data.pageHeight ? { x: 0, y: 0, width: w, height: fullH } : undefined });
    fs.writeFileSync(path.join(out, `capture_${w}.json`), JSON.stringify(data, null, 1));
    summary.push(data);
    console.log(`[${w}] ${data.title} | height ${data.pageHeight}px | ${data.sections.length} sections | ${data.words.length} text items`);
    await ctx.close();
  }
  await browser.close();

  // Human-readable summary of the desktop capture (first width).
  const d = summary[0];
  const L = [];
  L.push(`# Capture summary`, '', `- URL: ${d.url}`, `- Title: ${d.title}`, `- Lang/dir: ${d.lang || '?'} / ${d.dir}`, `- Page height at ${d.viewport.w}px: ${d.pageHeight}px`, `- Body: bg ${d.body.bg}, text ${d.body.color}, font ${d.body.font}`, '');
  L.push('## Colours (text, by characters)', ...d.colors.text.map(c => `- ${c.v} (${c.n})`), '', '## Colours (background, by area)', ...d.colors.background.map(c => `- ${c.v} (${c.n})`), '');
  if (d.colors.gradients.length) L.push('## Gradients', ...d.colors.gradients.map(c => `- ${c.v}`), '');
  L.push('## Fonts', ...d.fonts.families.map(c => `- ${c.v} (${c.n} chars)`), '', 'Loaded faces: ' + (d.fonts.loaded.join('; ') || 'none'), '');
  L.push('## Type scale (desktop)', '| size | weight | line-height | letter-spacing | family | tags | sample |', '|---|---|---|---|---|---|---|',
    ...d.typeScale.map(t => `| ${t.size} | ${t.weight} | ${t.lineHeight} | ${t.letterSpacing} | ${t.family} | ${t.tags} | ${t.sample.replace(/\|/g, '/')} |`), '');
  if (summary[1]) L.push('## Type scale (mobile, top 10)', ...summary[1].typeScale.slice(0, 10).map(t => `- ${t.size} / ${t.weight} / ${t.lineHeight}: ${t.sample}`), '');
  L.push('## Radii', d.radii.map(r => `${r.v} (${r.n})`).join(', '), '', '## Spacing values', d.spacing.map(r => `${r.v} (${r.n})`).join(', '), '');
  L.push('## Shadows', ...d.shadows.map(s => `- ${s.v}`), '', `## Container max-width: ${d.containerMaxWidths.join(', ') || 'not found'}`, '');
  L.push('## Buttons', ...d.buttons.slice(0, 10).map(b => `- "${b.text}": bg ${b.bg}, text ${b.color}, radius ${b.radius}, padding ${b.padding}, height ${b.h}px, ${b.font}`), '');
  L.push('## Sections (desktop, top to bottom)', ...d.sections.map(s => `${s.i + 1}. <${s.tag}${s.id ? '#' + s.id : ''}> y=${s.y} h=${s.h} bg=${s.bg}${s.layout ? ` layout=${s.layout.display}${s.layout.cols && s.layout.cols !== 'none' ? ' cols(' + s.layout.cols + ')' : ''}` : ''} | ${s.headings.join(' / ') || s.text.slice(0, 80)}`), '');
  const nv = Object.keys(d.cssVariables).length;
  L.push(`## CSS variables on :root: ${nv}`, ...Object.entries(d.cssVariables).slice(0, 40).map(([k, v]) => `- ${k}: ${v}`), '');
  L.push(`Every visible word with position: capture_${d.viewport.w}.json -> words (${d.words.length} items).`);
  fs.writeFileSync(path.join(out, 'SUMMARY.md'), L.join('\n'));
  console.log('wrote ' + path.join(out, 'SUMMARY.md'));
})().catch(e => { console.error(e); process.exit(1); });
