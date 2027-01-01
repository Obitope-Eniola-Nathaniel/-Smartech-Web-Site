# SMARTTECHLICS SERVICES website

```bash
npm install
npm run images        # rebuild web images from the supplied originals
npm run dev           # development server
npm run build && npm start   # production preview on http://localhost:3210
npm run typecheck && npm test
npx playwright install chromium   # once
npm run test:e2e      # needs a fresh build
npm run screenshots   # needs: npx next start -p 3210
```

- Business facts: `content/business.ts`
- Categories and example items: `content/catalogue.ts`
- Individual products: `content/products.ts`
- Other text: `content/home.ts`, `content/solutions.ts`
- Image sources and crops: `scripts/prepare-images.mjs`
- Settings: copy `.env.example` to `.env.local` (site address, WhatsApp number). Rebuild after changing them.
- Plans and status: `docs/`
- Pictures: `content/assets.json` decides what is published (see `docs/ASSET_REGISTER.md`). Original sources in `image/` are not in Git; keep a backup.
