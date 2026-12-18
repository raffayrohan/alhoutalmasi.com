# Al Hout Almasi — alhoutalmasi.com (v3)

Luxury bilingual static site (GitHub Pages), English by default. **NO photos in v3** — the
design is pure CSS art (navy/gold/aqua gradients, animated waves, gold particles,
diamond motifs) with clearly labelled photo slots. Rohan supplies real client
photos later; see "Adding client photos" below.

## Structure
- English (default, LTR): 20 pages at root — home, services, projects, blog,
  area pages, about, contact, privacy, story (v8.28 swap, 2026-12-18).
- Arabic (RTL): same 20 pages under `ar/` — language switcher (العربية | English)
  on every page links to the matching page in the other language.
- Old `/en/...` URLs are redirect stubs to the root English pages.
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
+966 54 656 5214, Instagram whale_pools_2021,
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
  (`contact/?service=pools` etc.). The NAP business info stays as a separate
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

## v4.1 (2026-12-11) — performance fix + Maps + reviews marquee
- Lag fix: cursor glow, 3D tilt, magnetic buttons and all per-mousemove JS removed; only transform/opacity
  animations remain (one 22s hero wave, one 3s opacity-only WhatsApp pulse); backdrop-filter removed;
  scroll handler rAF-throttled; reveal is opacity + 12px once.
- Fixed: language switcher no longer clipped (flex-shrink:0, current language is a span, not a dead "#"
  link); ALL en/ links now stay inside /en/ (240 links fixed); form step change scrolls the form into
  view instead of jumping to the footer; header is one line at desktop (shorter nav labels, 1440px bar,
  hamburger below 1100px); floating buttons fade out near the footer; scroll-margin-top: 88px on
  sections/headings so anchors never hide under the sticky header.
- Maps: Google Maps embed (cid 9659382004565307437, lazy, HTTPS) on contact (already), homepage visit
  section and About page, each with a text-link fallback.
- Reviews marquee (homepage + About, AR + EN): CSS transform-only scroll, pauses on hover and on
  click (toggle button + click on track; review links still navigate). Content is ONLY the verified
  Google rating breakdown (4.8 stars, 49 reviews: 45x 5-star, 2x 4-star, 1x 2-star, 1x 1-star,
  verified live from GBP 2026-12-11). NO individual reviewer names/comments were verifiable live
  (Maps page returns no extractable text; web search returns no review text), so none are shown —
  the marquee links out to read all 49 reviews on Google Maps. Do not add reviewer quotes without
  verifying them against GBP first.
- Security: no http:// resources (only SVG/sitemap xmlns strings, not fetches), no secrets/keys,
  no innerHTML/eval/fetch/storage; form data goes only via wa.me link; all target=_blank links
  carry rel="noopener"; Fonts + Maps are HTTPS.

## v4.2 (2026-12-11) — estimator, area pages, Instagram, lightbox, GSC, review schema
- **Pool cost estimator** (homepage + pools, AR + EN, `#estimator`): pool type (overflow/infinity/
  skimmer) + NEW shape selector (rectangle/freeform/plunge) + length x width (m) + extras (fountain,
  sauna, landscaping). Shows NO price anywhere — only a summary ("Your Estimate Request" /
  "طلب التقدير الخاص بك") with type, shape, size, area in m² and extras. The send button prefills
  the multi-step quote form on the same page (resets it, selects the matching services, puts the
  summary in the notes field, scrolls the form into view) or, on the pools page (no form there),
  navigates to `contact/?services=pools,...&est=<summary>` and the form reads `services` +
  `est` from the URL on load. The summary text (incl. shape) flows into the WhatsApp message as
  the Notes line. Area is computed live from the user's own length x width.
- **Madinah area pages** (AR + EN, in sitemap + footer "Areas We Serve" column on every page +
  pools related links): `qurban/`, `al-awali/`, `al-aziziyah/`, `quba/` (+ `en/`
  versions). Real Madinah district names only; unique copy per area, no invented addresses,
  projects or stats. Each page: hero, intro, 6 services, why-us, FAQ, related areas, CTA.
  JSON-LD on every page now carries `"areaServed"` (Qurban, Al-Awali, Al-Aziziyah, Quba, Madinah).
- **Instagram section** (homepage + About, AR + EN): follow button + link to
  https://www.instagram.com/whale_pools_2021 and 6 square placeholder slots (800x800,
  `instagram-1.jpg` ... `instagram-6.jpg`) for real account posts when they arrive. NO fake posts,
  no scraping, no embedded feed.
