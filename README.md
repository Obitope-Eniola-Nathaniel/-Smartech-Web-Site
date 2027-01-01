# SMARTTECHLICS SERVICES website

```bash
npm install
npm run images        # rebuild web images from the supplied originals
npm run dev           # development server
npm run build && npm start   # production preview on http://localhost:3000
npm run typecheck && npm test
npx playwright install chromium   # once
npm run test:e2e      # needs a fresh build
npm run screenshots   # needs the site running
```

- Business facts: `content/business.ts`
- Text and categories: `content/home.ts`, `content/products.ts`
- Image sources and crops: `scripts/prepare-images.mjs`
- Settings: copy `.env.example` to `.env.local` (site address, WhatsApp number). Rebuild after changing them.
- Plans and status: `docs/`
