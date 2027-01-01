# Phase 4 closeout — technical readiness report

1 January 2027 · SMARTTECHLICS SERVICES website

## Verdict
**Technically ready for review deployment; not ready for official launch.** The corrections are complete and tested on this computer. **Nothing has been committed, pushed or deployed**, because the repository was still public when last checked.

## What changed
- Content Security Policy and HSTS, mobile call bar fix, desktop quotation guidance, page titles, social sharing image, error page.
- Unapproved pictures removed from the public build. Approved AI illustrations fill the gaps and are labelled; the design is otherwise unchanged. The product catalogue now shows no item photos until permission arrives.
- Draft privacy policy and terms: readable on review deployments, marked as drafts, excluded from search and the sitemap, and hidden once an official site address is set while unapproved.
- Client source files removed from Git tracking (still on disk). Docker files added.

## Verification (local)
| Check | Result |
|---|---|
| Type check | Pass |
| Unit tests | 6 of 6 |
| Production build | Pass |
| Browser tests, `next start` | 37 of 37 |
| Browser tests, standalone server laid out as the Docker image | 37 of 37 |
| Security headers, CSP violations | Present; none |
| Held-back images, source folder, documents, flyers, video, `.env` | All return 404 |
| Docker image build | **Not run**: Docker was not running |
| Real phones, Safari, Firefox, screen reader | Not tested |

Lighthouse figures in PRODUCTION_READINESS.md were measured before the picture changes and have not been re-run.

## Deployment verification (live preview)
https://smarttechlic.vercel.app still runs the Phase 2 build (`18a7d55`). Checked today:
- **Supplier and Aurora images are still publicly reachable there.**
- It has no Content Security Policy.
- The factory video returns 404. `/privacy` does not exist there yet.

Older Vercel deployment addresses keep their files after a new deployment. Deleting them, or turning on deployment protection, is done in the Vercel dashboard.

## Repository privacy and asset audit
- **Visibility: public** (GitHub answered an anonymous request on 1 January 2027).
- History (3 commits) contains the letterhead, both price flyers, all source photos, a WhatsApp screenshot, the factory video and the internal documents.
- No passwords, keys or tokens found by pattern search of the history; the only environment file committed is `.env.example` with blank values. **Nothing to rotate.**
- No logs, screenshots or temporary files were tracked.
- The next commit stops tracking `image/`, the letterhead and the flyers. **It does not remove them from history.** Making the repository private stops public access; copies already taken cannot be recalled. History rewriting was not done and would need your approval.
- `docs/` stays in the repository (private), is not served by the website, and is excluded from Vercel and Docker uploads.
- **Back up `image/`, the PDF and the flyers:** after that commit, Git no longer holds new copies, and pulling it into another clone deletes them there.

Public website assets are only what is in `public/` (excluding ignored `pending/` and `videos/`) and `src/app/icon.png`. See ASSET_REGISTER.md.

## Hosting
- **Vercel:** I cannot see the account plan from here. If it is Hobby, it is limited to non-commercial personal use ([terms](https://vercel.com/terms), [fair use](https://vercel.com/docs/limits/fair-use-guidelines)), and a business website preview is likely outside that. **Check Settings → Billing before the next deployment.**
- **Recommended temporary option:** the Docker image on OEN TECH infrastructure behind a Cloudflare Tunnel, with access restricted (Cloudflare Access) so only reviewers can open it. No new purchase if the server exists.
- **Alternatives:** Cloudflare or Netlify free tiers are reported to allow commercial use; read their current terms before relying on this.

### Production requirements
- Container host with Docker, or Node 20.9 or later. No database or storage.
- HTTPS through Cloudflare (Tunnel, or Full (strict) with an origin certificate).
- Restart policy, uptime check, log retention period, previous image kept for rollback.
- Build arguments `NEXT_PUBLIC_SITE_URL` (launch only) and `NEXT_PUBLIC_WHATSAPP_NUMBER`.

```bash
docker build -t smarttechlics:1 .
docker run -d --restart unless-stopped -p 127.0.0.1:3000:3000 smarttechlics:1
```

## Domain and official email
1. Owner chooses the domain; register it in the owner's name and email, auto-renewal on.
2. DNS in Cloudflare; redirect `www` or the bare domain to one form.
3. Choose a mail provider; add MX, SPF, DKIM and DMARC; create one enquiry address and name who reads it.
4. Add the address to the site and privacy policy only after it is tested.

## Outstanding owner approvals
- [ ] Logo
- [ ] Use of the AI illustrations
- [ ] Permission for supplier photos, or replacement photos
- [ ] Whether Aurora products are sold, with model details
- [ ] WhatsApp number and who replies
- [ ] "Quality Products", "Expert Installation", installation steps, logistics, every listed category (including whether SL-4 and FL-1 are solar)
- [ ] Factory video
- [ ] Privacy policy and terms

### Legal drafts: to confirm
1. Registered legal name and CAC number.
2. Contact email for privacy requests.
3. How long enquiries and customer records are kept.
4. Whether details are shared with installers, delivery firms or suppliers (the draft says only that they are not sold; confirm that is true).
5. Where records are held (phone, notebook, software) and who can see them.
6. Whether registration with the Nigeria Data Protection Commission applies (not assessed).
7. Warranty, deposit, cancellation, returns and delivery terms.
8. Final hosting provider, once moved (the draft names Vercel).
9. Governing-law wording; legal advice recommended.

## Launch blockers
1. Repository public.
2. Hosting arrangement unconfirmed for commercial use.
3. Unapproved images still on the live preview.
4. Legal pages unapproved.
5. No WhatsApp number, domain or official email.
6. Unconfirmed business claims.
7. No real-device, Safari, Firefox or screen-reader testing.

## Launch checklist
- [ ] Repository private; Vercel access confirmed
- [ ] Vercel plan checked or review hosting moved
- [ ] Commit, deploy, retest every route on the deployment
- [ ] Old deployments removed or protected
- [ ] Owner approvals above
- [ ] Docker image built and run on the production host
- [ ] Domain, HTTPS and email working
- [ ] Real-phone and browser checks
- [ ] Rollback tried once
- [ ] `NEXT_PUBLIC_SITE_URL` set (turns indexing on); `NEXT_PUBLIC_PREVIEW_UNAPPROVED` unset
- [ ] Search Console and Google Business Profile
- [ ] Owner's written go-ahead

Analytics is documented in ANALYTICS.md and not installed. The solar estimator was not implemented.
