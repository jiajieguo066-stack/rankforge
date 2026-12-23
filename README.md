# RankForge

Automated AI SEO & GEO blog engine. Rename the product in `src/config/brand.ts`.

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). One-click **Open demo workspace** or sign in with `demo@rankforge.app` / `demo`.

## Scripts

- `npm run dev` — local app
- `npm run build` — production build
- `npm start` — serve the production build
- `npm test` — automated tests
- `npm run lint` — ESLint

## Optional environment

Copy `.env.example`. Without `OPENAI_API_KEY` / `ANTHROPIC_API_KEY`, article generation uses the built-in deterministic writer. Without `STRIPE_SECRET_KEY`, checkout runs in Demo Upgrade mode.

SQLite lives at `data/rankforge.db` and is seeded on first boot.
