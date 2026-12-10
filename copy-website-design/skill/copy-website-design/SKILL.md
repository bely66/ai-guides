---
name: copy-website-design
description: Copy any website's design from a link into a new Arabic RTL site with your own brand. Maps every section, colour and font, rebuilds it in code, and saves a reusable design preset.
---

# Copy website design (Arabic, RTL)

The user gives a link. You copy the DESIGN of that page, not the page. The result is a new site, right to left, in the user's brand and dialect, plus a design preset they can use again.

Do not make a lazy copy. A lazy copy is: one look at the page, then a generic layout with similar colours. This skill measures first, then rebuilds one section at a time, and checks each section against screenshots.

## 0. Ask once, then work alone

Ask for everything missing in ONE message, then do not stop to ask again:
1. The link (and scope: first screen only, or the full page; default: full page, max 12 sections).
2. Brand name, and what the brand does (one line).
3. Brand colours, or "keep the feel" (then derive new colours from the original palette, shifted to a new hue).
4. Dialect: Egyptian (default), Gulf, Levantine, Maghrebi, or MSA.
5. Facts for the copy: product, prices, offer. Never invent prices, numbers, reviews, customer logos or results. If a fact is missing, write neutral copy without numbers.
6. Logo and photos, if they have them.

If the user says "work alone", "overnight" or does not answer: use the defaults, write every assumption in `PROGRESS.md`, and continue.

## 1. Set up (one time per project)

Work in a project folder, e.g. `./<brand>-site/`. Scripts are in this skill's `scripts/` folder (`<skill>` below).

```bash
npm init -y >/dev/null 2>&1; npm i -D playwright && npx playwright install chromium
```

If Playwright cannot install, or the sandbox cannot open outside sites (common in the claude.ai app): say so plainly. Ask the user for (a) the saved page (browser menu: Save Page As, "Webpage, Complete") and (b) screenshots at desktop and phone width. A saved page works with the same script: `node <skill>/scripts/capture.cjs file:///full/path/page.html ref`. With screenshots only, say that colours and sizes are estimates.

## 2. Capture: measure the real page

```bash
node <skill>/scripts/capture.cjs <url> ref
```

It opens the page at 1440 px and 390 px and writes to `ref/`:
- `1440_first.png`, `1440_full.png`, `390_first.png`, `390_full.png`: screenshots.
- `capture_<w>.json`: computed colours (by area and by text), font families, type scale, spacing values, radii, shadows, gradients, CSS variables, buttons, the section map, and every visible text item with its position.
- `SUMMARY.md`: the same data, short.

Then LOOK at the four screenshots (open the PNG files). Read `SUMMARY.md`. Numbers come from the JSON, never from a guess.

If the page blocks bots (empty capture, captcha, "Access denied"): try once with `--widths 1280,390`; if it still fails, ask the user for screenshots and continue from those.

## 3. Map: write the preset

Create `presets/<preset-name>/` (preset-name = original site + style, e.g. `stripe-light-fintech`). Copy `<skill>/templates/DESIGN.md` into it and fill every part:
- Colour tokens with the real hex values from the capture.
- Type scale: each style with family, size, weight, line-height, at desktop and mobile. Pick the Arabic font (section 6).
- Spacing scale, container width, radii, shadows, borders.
- Components: header, buttons, cards, links, inputs.
- Section map: every section top to bottom, desktop and mobile layout, content slots.

Also write `presets/<preset-name>/tokens.css`: the tokens as CSS custom properties on `:root`. Copy `ref/*.png` into `presets/<preset-name>/ref/`.

Write `copy.md`: one row per text item of the original (from `words` in the capture), and next to it the new text in the user's brand and dialect. Same job, same length (Arabic may be 10-25% longer), new words. Never translate the original sentence word for word: write it as a local copywriter would.

## 4. Build: section by section, from scratch

Build in `site/`: `index.html`, `style.css` (imports `tokens.css`), `app.js` only if needed, `img/`. Plain HTML and CSS. No framework unless the user asks.

For each section in the section map, in order:
1. Crop: look at that section in `ref/1440_full.png` and `ref/390_full.png`.
2. Build it with the tokens. Mirror it for RTL (section 5).
3. Screenshot: `node <skill>/scripts/check.cjs site check --ref ref`
4. Compare `check/compare_1440_full.png` and `check/compare_390_full.png`. Fix spacing, size, colour and alignment until the section matches the original at a glance.
5. Mark it `done` in the DESIGN.md section map and in `PROGRESS.md`. Then the next section.

Images: use the user's photos, or make the art with CSS/SVG (gradients, shapes, mockups built in HTML). No original images, no hotlinks to the original site, no stock photos of unknown licence. A neutral placeholder block is fine when nothing else fits; say so in the report.

