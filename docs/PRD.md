# Product Requirements — SMARTTECHLICS SERVICES website

Status: draft for approval · 1 January 2027

## 1. Goal

Turn visitors into qualified enquiries by WhatsApp, phone and quotation request, while establishing SMARTTECHLICS as a credible solar and electrical business in Ikorodu, Lagos.

## 2. Audience

- Homeowners and tenants who want reliable backup power and do not know solar terminology.
- Small businesses that need continuity (shops, offices, salons, clinics, schools).
- Buyers of single items: lights, sockets, switches, bulbs, solar generators.
- Estate and community buyers of street lights and floodlights.

Most are expected on mobile phones, often on slow connections.

## 3. Success measures

| Measure | How |
|---|---|
| WhatsApp, call and quote taps | Privacy-friendly event counting (Cloudflare Web Analytics for traffic; tap events decided in Phase 4) |
| Estimator completion | Step and completion events |
| Enquiry quality | Owner feedback: did the message contain enough to quote? |
| Search visibility | Google Search Console after launch |

No targets are set until there is baseline data.

## 4. Release 1 scope

| Page | URL | Notes |
|---|---|---|
| Home | `/` | Section order as approved in the brief |
| About | `/about` | Verified facts only |
| Products | `/products` | Categories, search, category filter |
| Category | `/products/[category]` | Useful even with few items |
| Product detail | `/products/[category]/[product]` | Only for verified products |
| Services | `/services` | Solutions, supply, installation, logistics |
| Solutions | `/solutions`, `/solutions/home`, `/solutions/business` | |
| Estimator | `/solar-estimator` | |
| FAQ | `/faq` | |
| Contact and quote | `/contact` | |
| Privacy, Terms | `/privacy`, `/terms` | Drafts for owner review |

**Left out until content exists:** Projects, testimonials, online prices, industrial solutions.

Navigation: Home · Products ▾ · Services · Solutions ▾ · About · Contact · **Request a Quote**.

## 5. Functional requirements

### Catalogue
- Browse categories, search by name and category, view detail, enquire about a specific item.
- Missing price shows "Request a Quote". Missing specification, warranty or availability fields are hidden, not filled in.
- Filters appear only when enough products share the attribute.

### Enquiries
- Call links: `+2347080758184`, `+2348101761130`.
- WhatsApp links use `wa.me/<confirmed number>` with a prefilled message naming the product, category or estimate. The customer sends it; nothing is sent automatically.
- Quote form in release 1: name, phone, location, interest, message. It validates the input and opens WhatsApp with the composed message. The button says **"Continue on WhatsApp"** so the customer knows they still need to press send. A copy option covers devices without WhatsApp.
- Server-side email delivery is added only when a business email exists, with validation, honeypot, rate limiting, and clear success and failure states.

### Solar needs estimator
Steps: property type → appliances, quantities, watts and daily hours → backup hours → optional budget and notes → results → send.

Inputs are prefilled with typical values the customer can change:

| Appliance | Watts | Duty factor | Surge × |
|---|---|---|---|
| LED bulb | 10 | 1.0 | 1 |
| Fan | 70 | 1.0 | 2 |
| Television | 100 | 1.0 | 1 |
| Laptop | 65 | 1.0 | 1 |
| Refrigerator | 150 | 0.4 | 3 |
| Freezer | 200 | 0.5 | 3 |
| Air conditioner 1.5 hp (inverter type) | 1200 | 0.6 | 1.5 |
| Water pump 1 hp | 750 | 1.0 | 3 |
| Washing machine | 500 | 0.6 | 2 |

Calculations:

- Connected load (W) = Σ quantity × watts
- Daily energy (Wh) = Σ quantity × watts × daily hours × duty factor
- Backup energy (Wh) = Σ quantity × watts × min(daily hours, backup hours) × duty factor
- Battery rating (Wh) = backup energy ÷ (0.80 usable depth × 0.90 efficiency), assuming lithium (LiFePO4)
- Inverter continuous (W) = connected load × 1.25
- Surge check (W) = connected load + largest single (surge × − 1) × watts; inverter must be able to supply it, assuming surge capacity of 2 × rating
- Inverter kVA = required watts ÷ 0.8 ÷ 1000, rounded up to a common size
- Solar array (Wp) = daily energy ÷ (4 peak sun hours × 0.70 system performance); panel count = array ÷ 580, rounded up

All of these are **planning assumptions to be reviewed by the company's installer before launch**. Results are shown as rounded ranges with the assumptions visible, labelled as preliminary and subject to site assessment. Above a set size, the tool asks for a site visit instead of suggesting equipment. Unit tests cover the formulas with hand-worked examples.

## 6. Non-functional requirements

- WCAG 2.2 AA; full keyboard use; reduced motion respected.
- Mobile targets (measured, not promised): LCP under 2.5 s on simulated slow 4G, CLS under 0.1, homepage under 600 KB before video.
- Tested at 360, 390, 768, 1024 and 1440 px.
- SEO: unique titles and descriptions, canonicals, Open Graph, sitemap, robots, `LocalBusiness` and `Product` structured data using verified fields only.
- Security: strict headers, input validation, no secrets in the client, dependency audit. No admin interface in release 1.
- Privacy: collect the minimum. The policy describes actual processing and refers to the Nigeria Data Protection Act 2023 without claiming compliance.

## 7. Out of scope

E-commerce, payments, accounts, inventory, CRM, reviews, blog, admin dashboard. See Phase 5 in the implementation plan.

## 8. Risks

| Risk | Mitigation |
|---|---|
| Missing photography weakens the premium look | Shot list in the image manifest; illustrative images kept clearly generic |
| Supplier claims prove wrong | Publish only after owner confirmation |
| Estimator read as a guarantee | Ranges, visible assumptions, installer review |
| Slow reply to enquiries loses leads | Agree who answers and how fast |
