# Production readiness audit — SMARTTECHLICS SERVICES

1 January 2027 · Phase 3 (solar estimator) on hold

> Current status is in [PHASE_4_CLOSEOUT.md](PHASE_4_CLOSEOUT.md). This audit records the position before the closeout: images are now gated (C1, M7 partly), hero replaced (H5), Docker files added (L6).

## Verdict
**Not ready for official launch.** The code is in good shape; what blocks launch is mainly rights, approvals, hosting terms and missing business information.

## Current Vercel preview
- https://smarttechlic.vercel.app runs commit `18a7d55` (Phase 2).
- The 31 browser tests all passed against it. Indexing is blocked. The video and draft products return "not found".
- The corrections marked **Fixed locally** below are **not yet deployed**.

## Issue register

### Critical — must be resolved before launch
| ID | Finding | Action | Who |
|---|---|---|---|
| C1 | No confirmed permission for supplier product photos, the Aurora graphic, `solarpanel.jpg` / `solarpanel2.jpg` (origin unknown) | Confirm rights or replace | Owner, OEN TECH |
| C2 | The GitHub repository is public. It holds the client's letterhead, price flyers, all photos, the factory video and internal notes | Make it private. If anything there is sensitive, treat it as already seen | OEN TECH |
| C3 | Vercel's Hobby plan is limited to non-commercial use ([terms](https://vercel.com/terms), [fair use](https://vercel.com/docs/limits/fair-use-guidelines)) | Check the project's plan; move to Pro or to own hosting | OEN TECH |
| C4 | Privacy policy and terms are drafts | Owner approval, ideally with legal advice; then set `legalApproved = true` | Owner |

### High
| ID | Finding | Action |
|---|---|---|
| H1 | No confirmed WhatsApp number, so the main enquiry channel is missing; text messaging is the stand-in | Confirm number, set `NEXT_PUBLIC_WHATSAPP_NUMBER`, test on a phone |
| H2 | Unconfirmed claims: "Quality Products", "Expert Installation", the four installation steps, logistics, and that every listed category is actually sold | Owner confirms or we remove |
| H3 | `SL-4` and `FL-1` sit under solar categories, but nothing shows they are solar-powered | Confirm, or remove them |
| H4 | Not tested on real phones, Safari, Firefox or a screen reader | Test before launch |
| H5 | Interim hero image; no family or real business photographs | Supply images |
| H6 | No official domain | See DEPLOYMENT.md |

### Medium
| ID | Finding | Status |
|---|---|---|
| M1 | No Content Security Policy; HSTS left to the host | **Fixed locally** |
| M2 | The mobile call bar could completely hide a keyboard-focused link (WCAG 2.2, 2.4.11) | **Fixed locally** |
| M3 | On a computer, "Send as Text Message" usually does nothing | **Fixed locally** (instruction shown) |
| M4 | Link previews used a WebP image that some apps do not show | **Fixed locally** (1200×630 JPEG) |
| M5 | Titles and descriptions implied Lagos-wide coverage; inverter and battery pages lacked supplier wording | **Fixed locally** |
| M6 | No friendly page for unexpected errors | **Fixed locally** |
| M7 | Preview is reachable by anyone with the link and shows photos awaiting approval | Decide: keep for owner review, or turn on Vercel deployment protection |
| M8 | No way to measure enquiries | Approve an option in ANALYTICS.md |
| M9 | Solar appliances, power banks and EV chargers pages have very little content | Supply details, or hide from search at launch |
| M10 | Pushing to `main` deploys immediately | Work on branches; see DEPLOYMENT.md |
| M11 | No business email for enquiries or privacy requests | Set up with the domain |
| M12 | Mobile lab performance depends heavily on the device profile | Re-measure on the real host and a mid-range Android phone |

### Low
| ID | Finding |
|---|---|
| L1 | The mobile menu needs JavaScript (footer links still work without it) |
| L2 | Illustrative images on homepage and catalogue cards have no visible caption (captioned on detail pages) |
| L3 | The technician illustration repeats across several pages |
| L4 | No opening hours or map coordinates in business structured data |
| L5 | No Apple touch icon |
| L6 | No Docker files yet; needed only if hosting moves to OEN TECH |

## Performance
Lighthouse. "Default" uses 4× CPU slowdown; "calibrated" uses 1.5×, suited to the test computer's speed. Results swung a lot with machine load.

