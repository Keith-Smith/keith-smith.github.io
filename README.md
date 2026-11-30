# keith-smith.github.io

Personal portfolio, MDX blog, and cloud architecture hub built with **Next.js 16**, **React 19**, **Tailwind CSS v4**, and **Vitest**, exported statically for 24/7 hosting on **Cloudflare Pages** or **GitHub Pages**.

## Architecture Overview

This repository is **Tier 1** of a three-tier free-tier hosting architecture (see [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) for full details and GCP/`gcloud` setup):

1. **Tier 1 — Static Core (`keith-smith.github.io`):** Always-on static Next.js export (`out/`) hosted on Cloudflare Pages / GitHub Pages.
2. **Tier 2 — Stateless APIs (`pss-demo`):** Containerized FastAPI microservices deployed to **Google Cloud Run** (Always Free tier) via GitHub Actions + Workload Identity Federation.
3. **Tier 3 — Stateful & Local GPU Demos (`aiwa`):** Local LLM & SQLite apps running on an RTX 4090, exposed securely via **Cloudflare Tunnels (`cloudflared`)** + Zero Trust.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Testing, Linting & Static Build

```bash
# Run unit & component tests (Vitest + Testing Library)
npm test

# Run ESLint
npm run lint

# Build static export into ./out
npm run build
```

## Deployment

### GitHub Pages (Included Workflow)
Pushing to `main` triggers [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which runs `npm ci`, `npm run lint`, `npm test`, `npm run build`, and deploys `./out` to GitHub Pages.

### Cloudflare Pages
Connect this repository in Cloudflare Pages with:
- **Build command:** `npm run build`
- **Build output directory:** `out`
- **Node version:** `22`
