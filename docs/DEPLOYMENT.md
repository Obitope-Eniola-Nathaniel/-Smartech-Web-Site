# Deployment and maintenance

Nothing here has been purchased or migrated.

## Hosting (decide first)
| | Vercel Pro | OEN TECH: Docker behind Cloudflare |
|---|---|---|
| Effort | Lowest; current workflow continues | `Dockerfile` is in the repository; needs a server and monitoring |
| Cost | Monthly subscription | Existing infrastructure, plus upkeep |
| Rollback | Redeploy a previous build in the dashboard | Run the previous image tag |

The app builds with Next.js `standalone` output (Node 20.9 or later) and needs no database.

## Domain
Register in the **business owner's** name with their email, with auto-renewal on. `.com.ng` or `.com` are the usual choices. Pick one primary form (with or without `www`) and redirect the other.

## DNS and SSL
- **Vercel:** add the domain under Project → Settings → Domains and create exactly the records it shows. Certificates are issued automatically.
- **Own server:** point DNS through Cloudflare, use SSL mode *Full (strict)* with a valid origin certificate (or a Cloudflare Tunnel), and force HTTPS.

## Environment variables
All are public values built into the site, so **redeploy after changing any**.

| Variable | Value |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://<official domain>` at launch only; turns on indexing |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | e.g. `234…`, once confirmed |
| `NEXT_PUBLIC_PREVIEW_UNAPPROVED` | Never set on any public site |

## Workflow
1. Change on a branch; Vercel builds a preview.
2. Run `npm run typecheck`, `npm test`, `npm run build`, `npm run test:e2e`.
3. Review the preview, then merge to `main`.
4. Check the live site: `SITE=https://… npx playwright test` (Git Bash).

## Rollback
- Vercel: Deployments → pick the last good one → roll back or promote (how far back depends on the plan). Then `git revert` the bad commit so the next push does not restore it.
- Own server: restart the previous image tag, then `git revert`.

## Maintenance
- Monthly: `npm audit`, apply patch updates, retest.
- Quarterly: check prices, products, phone numbers, photos, legal pages; review Search Console.
- Yearly: renew the domain.
- Add a simple uptime check after launch.
- Keep at least two people with access to the domain, hosting and repository.

## Business email
1. Choose a provider (for example Zoho Mail or Google Workspace; Cloudflare Email Routing only forwards).
2. Add the provider's MX records, then SPF, DKIM and DMARC.
3. Create `info@` (or similar) and agree who reads it.
4. Add it to `content/business.ts`, the contact page and the privacy policy. It is not displayed until it exists and is tested.
