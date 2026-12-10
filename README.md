# Al Hout Almasi — alhoutalmasi.com (v3)

Luxury Arabic-first bilingual static site (GitHub Pages). **NO photos in v3** — the
design is pure CSS art (navy/gold/aqua gradients, animated waves, gold particles,
diamond motifs) with clearly labelled photo slots. Rohan supplies real client
photos later; see "Adding client photos" below.

## Structure
- Arabic (default, RTL): 10 pages at root — `index, pools, equipment, fountains,
  sauna-steam, maintenance, landscape-mist, projects, about, contact.html`
- English (LTR): same 10 pages under `en/` — language switcher (العربية | English)
  on every page links to the matching page in the other language.
- Shared: `style.css` (v3, ~27 KB), `main.js` (v3, ~5.2 KB vanilla, no libraries),
  `CNAME`, `sitemap.xml` (20 URLs), `robots.txt`.

## Design concept (v3)
"Water, drawn in light" — no photo needed to look expensive: layered navy gradients,
drifting gold/aqua particles rising like bubbles, rotating gold diamond rings,
three animated wave layers, glass trust chips, gold hairline section numbers
(01, 02…), editorial Cairo/Tajawal typography, and a gold scroll-progress bar.
Every hover is premium: card tilt + gold top-sweep, button shine sweep, nav gold
underline sweep, magnetic gold buttons, cursor glow (desktop only), pulsing
WhatsApp float. All motion respects `prefers-reduced-motion`.

## Photo slots — how to add client photos (one swap each)
Every slot is a `.photo-slot` div with a wired `<img class="slot-img">` (transparent
placeholder src, correct `alt`, `loading="lazy"`, exact `width`/`height`, and
`data-photo="<slug>.jpg"` naming the file to use). To fill a slot:
1. Save the client photo as `images/<slug>.jpg` at the size in the slot badge.
2. In the page, find `data-slot="<slug>"`, set the `<img>` `src` to
   `images/<slug>.jpg` (from `en/` pages: `../images/<slug>.jpg`), and delete the
   `.slot-art` and `.slot-label` divs inside that slot. The frame, aspect ratio
   and hover effects stay as they are.

### Slot list (per language; same slots in AR + EN)
| Page | Slots |
|---|---|
| index | hero 1600×1000; 6 service cards 800×500; why-us split 1200×800; 6 gallery preview 800×533 |
| pools / fountains / sauna-steam / maintenance / landscape-mist | wide hero 1600×900; 3 type cards 1200×800 each |
| equipment | wide hero 1600×900 (shop cards are icon-based, no photo) |
| projects | wide hero 1600×900; 12 gallery slots 800×533 (pool ×5, fountain ×2, sauna ×2, landscape ×3) |
| about | wide hero 1600×900; split 1200×800 |
| contact | wide hero 1600×900 |

## Verified facts only (do not invent more)
4.8 stars / 49 Google reviews (verified from Maps listing), Madinah Qurban 42316,
+966 54 656 5214, management +966 54 724 7472, Instagram whale_pools_2021,
10-year warranty on finishes/leakage (blueprint claim, not independently verified).
No prices, brands, projects, or review quotes are claimed anywhere.

## Deploy
Push these files to `raffayrohan/alhoutalmasi.com` (main branch); Pages + custom
domain + Enforce HTTPS already live. Verify after deploy: all 20 pages 200,
language switcher, mobile menu, and Rohan checks the design on a real phone.


## v4 (2026-12-11) — multi-step quote form, warranty SEO, logo slot, design combo
- **Multi-step quote form** (homepage + contact, AR + EN): Step 1 pick 1+ services as
  cards, Step 2 WhatsApp phone (Saudi 05xxxxxxxx validated), Step 3 name + city/district
  (+ optional address/notes). Submit builds a WhatsApp message and opens
  wa.me/966546565214. No backend, no email, no prices anywhere — every price mention is
  "اطلب عرض سعر / Get a Quote". Service-page CTAs preselect the service
  (`contact.html?service=pools` etc.). The NAP business info stays as a separate
  contact-info panel on the contact page — it is NOT the form.
- **Warranty SEO section** (homepage + pools, AR + EN): 10-year warranty on finishes and
  leakage, Madinah pool keywords, checklist + "terms agreed in writing" note.
  ⚠️ EXACT WARRANTY WORDING STILL NEEDS CLIENT CONFIRMATION — the text is SEO-suitable
  draft wording based on the blueprint claim only; confirm scope with the client later.
- **Logo slot:** header brand has `<img class="brand-logo" src="data:…placeholder" data-logo="images/logo.png">`
  (hidden until a real src is set). To add the logo when it arrives from Drive: save it as
  `images/logo.png` (square, 512×512 recommended, displayed at 48×48) and set the img `src`
  to `images/logo.png` (from `en/` pages: `../images/logo.png`). The text brand stays as fallback.
- **Design combo — what was taken from each reference (ideas only, no copied text/photos/branding):**
  - safwaa.com — Arabic services-grid flow + project gallery caption pairs (type + detail line).
  - waves-pool.com — 4-badge trust strip under the hero (warranty / rating / free survey / engineering team).
  - alnaseebpools.com — pool types showcased separately with a warranty badge on each type card.
  - aamal.com.sa — catalogue-style product/accessory grid thinking for the equipment shop cards.
  - lushlypools.com — full-bleed integrated outdoors band: pool + landscaping + pergola + smart lighting.
  - skylarkpools.ae — clean visual type cards + stages-of-project % markers on the process steps + selection-based instant quote (the multi-step form).
  - diamondwhale.higgsfield.app (client sample) — "Design, Build, Care" studio triptych, reworded in our own Arabic/English.
- **Photo slots:** unchanged v3 system — no stock photos anywhere; Rohan's Drive photos drop
  into the labelled slots (hero 1600×1000, service cards 800×500, studio 1200×800, band 1600×900).
