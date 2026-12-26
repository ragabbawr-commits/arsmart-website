# AR&SMART website — notes for whoever edits it next

Static site on GitHub Pages (branch `main`, domain in `CNAME`). No build server: you edit files, commit and push, and the site goes live a minute later.

## Where things live
- `index.html` — the whole store as one RTL hash-routed page: `#home`, `#c-<cat>`, `#b-<brand>`, `#p-<id>`, `#search`, `#works`, `#offers-all`…
  - Inline arrays in the `<script>`: `PRODUCTS` (cameras, recorders, intercom, network…), `CATS`, `BRANDS`, `OFFERS`, `WORKS` (portfolio), `WK` (portfolio filters).
- `catalog.js` — `window.TYPES` and `window.CATALOG` (locks, access control, smart home, sound, PBX). When you change it, bump `catalog.js?v=N` in `index.html`.
- Product fields: `id, img, imgs (gallery), cat, t (type), b (brand), n (Arabic name), m (model), c (supplier code), p (price EGP; 0 = out of stock), s (spec bullets), d, h`.
- Images:
  - Products: `img/p/<id>.jpg`, 600×600 on white. Gallery images are `img/p/<id>-1.jpg`…
  - Portfolio: `img/w/<name>.jpg` (about 1400 px), with a thumbnail of about 640 px in `img/w/t/`.
  - Offers: `img/off/`.
- Static SEO pages: `p/*.html`, `services/*.html`, `areas/*.html` and `sitemap.xml` are GENERATED. Rebuild them after any product change:
  ```
  npm i playwright   # once, anywhere on NODE_PATH (Chromium must be available)
  node _tools/export.js && python3 _tools/build_pages.py
  ```

## Checks before every push
- Load the page with Playwright at 390 px and 1280 px wide:
  - no `pageerror`
  - no broken images
  - `scrollWidth - innerWidth == 0` (no sideways scroll)
- Open the changed product: `index.html#p-<id>` and `p/<id>.html`.
- Before committing, run `git pull`. After pushing, check that `git ls-remote origin main` matches the commit you just made.

## Pricing conventions
- Prices the owner sends directly (screenshots, chat) are used exactly as given.
- Supplier-catalog prices got +15%, rounded up:
  - under 100 → to the nearest 1
  - under 1000 → to the nearest 5
  - under 10000 → to the nearest 10
  - else → to the nearest 50
- EXCEPTION (owner, 31-10-2026): SIB catalog items (ids `sib-*`, `sibl-*`, `zoom-*`) must be the catalog price exactly, no +15%. Applied 26-12-2026 to all zoom-* from ACCESS_CONTROL_2 (22-10-2026); zoom-2044 stays 800 (owner confirmed 18-12). sib-2449 NT04 fixed to 6531.
- Never show wholesale/cost prices on the site.
- Retail power items (categories `strips`, `chargers`, `powerbank`; cat values `strip`, `chg`, `pbank`): owner (31-10-2026) said to use the HIGHER of the Amazon.eg price and the shop sticker price. Warranty for these is 1 year (owner, 31-10-2026), not 24 months. These products have no install button or steps (`RETAIL()` in index.html, `RETAIL_CATS` in build_pages.py).

## Photos
Blur faces and car plates in portfolio photos, except the owner's own face.

