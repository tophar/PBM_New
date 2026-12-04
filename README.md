# Personal Build Manager (`PBM_New`)

Marketing website and interactive product showcase for **Personal Build Manager (PBM)** — construction project management and business intelligence from **DPAnalytics Solutions LLC**.

Built with React 19, Vite 8, TypeScript, Tailwind CSS v4, Motion (`motion/react`), and Anime.js.

## Local Development

**Prerequisites:** Node.js 20+ and npm.

```bash
# 1. Install dependencies
npm install --legacy-peer-deps

# 2. Start local dev server at http://localhost:3000
npm run dev
```

### Scripts

- `npm run dev` — Start Vite development server on port `3000`
- `npm run lint` — Typecheck the full project (`tsc --noEmit`)
- `npm test` — Run unit tests (`portfolioMath`, `router`, `validation`)
- `npm run build` — Build production bundle into `dist/`
- `npm run preview` — Preview the production build locally

## Deploying to Vercel

This repository is preconfigured for zero-config Vercel deployment:

1. Import the `PBM_New` GitHub repository in the [Vercel Dashboard](https://vercel.com/new).
2. Vercel automatically detects **Vite** via `vercel.json`:
   - **Install Command:** `npm install --legacy-peer-deps`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **SPA Routing:** All client-side routes (e.g. `/platform/tour`, `/projects/atlantis-tower`, `/implementation`) rewrite cleanly to `/index.html`.
3. Click **Deploy** — no extra environment variables are required for the marketing site.
