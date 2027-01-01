# Implementation Plan

## Architecture

| Area | Choice | Reason / trade-off |
|---|---|---|
| Framework | Next.js 16 (App Router), React 19 | Static pages for speed and search; room for one API route later |
| Language | TypeScript | Use the newest version Next.js supports; 7.x compatibility to be checked at setup |
| Styling | Tailwind CSS 4 with CSS design tokens | Consistent tokens, small output |
| Content | Typed files in `content/`, validated with Zod | No database or CMS. Edits need a developer and a redeploy |
| Enquiries | `tel:` and `wa.me` links; composed form | No backend, nothing stored, nothing silently lost |
| Images | `next/image` with Sharp; AVIF and WebP | |
| Tests | Vitest (calculator, message builders), Playwright with axe (journeys, accessibility) | |
| Hosting | Next.js standalone build in Docker, behind Cloudflare | Fits OEN TECH infrastructure |

Client JavaScript is limited to the mobile menu, search, forms and estimator.

**CMS:** not in release 1. Add a lightweight Git-based or hosted CMS when the owner needs to change products or prices often. The content layer is kept separate so this does not require a rebuild.

```text
content/          business.ts, products/, services.ts, faqs.ts
src/app/          routes
src/components/   layout/, sections/, ui/
src/lib/          estimator/, whatsapp.ts, seo.ts
public/images/    brand/ hero/ categories/ products/ services/ lifestyle/
public/videos/
docs/
tests/
```

Phone numbers, address and names live only in `content/business.ts`.

## Phases

| Phase | Deliverables | Gate | Needs from owner |
|---|---|---|---|
| 0 Discovery | These six documents | **Your approval** | — |
| 1 Foundation and homepage | Project, tokens, header, footer, homepage, optimised images | **Visual approval** | Logo, hero decision, WhatsApp number |
| 2 Pages and catalogue | About, services, catalogue, solutions, contact, video | Content review | Product list, image and video rights |
| 3 Functionality | Estimator, product enquiries, quote form, email delivery if wanted | Installer reviews estimator | Confirmed assumptions, email |
| 4 Production | SEO, accessibility, performance, security headers, tests, Docker, handover notes | Launch checklist | Domain, legal text approval |
| 5 Growth (document only) | E-commerce, payments, inventory, CRM, reviews, articles, analytics | Separate approval | — |

Phase 1 can start with temporary assets (a logo crop and an interim hero), clearly listed as blockers to launch.

## Status

Phase 1 delivered and on the Vercel preview. Phase 2 delivered, awaiting review: see [PHASE_2_REPORT.md](PHASE_2_REPORT.md). **Phase 3 (estimator) is on hold.** Phase 4 audit delivered: see [PRODUCTION_READINESS.md](PRODUCTION_READINESS.md), [DEPLOYMENT.md](DEPLOYMENT.md) and [ANALYTICS.md](ANALYTICS.md).

Content now lives in `content/catalogue.ts`, `products.ts`, `solutions.ts`, `home.ts` and `business.ts`.

## Launch checklist

- Links, buttons and mobile menu checked.
- WhatsApp messages and call links tested on a real phone.
- Estimator checked against hand-worked examples.
- 360, 390, 768, 1024 and 1440 px.
- Automated and manual accessibility checks; no console errors; production build passes.
- Lighthouse results reported as measured.
- No **[confirm]** item or temporary asset remains on the published site.

## Decisions needed to approve Phase 0

1. Approve the architecture and page list.
2. Approve the accessibility changes to the palette (navy text on orange buttons).
3. Choose the hero approach (see the image manifest).
4. Approve leaving out Projects, prices and the homepage video for now.
5. Supply the WhatsApp number and logo original, or approve temporary ones.