- **Gallery lightbox** (homepage gallery + projects page, AR + EN): click any gallery photo slot
  (or Enter/Space when focused) to open a large view; prev/next buttons, Esc to close, arrow keys,
  swipe on touch, click backdrop to close, focus returns to the slot. Works with placeholder slots
  now (shows the slot label + "client photo will be added here") and real photos later (shows the
  actual image when a slot's `src` is a real file). Vanilla JS only, transform/opacity only.
- **Sitemap / robots / GSC:** `sitemap.xml` regenerated — all 28 pages (20 + 8 area pages),
  `lastmod 2026-12-11`. `robots.txt` unchanged and correct (`Allow: /` + sitemap URL).
  Google Search Console submission checklist (needs Rohan's Google account — do NOT submit
  from here): 1) sign in to search.google.com/search-console with the account that owns the
  site; 2) Add property -> URL prefix `https://alhoutalmasi.com/`; 3) verify ownership via the
  HTML file method (download the verification file, add it to the repo root, push, click Verify)
  or the DNS TXT method in Porkbun; 4) Sitemaps -> submit `https://alhoutalmasi.com/sitemap.xml`;
  5) check Coverage after 1-2 days and request indexing for the homepage + area pages if needed.
- **Review schema:** `AggregateRating` (ratingValue 4.8, reviewCount 49) already present in the
  LocalBusiness JSON-LD on every page — verified, kept, no change. NO individual `Review` objects
  in schema: zero individual reviews were verifiable live with exact name/comment (see v4.1 note),
  so none were added. Add a `Review` object only after verifying a real reviewer's exact
  name + comment + stars against GBP.

## v4.3 (2026-12-11) — comparison table, before/after slider, video hero, quote bar, timeline, trust wall
- **Pool type comparison table** (pools page + homepage, AR + EN): Overflow vs Infinity vs
  Skimmer, rows: Look, Best for, Maintenance, Water flow. General known differences only —
  no prices, no invented specs. CTA to the quote form under the table. Horizontally scrollable
  on small screens.
- **Before/after slider** (homepage + projects, AR + EN): drag handle (pointer events), buttons
  (More Before / Middle / More After), keyboard (arrows/Home/End, role="slider"), touch swipe.
  Uses a CSS `--ba-x` variable + clip-path (transform/opacity only, no per-frame JS). Slots only
  until Drive pics arrive: `before-pool.jpg` / `after-pool.jpg` (1600x1000), clearly labelled.
- **Video hero slot** (homepage, AR + EN): `<video class="hero-video" hidden muted loop
  playsinline preload="none" data-video="images/hero-video.mp4">` placed over the hero photo
  slot (absolute, same frame). Until a video arrives the hero is unchanged. To activate: save the
  video as `images/hero-video.mp4`, set `src="images/hero-video.mp4"` on the video tag (on the
  English homepage use `src="../images/hero-video.mp4"`), remove
  the `hidden` attribute. JS auto-pauses the video when it scrolls off-screen or the tab is
  hidden (no-op until a src exists). VIDEO SPEC: MP4 (H.264), 1920x1080 recommended, under 5 MB,
  under 30 seconds, muted by design (autoplay-friendly), no audio track needed; the hero photo
  slot image stays as the visual fallback/poster.
- **Sticky mobile quote bar** (all pages, mobile only, max-width 860px): fixed bottom bar with
  "Get a Quote / اطلب عرض سعر" (links to contact) + WhatsApp button. On mobile the floating
  WhatsApp/call buttons and the back-to-top button move up (bottom 78px) and the body gets
  64px bottom padding, so the bar never covers footer content or the floating buttons.
- **Process timeline with photo slots** (homepage + About, AR + EN): the Design -> Build ->
  Handover process now has a photo slot per step (survey/design/build/handover, 800x500,
  `step-survey.jpg` ... `step-handover.jpg`) — slots only until pics arrive. About page got the
  full 4-step timeline section; homepage steps were extended in place.
- **Trust wall** (every page, right under the header): one slim strip — 4.8 stars / 49 Google
  reviews, 10-year warranty, Madinah, free survey. Verified claims only, no invented numbers.

## Animation set (final, v4.1-v4.3 — transform/opacity only)
- Hero entrance: opacity + translateY(12px), 0.6s ease-out, once.
- Scroll reveal: opacity + translateY(12px), 0.6s ease-out, once, unobserved after.
- Hover: translateY(-4px) + border-color, 0.25s ease-out (cards, buttons, chips, type cards).
- Counters: rAF, once, 900ms.
- Hero wave: translateX only, 22s, infinite (one layer).
- WhatsApp pulse: opacity only, 3s, infinite (one ring).
- Reviews marquee: translateX only, 38s, infinite; pauses on hover and click.
- Before/after handle: clip-path via CSS variable (no animation loop).
- Lightbox: opacity only, 0.3s ease-out.
- No backdrop-filter, no blur, no box-shadow animation, no background-position animation,
  no per-mousemove JS, no will-change left in code. `prefers-reduced-motion` disables all
  animations.

## v5 — real client photos + videos (2026-12-11, Drive "KSA Web Data")