## English / عربي (Dec 2026)
- The site shows Arabic or English based on the visitor's phone language (any non-Arabic phone gets English). The `EN / عربي` button in the header switches and remembers the choice. `?lang=en` or `?lang=ar` in the URL forces a language.
- How it works: pages are still written in Arabic. `i18n.js` (loaded first in `<head>`) switches `dir`/`lang` and, in English, translates every Arabic text node, `alt`/`aria-label`/`placeholder`/`title` and WhatsApp message text, using the dictionary in `i18n-en.js`.
- `i18n-en.js` is GENERATED. Edit `_tools/i18n/*.tsv` (one line per string: `Arabic<TAB>English`) and patterns in `_tools/i18n/patterns.js`, then run `python3 _tools/build_i18n.py`.
- Product names that start with a known name (e.g. name + model) are translated by prefix automatically.
- After adding ANY product, offer, work photo or text: run `node _tools/i18n_check.js /tmp/missing.json x --static`. It must print `missing 0`. Anything it lists needs a line in a `.tsv` file.
- In JS code, use `T(arabicText)` to translate a string you build yourself, and `L("عربي","English")` for inline UI text. Both return the Arabic unchanged on the Arabic site.
- RTL-only CSS (left/right) has English overrides under `html.en` in `index.html`.
- Offer banner IMAGES (img/off/) are still Arabic-only.

## Smart locks sold out at the supplier (price list 1-12-2026)
Set to `p:0` (hidden). When the owner says they're back: restore the price (catalog price +15%, rounded up to 50), then announce them. The R8 offer has `hide:1` in OFFERS; remove it when the R8 is back.

| id | old p | model |
|---|---|---|
| lezn-2378 | 20600 | R8 Face |
| lezn-1327 | 22100 | R8 Face |
| lezn-2661 | 15900 | K9 Cat eye |
| lezn-2745 | 17800 | i13 Cat eye |
| levana-2781 | 13550 | I15Ai |
| dnake-2964 | 7940 | A3-B (new list price 8,500) |
| bosch-2809 | 50450 | EL600VF |

## SIB price list 8-12-2026
- All sib-/sibl-/zoom- items matched by code are set to the SIB catalog price exactly (no +15%). Checkmark / OUT OF STOCK items are p:0.
- SIB items never get the 10% lock discount (DISC_ON excludes b==="SIB"), per Ragab 14-12-2026.
- New: sibl-3073 (L03A-A1, 3,000), sib-3059 (Wireless Button, 350), both `"new":1` (green «جديد» badge). sibl-2575 (L03B-B1) is back in stock at 3,000.
- UPS power supplies (431, 434=zoom-434, 3053, 3060-3072) added at catalog price, no discount (cat access). Prices of short codes (81, 57, 23, 12, 140, 886) and 1956, 1977, 2429 corrected from row-aligned extraction.

## Lock price lists 14/16-12-2026 (Levana 4, Bosch 4, Lezn 5, Dnake 2)
- Existing prices already matched (catalog x1.15 rounded). Still sold out (p:0): levana-2781/2784/2785, bosch-2809, lezn-2396/2679/2516/2514/1327, dnake-2964.
- levana-2776 (R03 Ai) back in stock, marked "new":1.
- Added 23 Levana items with "new":1: cat-eye 2818 2780 2823 3077 3075 2824 2774 2777 2821 3076 3074; face 3080 2822 2820; glass 3099 3096 3100 3106 3097; hotel B-RF 3047-3050.
- Owner (16-12): all smart locks keep the 10% discount (SIB stays excluded, per 14-12).

## EZVIZ smart locks 22-12-2026
- Added ezviz-3081 DL03, ezviz-3084 DL05, ezviz-3082 DL06, ezviz-3083 DL50FVS: catalog price EXACTLY (like SIB, owner 26-12), "new":1. Owner (26-12): NO discount on EZVIZ (DISC_ON excludes b==="EZVIZ").

## Policies (26-12-2026)
- Policies: text lives in POL in index.html (SPA routes #warranty #returns #privacy); build_pages.py also writes static policies/*.html from it (footer links point there, in sitemap). Footer links in index.html and static pages. Owner-approved 26-12: 24 months; misuse, breakage, water, electrical faults, other technicians void it; batteries no warranty; returns only within 14 days and only sealed/unopened/not installed. Prices exclude tax (shown on product page, cart, WhatsApp, footer).
- i18n.js/i18n-en.js now ?v=3 (bump when the dictionary changes).
