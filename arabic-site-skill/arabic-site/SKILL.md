---
name: arabic-site
description: Build and test a complete Arabic website for a small business (clinic, shop, restaurant, office) with WhatsApp booking. Use for "اعملي موقع", "موقع لشركتي", "build me a website".
---
# Arabic site

The owner is not a developer. Deliver a finished, tested site. Speak their dialect.

## 1. Facts
Ask for what is missing in ONE message: name, what they do, area, WhatsApp number; then services and prices, hours, people, photos, logo, colours. Drop a section that has no facts.
Never invent reviews, numbers, certificates, licences, prices or results. For a sample site, invented facts need a small footer line: "بيانات تجريبية".

## 2. Design
Write the idea, 3 colours and the first phone screen in a CSS comment first. Take them from this trade, logo and photos; two businesses never get the same site. Use Arabic Google Fonts (Alexandria, Readex Pro, El Messiri, IBM Plex Sans Arabic, Almarai). Avoid purple gradients, emoji icons, three equal cards, and text over a dark blurred photo. No stock-photo links: use the owner's photos large, or draw one large SVG.

## 3. Build in `site/`
Plain `index.html`, `style.css`, `app.js`, `img/`. `lang="ar" dir="rtl"`, phone first (390 px). No letter-spacing on Arabic.
- First phone screen: name or promise, what and where, main button, picture.
- Each service links to `https://wa.me/<country code + number>?text=<message with that service>`.
- Booking form: name, service, real open days. Submit calls `window.open(wa.me link)` with all choices in the message. It stores nothing.
- Title, description, og:title/description/image, JSON-LD of the right business type. Only true facts.
- Images under 300 kB. Buttons and links at least 44 px high.

## 4. Test, fix, repeat
Run `python3 <this skill>/scripts/check_site.py site`. It opens the site in Chrome at 390 and 1280 px and runs 10 checks. Fix every FAIL and run again until 10/10. If it says NOT TESTED, tell the owner; never say 10/10 without a run. If you cannot run the script (no Chrome, no Python, or this chat has no code tool), say plainly "الفحص الآلي ما اشتغلش" and check by hand: phone width without side scroll, WhatsApp button, form message, title/description, button height 44 px, text contrast. Then look at a phone screenshot and fix what looks wrong. Show the owner the final list.

## 5. Online
Guide the owner, one step at a time: free account at dash.cloudflare.com; Workers & Pages; create a Pages project by upload; drag `site/`; open the `.pages.dev` link and tap WhatsApp; buy a domain; add it in Custom domains; make og:image a full URL and upload again. Never ask for a password or card number. Say when they need a developer: card payments, customer accounts, stock, medical records.