## 5. RTL rules (every section)

- `<html lang="ar" dir="rtl">`.
- Logical CSS only: `margin-inline-start`, `padding-inline-end`, `inset-inline-start`, `border-inline-start`, `text-align: start`. Never `margin-left`, `right: 0`, `text-align: left`. If a physical side is truly meant (e.g. a decorative shape), add the comment `/* rtl-ok */` on that line.
- Flex and grid follow `dir` by themselves. Do not add `row-reverse` to "fix" RTL.
- Mirror direction icons: arrows, chevrons, "next", progress bars, sliders. Use `transform: scaleX(-1)` under `[dir=rtl]`, or draw them pointing left. Do NOT mirror logos, play buttons, check marks, clocks, or media controls.
- Mirror the composition: the visual that sat on the right in the original sits on the left now.
- Letter-spacing 0 for all Arabic text. No `text-transform: uppercase` effects on Arabic (they do nothing; use weight or colour instead).
- No italic for Arabic. Use weight or colour for emphasis.
- Numbers: pick one style for the whole site, Western (0-9, default for tech and prices in Egypt) or Eastern Arabic (٠-٩). Put phone numbers, prices with Latin currency codes, emails and URLs in `<span dir="ltr">` or `<bdi>`.
- Mixed Latin words (product names, "API") stay Latin; wrap long Latin runs in `<bdi>`.
- Line-height bigger than the Latin original (body 1.6-1.8). Arabic diacritics and tall letters need room.
- Inputs: `dir="auto"` for free text; `dir="ltr"` for email and phone.

## 6. Arabic font choice

Load from Google Fonts with `display=swap`. Match the feel of the original Latin font:

| Original feel | Arabic font |
|---|---|
| Neutral grotesk (Inter, Söhne, SF, Helvetica) | IBM Plex Sans Arabic, Noto Sans Arabic, Rubik |
| Geometric (Circular, Poppins, Futura) | Alexandria, Readex Pro, Tajawal |
| Rounded, friendly | Baloo Bhaijaan 2, Almarai |
| Bold display, cinema, sport | Cairo (800-900), Lalezar (display only) |
| Elegant serif, editorial | Noto Naskh Arabic, Amiri, Reem Kufi (display) |

Never download or self-host the original site's font files: they are usually licensed to that company.

## 7. Check

```bash
node <skill>/scripts/check.cjs site check --ref ref --forbid "<OriginalBrand>,<original-domain.com>"
```

It writes `check/CHECK.txt`. It checks: lang and dir, side scroll at 1440 and 390, letter-spacing on Arabic, Arabic font loaded, share of Arabic text, digit style, the original brand name and domain nowhere in the page or code, broken images, alt text, tap targets, console errors, physical CSS properties.

Fix every FAIL. Look at each WARN and fix it or explain it. Run again until 0 FAIL. Then look at the compare images one last time with fresh eyes: does it feel like the original, and does it read naturally right to left?

## 8. Save and hand over

1. Update `presets/<preset-name>/DESIGN.md`: every section `done`, plus "Lessons" (what was hard to match).
2. Put a short `README.md` in `presets/<preset-name>/`: how to reuse it ("build a site for <brand> with preset <preset-name>": skip the capture, start at step 4 with these tokens and this section map).
3. Report to the user in their dialect: what was built, the path to `site/index.html`, the compare images, the check result (PASS/WARN/FAIL counts), what is a placeholder, and how to put the site online (any static host, e.g. Cloudflare Pages or Netlify: drag the `site` folder).

## 9. Long runs (overnight)

- Keep `PROGRESS.md` current after every section: done, next, assumptions, problems. After a restart, read it first and continue from the next `todo` section.
- Never wait for an answer in the middle. Decide, write the reason in `PROGRESS.md`, continue.
- Stop rule per section: at most 4 fix rounds. Then mark it `done (close)` with what still differs, and move on.

## Copyright and honesty

- Copy the design system (layout, spacing, type scale, colour logic). Never copy the logo, brand name, trademarks, images, illustrations, videos, icons that are brand assets, or the text.
- In the site footer write: "Design inspired by <original site>. Not affiliated." (Arabic: "التصميم مستوحى من <site>. مالناش علاقة بيهم."). Give that element the attribute `data-credit`: the check skips it. Nowhere else in `site/` (HTML, CSS comments, file names) may the original name or domain appear.
- Do not build a page that could pass as the original company (phishing risk): different name, different logo, different colours or a clearly different brand, and no login or payment form that imitates theirs.
- Never invent customers, reviews, numbers or awards for the user's brand.