- Source: Google Drive folder "KSA Web Data" — 197 files: 189 JPEG + 8 MP4, all downloaded to `~/workspace/alhoutalmasi-media/` (originals NOT renamed in Drive). Full mapping: `~/workspace/alhoutalmasi-media/mapping.csv`.
- Photos used: 42 webp files (40 full ≤1600px + 42 `-sm` 800px variants + 6 square IG crops) in `images/`. All 158 photo slots across 28 pages now show real client photos; no placeholder labels remain. Slot rule: 1600px slots use full `.webp`, smaller slots use `-sm.webp`.
- Hero video: `images/hero-video.mp4` — VID-20261210-WA0258.mp4 (6.5s dancing fountain, 848x480, H.264, 621 KB, crf 26). Wired on index AR+EN with poster `hero-pool-dusk.webp`.
- Extra videos on projects page: `video-fountain-01.mp4` (WA0340, 23s) + `video-fountain-02.mp4` (WA0341, 25s), controls + preload=metadata.
- LOGO NOT FOUND: no logo file exists in the Drive folder (only a small logo printed on worker vests in some photos — not usable). Header keeps the text brand + ◆; `images/logo.png` slot still empty. Ask the client for the logo file.
- Reviews: marquee now shows ONLY the 15 verified 5-star Google reviews (exact names/comments, Arabic kept as-is on both languages) + Review schema for those 15. 1-star/2-star cards removed. "See all reviews" link -> Google Maps cid 9659382004565307437. Spares (verified, not in marquee): محمد عويرة, Black man X I الرجل الأسود X.
- New pages: `story.html` + `en/story.html` (project story, stages + verified review quote), `before-after.html` + `en/before-after.html` (3 BA sliders, honestly captioned as different project stages, not the same pool). Both in sitemap (32 URLs).
- New features: pool visualizer (pools page, size input -> SVG sketch + WhatsApp), per-service WhatsApp greetings, seasonal free-survey banner (all pages), maintenance reminder signup (maintenance page, WhatsApp only, no storage), pool safety tips (pools page), gallery videos (projects page).
- NOT built: equipment brands slider — only ONE brand verifiable from Drive photos (Emaux, on pump filters in WA0368/WA0380/WA0384/WA0400). A one-brand slider is pointless; left out pending more brand info from the client.
- Videos NOT used: WA0272 (6 min walkthrough ending in a parking garage), WA0333 (9s vertical pool — small 368px, kept as spare), WA0342 (35s public plaza fountain in front of a restaurant — not clearly client work), WA0344 (33s screen recording of Google Maps — unusable).
- Unusable photos (not used): palm-trunk closeups (WA0240/WA0269/WA0289), concrete defect/leak shots (WA0324/WA0328), watermarked sports pool (WA0381), scaffolding/worker closeups (WA0283/WA0287/WA0304/WA0309), slide under construction (WA0267). Near-duplicates noted: WA0315/WA0318 (same jacuzzi, 2 angles), WA0359/WA0362 (rooftop pool), WA0360/WA0361 (sauna purple LED), WA0248/WA0254/WA0259 (reflecting pool, dusk). No exact (md5) duplicates.
- Performance: homepage first-viewport ≈ 1.2 MB (hero 171 KB + service cards ~360 KB + hero video 621 KB + CSS/JS 69 KB); all images lazy except hero; WebP full images mostly <200 KB (a few detailed 1600px files 230–290 KB at q56, only loaded on 1600px slots).
- 10-year warranty wording still unverified with the client — keep the "confirm at contract" note.

## v6 — all 189 Drive photos used (2026-12-11)
- Gallery (projects AR+EN) now holds **177 distinct real photos**: pools 46, construction 78, sauna & steam 18, fountains & waterfalls 11, equipment 11, jacuzzi 8, landscaping 5. Filter chips for all 7 categories + "Load more" pagination (24 per page, count line) so no page loads all 177 at once; lightbox opens the full-size image (data-full) and skips filtered/paginated-hidden items.
- 130 new photos converted (full ≤1600px + 800px -sm WebP); mapping extended in ~/workspace/alhoutalmasi-media/mapping.csv.
- 14 photos NOT used — see ~/workspace/alhoutalmasi-media/unused.csv (palm-trunk close-ups, concrete defect/leak shots, watermarked sports pool, worker close-ups with no pool context, blurry tiling, generic building scaffolding, slide under construction).
- 2 new videos on projects page: video-construction-01.mp4 (pool shell, 13s) and video-pool-01.mp4 (pool with waterfall wall, 9s).
- Before/After page now has 5 slider pairs (was 3).
- Repeated photos de-duplicated: why-us split, story step 3, projects hero and BA "after" images now use distinct new photos.
- Logo: real client logo received — images/logo.png (gold full logo, header), logo-mark.png (gold whale mark), logo-white.png, favicon.png (navy square + gold mark, used as site favicon on all 32 pages). Do NOT overwrite these.
- Homepage first viewport unchanged (~1.2MB). Total site ~47MB (mostly gallery images, lazy-loaded).
