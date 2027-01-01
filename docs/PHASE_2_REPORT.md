# Phase 2 Report — business pages and product catalogue

1 January 2027 · local preview http://localhost:3210 · not yet committed or deployed

## Delivered
- Eight business routes, ten category pages and a product-page template.
- Catalogue with search, type filter, a kind filter for electrical items, 13 example photographs with reference codes, and item-specific enquiries.
- Homepage keeps its narrative; the product section now shows four main categories and leads into the catalogue. Buttons and navigation lead to real pages.
- Per-page titles, descriptions, canonicals, Open Graph, breadcrumbs and structured data (LocalBusiness, BreadcrumbList, Service; Product only for verified products).

## Routes
`/` · `/about` · `/products` · `/services` · `/solutions` · `/solutions/residential` · `/solutions/commercial` · `/contact`
`/products/` + `solar-panels`, `inverters`, `batteries`, `solar-generators`, `solar-appliances`, `street-lights`, `floodlights`, `power-banks`, `electrical`, `ev-chargers`
`/products/[category]/[product]` — **no public pages yet**, because no product is verified.

## Inventory

| Category | Picture | Example items |
|---|---|---|
| Solar panels, inverters, batteries | Illustrative (AI) | none |
| Solar generators | Illustrative (AI, Aurora branding) | none; 2 drafts |
| Street lights | Supplied photo | SL-1 to SL-4 |
| Floodlights | Supplied photo | FL-1, FL-2 |
| Electrical | Supplied photo | EL-1 to EL-7 |
| Solar appliances, power banks, EV chargers | none | none |

Drafts: Aurora Power Echo Series 1 kWh and 2 kWh, taken from supplier promotional material. No price or warranty is recorded.

## Publishing a verified product
In `content/products.ts` set `verified: true` after the owner confirms the product and every listed detail, or add a new entry. Commit and push.

## Publishing the factory video
It is held back twice: the page hides it and `public/videos/` is not in git. After written permission: remove that line from `.gitignore`, commit the two files, and change the condition in `src/app/products/[category]/page.tsx`.

## Local preview of unapproved material
Build with `NEXT_PUBLIC_PREVIEW_UNAPPROVED=1`. Never set it on Vercel.

## Tests
| Check | Result |
|---|---|
| Production build, type check | Pass |
| Unit tests | 6 of 6 |
| Browser tests (Chromium) | 31 of 31: 18 routes at 360 and 1440 px with automated WCAG checks and no console errors; no overflow at 390, 768, 1024; internal links and #targets; unique titles and canonicals; search and filters; enquiry journeys; drafts and video absent |
| `npm audit` | 0 known vulnerabilities |
| Draft product page and video (preview build) | Page renders, video plays only on request |

## Performance (Lighthouse, local server)

| Page | Mobile perf. / LCP / blocking | Desktop perf. / LCP / blocking |
|---|---|---|
| Home | 72 / 1.5 s / 1,810 ms | 72 / 0.4 s / 920 ms |
| Products | 69 / 2.6 s / 1,960 ms | 100 / 0.6 s / 10 ms |
| Electrical | 89 / 2.4 s / 390 ms | 100 / 0.3 s / 20 ms |
| Street lights | 74 / 2.6 s / 1,090 ms | 100 / 0.3 s / 0 ms |
| Services | 57 / 4.1 s / 3,950 ms | 87 / 0.6 s / 300 ms |
| Contact | 85 / 0.8 s / 590 ms | 100 / 0.3 s / 30 ms |

Accessibility and best practices scored 100 on all; layout shift 0; page weight 312–443 KB. SEO 69 is the deliberate indexing block.
Blocking time swings widely between runs and this computer benchmarks slow (424–739), so these figures are unreliable for scripting cost. **Measure the Vercel deployment with PageSpeed Insights.** Services mobile misses the 2.5 s LCP target in this run.

## Not tested
Real phones, Safari, Firefox, screen readers, sending a real message, the deployed Vercel build.

## Information still needed from the owner
WhatsApp number · free quotation and consultation · brands and models sold, with specifications, warranty and any prices · which pictured items are stocked and which lamps are solar · rights to pictures and video · coverage areas and what logistics includes · installation process (the four steps on `/services` are **draft wording to confirm**) · social accounts · completed-project photos.

## Launch blockers
1. Owner confirmation of the items above, including "Quality Products" and "Expert Installation".
2. Residential hero and family photograph; real product photographs.
3. Rights to the Aurora graphic, the two `solarpanel` photographs and the supplier product photos.
4. Logo approval.
5. Privacy policy and terms.
6. Domain, then set `NEXT_PUBLIC_SITE_URL` to allow indexing.

## Recommendations for Phase 3
1. Build the estimator at `/solar-estimator`, but have the company's installer review the appliance wattages and sizing assumptions in the PRD before it goes live.
2. Send estimates by WhatsApp; confirm the number first.
3. Add server-side email delivery only if the business has an address someone reads.
4. Agree who replies to enquiries and how quickly.