| Measurement | Score | LCP | Blocking |
|---|---|---|---|
| Live home, default (2 runs) | 72–74 | 1.8–2.5 s | 760–1,060 ms |
| Live home, calibrated (2 runs) | 85–99 | 1.4–1.5 s | 100–410 ms |
| Live services, calibrated | 84 | 2.2 s | 570 ms |
| Local fixed build, home | 100 | 1.5 s | 60 ms |
| Local fixed build, products | 98 | 2.4 s | 0 ms |
| Local fixed build, services (4 runs) | 90–96 | 2.7–3.7 s | 0–30 ms |

Layout shift 0. First load of the live home page on a phone transfers about 220 KB, of which JavaScript is 134 KB, mostly the React and Next.js runtime. Hashed assets are cached for a year. Fonts are self-hosted. **No architectural change is recommended.** Check the deployed build with PageSpeed Insights.

## Security assessment
- Static pages; no server-side input, database, login or stored customer data, so there is no form endpoint to spam or rate-limit.
- Quote fields have length limits; link parameters are accepted only if they match known topics and item references.
- `npm audit`: 0 known vulnerabilities. A search of git history found no keys or passwords. The only settings are public values.
- Headers after the fix: CSP, HSTS, `nosniff`, frame blocking, referrer and permissions policies. The CSP allows inline scripts because static Next.js pages need them; tightening that would require server rendering.
- No cookies, browser storage or third-party requests were observed on the live site.
- External links: phone, SMS, Google Maps (and WhatsApp once enabled).
- Private files: the website serves only `public/`. The repository is the exposure (C2).

## Privacy
Drafts at `/privacy` and `/terms` describe current behaviour. They must change if analytics, a server form, email delivery or new hosting is added. Nigeria's [Data Protection Act 2023 and its 2025 implementation directive](https://ndpc.gov.ng/wp-content/uploads/2025/07/NDP-ACT-GAID-2025-MARCH-20TH.pdf) apply to personal data; whether the business must register with the NDPC has **not** been assessed. No compliance claim is made.

## SEO assessment
Ranking cannot be promised. Each target search now has a page that answers it.

| Search | Page |
|---|---|
| Solar energy solutions in Ikorodu | `/` |
| Solar installation in Lagos | `/services` (confirm Lagos coverage first) |
| Solar panels in Ikorodu | `/products/solar-panels` |
| Inverter and battery suppliers in Lagos | `/products/inverters`, `/products/batteries` |
| Solar for homes and businesses | `/solutions` and its two pages |

In place: unique titles and canonicals (tested), one H1 per page with no skipped heading levels, sitemap, robots, breadcrumbs, LocalBusiness and Service data, internal links, alternative text. Indexing stays off until `NEXT_PUBLIC_SITE_URL` is set.

After launch: verify the domain in Google Search Console and submit the sitemap; create a Google Business Profile with the same name, address and phone numbers; add real project photos and genuine customer reviews as they come. These matter more for local search than further code changes.

## Customer journey
Finding products (navigation, search, filters), services, calling and requesting a quote all work and are covered by tests. The weak point is the send step: without WhatsApp a customer must send a paid text, copy the message or call (H1). Agree who answers and how quickly.

## Needed from the business owner
1. WhatsApp number and who replies.
2. Permission for the pictures and video; real photos of products, shop, team and completed work.
3. Products and brands actually sold; specifications, warranty, any prices.
4. Are quotations and consultations free?
5. Installation and delivery areas; how installation really works; what logistics includes.
6. Opening hours, social accounts, preferred domain and email.
7. Approval of the logo, privacy policy and terms.

## Launch checklist
- [ ] C1–C4 closed
- [ ] H1–H6 closed
- [ ] Local corrections reviewed, deployed and retested
- [ ] Real-phone test: call, WhatsApp, text, copy, menu, search
- [ ] Safari, Firefox and screen-reader check
- [ ] Domain live with HTTPS; `www` and bare domain resolve to one address
- [ ] `NEXT_PUBLIC_SITE_URL` set, `NEXT_PUBLIC_PREVIEW_UNAPPROVED` unset, redeployed
- [ ] `robots.txt`, sitemap and canonicals show the official domain
- [ ] Search Console and Business Profile set up
- [ ] Rollback tried once
- [ ] Owner's written go-ahead
