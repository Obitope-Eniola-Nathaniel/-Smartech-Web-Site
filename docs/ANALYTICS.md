# Analytics plan — for approval, nothing is active

## Recommendation
**Umami, self-hosted on OEN TECH infrastructure.** It works without cookies and records custom events, and visitor data stays with OEN TECH. It needs a server and database to look after.

| Alternative | Note |
|---|---|
| Vercel Web Analytics | Simple, but custom events need a paid plan ([docs](https://vercel.com/docs/analytics/custom-events)) |
| Cloudflare Web Analytics | Good for visits and speed; I found no custom event support, so it cannot count enquiry taps. This corrects the Phase 0 suggestion |

## Events
| Event | When | Detail recorded |
|---|---|---|
| `product_view` | A category or product page opens | category, product |
| `quote_request` | "Request a Quote" or item "Enquire" is chosen | source page, topic |
| `message_prepared` | Text or copy button in the quote panel | topic |
| `phone_click` | A call link is tapped | which number |
| `whatsapp_click` | A WhatsApp link is tapped | source page, topic |
| `service_enquiry` | Installation or logistics enquiry buttons | service |

Never record names, areas or message text. A tap shows intent, not that a message was sent or a call connected; compare with what the business actually receives.

## Before switching on
Approval; update the privacy policy; add the analytics address to the Content Security Policy in `next.config.ts`.

## Proposed infrastructure (not installed)
- Umami and PostgreSQL as two containers on OEN TECH, on a subdomain such as `stats.<domain>` behind Cloudflare with HTTPS.
- Dashboard login restricted (strong password, or Cloudflare Access); database not exposed to the internet.
- Automated daily database backup, monthly updates, a set retention period.

## Privacy considerations
- No cookies, but IP address and browser details are still processed to count visits; say so in the privacy policy.
- Collect only the events above; strip query strings other than `topic` and `item`.
- Decide who may see the figures and how long they are kept.
- Check Nigeria Data Protection Act duties before switching on.

## Conversion events
Primary: `phone_click`, `whatsapp_click`, `message_prepared`. Supporting: `quote_request`, `service_enquiry`, `product_view`.
