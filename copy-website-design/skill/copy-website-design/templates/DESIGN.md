# Preset: <preset-name>

Inspired by the design of <original site URL>, captured <YYYY-MM-DD>.
This preset holds layout and style only. It holds no logo, brand name, image or text of the original.

## 1. Feel (3 lines)
- Mood: <e.g. light, airy, premium fintech; big thin headlines; one loud gradient>
- What makes it recognisable: <the 2-3 signature moves, e.g. diagonal colour ribbon, 1px grid lines, purple pill buttons>
- RTL mirror: <what flips: ribbon moves to the left, arrows point left, nav starts on the right>

## 2. Colour tokens
| Token | Original value | Role | Our brand value |
|---|---|---|---|
| --c-bg | #ffffff | page background | |
| --c-surface | | cards, alt sections | |
| --c-text | | headings | |
| --c-text-2 | | body text | |
| --c-muted | | captions, notes | |
| --c-accent | | buttons, links | |
| --c-accent-2 | | gradient stops, highlights | |
| --c-line | | borders, dividers | |

## 3. Type
| Token | Original (family / size / weight / line-height) | Arabic (family / size / weight / line-height) |
|---|---|---|
| --t-display | | |
| --t-h2 | | |
| --t-h3 | | |
| --t-body-l | | |
| --t-body | | |
| --t-small | | |
| --t-button | | |

- Latin font of the original: <family>. Arabic match: <Google Font, e.g. IBM Plex Sans Arabic for a neutral grotesk>.
- Arabic sizes: same visual size or 5-10% larger. Line-height: 1.5-1.8 for body, 1.25-1.4 for display (Arabic needs more height than Latin).
- Letter-spacing: 0 for every Arabic style, even if the original uses negative tracking.
- Weight: Arabic fonts look heavier. Use one step lighter only if the original is very thin and the Arabic font has that weight.

## 4. Space, shape, depth
- Container: max-width <px>, side padding <desktop px> / <mobile px>
- Spacing scale: <e.g. 4, 8, 12, 16, 24, 32, 48, 64, 96, 128>
- Section padding (block): <desktop> / <mobile>
- Radii: <e.g. 4px buttons, 8px cards, 999px pills>
- Shadows: <values>
- Borders/lines: <values>
- Breakpoints seen: <e.g. 1440 desktop, 900 tablet, 390 phone>

## 5. Components
| Component | Spec (from computed styles) |
|---|---|
| Header | height, background, logo side, nav items, buttons |
| Primary button | bg, text colour, radius, padding, height, font |
| Secondary button | |
| Card | |
| Link / arrow link | arrow direction in RTL: points left (←) |
| Inputs | |

## 6. Section map (top to bottom)
| # | Section | Layout desktop | Layout mobile | Content slots | Status |
|---|---|---|---|---|---|
| 1 | Header | flex, logo + 5 links + 2 buttons | logo + menu button | logo, nav[5], cta[2] | todo |
| 2 | Hero | | | eyebrow, h1, sub, cta[2], art | todo |

Status values: todo, building, done (screenshot checked).

## 7. Motion (if any)
<hover states, scroll reveals, marquee speed, durations, easing>

## 8. Brand swap (filled per project, not part of the reusable preset)
- Brand name: <>
- Logo: <text logo in Arabic font / user file>
- Colours: <map to tokens above>
- Dialect: <Egyptian / Gulf / Levantine / MSA>
- Images: <user photos / generated / CSS art / placeholders>
