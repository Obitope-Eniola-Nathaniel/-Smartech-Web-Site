# Phase 1 Report — foundation and homepage

1 January 2027 · not deployed · local preview: http://localhost:3000

## Delivered
Project foundation, design tokens, Manrope and Inter, responsive header and mobile menu, complete homepage, footer, mobile call bar, basic SEO (title, description, canonical, Open Graph, LocalBusiness data, sitemap, robots), basic security headers.

## Screenshots
`screenshots/<width>-first-screen.png` and `screenshots/<width>-full.png` for 1440, 1024, 768, 390 and 360.

## Asset mapping

| Place | Source | Status |
|---|---|---|
| Logo | `image/Glossy Solar Home Energy Logo.png` | Prepared reconstruction, awaiting owner approval |
| Hero | `image/solarpanel2.jpg` (1000×667) | **Temporary**, soft on large screens, not residential, licence unconfirmed |
| Solar panels card | Crop of the AI technician image | Illustrative |
| Inverters, batteries cards | Crops from `image/smarttech image.jpeg` | Low resolution, likely supplier photos, confirm rights; not company installations |
| Solar generators card | Crop of the AI Aurora graphic | Illustrative; shows Aurora branding, confirm rights |
| Street lights card | `image/18.jpeg` | Confirm product is sold |
| Floodlights card | `image/6.jpeg` | Confirm product is sold |
| Electrical card | `image/8.jpeg` | Confirm product is sold |
| Installation section | `image/Solar Technician Installing Rooftop Panels.png` | AI, captioned "Illustrative image" |
| Business | `image/solarpanel.jpg` | Licence unconfirmed |
| Home | Text panel, no photograph | **Missing image** |

## Decisions and departures from the plan
- The new images described in the Phase 1 brief were not in the project folder at build time. The prepared logo arrived afterwards and is now in use.
- No WhatsApp number is set, so WhatsApp buttons are hidden. The enquiry panel offers a prefilled text message, copy, and calls. With a number set, it switches to WhatsApp (checked with a dummy number by inspecting the build output).
- The quote panel was brought forward from Phase 3 so the call-to-action buttons lead somewhere useful. It sends and stores nothing.
- Catalogue, estimator and other pages do not exist yet. Navigation scrolls to homepage sections.
- The full category list is on the homepage until the catalogue is built.
- TypeScript 6.0 (not 7), Next.js 16.5, React 19, Tailwind 4, Zod 4.
- Docker files, Content Security Policy, privacy and terms pages come in Phase 4.

## Results

| Check | Result |
|---|---|
| Production build, type check | Pass |
| Unit tests | 2 of 2 pass |
| Browser tests (Chromium) | 8 of 8 pass: five widths with no overflow, broken images, console errors or automated WCAG violations; in-page links; mobile menu; enquiry message |
| `npm audit` | 0 known vulnerabilities |

Lighthouse, local server, run before the last logo-only image change:

| | Performance | Accessibility | Best practices | SEO | LCP | CLS | Blocking time |
|---|---|---|---|---|---|---|---|
| Mobile (3 runs) | 79–81 | 100 | 100 | 69 | 1.5 s | 0 | 790–900 ms |
| Desktop (1 run) | 73 | 100 | 100 | 69 | 0.4 s | 0 | 800 ms |

- SEO is 69 because indexing is deliberately blocked until a site address is set.
- Blocking time varied a lot (an earlier desktop run scored 97 with 140 ms). The test machine benchmarked slow, which likely inflates it. Measure again on the real host in Phase 4.
- Not tested: real phones, Safari, Firefox, screen readers, sending a real text or WhatsApp message.

## Images still needed

| Subject and composition | Ratio and size | Placement |
|---|---|---|
| Nigerian house with rooftop solar, house to the right, calm sky or wall to the left | 16:9, ≥ 2400×1350 | Hero |
| Nigerian family together in a well-lit living room, evening | 3:2, ≥ 2000×1333 | "For your home" |
| Shop or office working with lights and equipment on | 3:2, ≥ 2000×1333 | "For your business" |
| Inverter, front view, plain light background, no text | 1:1, ≥ 1600 | Inverters card |
| Lithium battery, plain light background, no text | 1:1, ≥ 1600 | Batteries card |
| Single solar panel, plain light background | 1:1, ≥ 1600 | Solar panels card |

## Launch blockers
1. Owner approval of the prepared logo. Note that the flyer logo has an arrowhead on the green swoosh and the letterhead watermark does not.
2. Residential hero and the other images above; remove temporary ones.
3. Confirmed WhatsApp number.
4. Owner confirmation of "Quality Products", "Expert Installation", product range, logistics and installation coverage.
5. Rights to the Aurora graphic and the two `solarpanel` photographs.
6. Domain name.
7. Privacy policy and terms.
