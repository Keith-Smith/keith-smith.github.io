# Portfolio & Demo Hosting Architecture

## 1. Repository Split Strategy

| Repository | Responsibility | Hosting Tier |
| :--- | :--- | :--- |
| `Keith-Smith/keith-smith.github.io` | Core portfolio, MDX blog, architecture docs | Cloudflare Pages / GitHub Pages (Static) |
| `Keith-Smith/pss-demo` | Patient Prescreening System (stateless FastAPI + UI) | Google Cloud Run (Always Free) |
| `Keith-Smith/aiwa` | AI Wizarding Academy (SQLite + WebSockets + Ollama) | Local RTX 4090 + Cloudflare Tunnel |

---

## 2. Utilizing `gcloud` & Google Cloud Run (Tier 2)

For stateless demos like `pss-demo` (and future APIs), Google Cloud Run's Always Free tier provides 2 million requests/month and 360,000 vCPU-seconds/month with automatic scale-to-zero.

### Recommended `gcloud` Setup & Guardrails

1. **Dedicated Project & Billing Alert ($1 Cap):**
   - Create a dedicated GCP project (e.g., `keith-portfolio-demos`).
   - Enable only required APIs: `run.googleapis.com`, `artifactregistry.googleapis.com`, `iamcredentials.googleapis.com`, `billingbudgets.googleapis.com`.
   - Set a **$1/month budget alert** (at 50%, 90%, 100%) in Cloud Billing / OpenTofu.

2. **Keyless CI/CD via Workload Identity Federation (WIF):**
   - Instead of exporting a long-lived Service Account JSON key into GitHub Secrets, configure a **Workload Identity Pool** and **OIDC Provider** trusting `https://token.actions.githubusercontent.com` scoped to `Keith-Smith/<repo>`.
   - Grant the deploy service account only `roles/run.developer`, `roles/artifactregistry.writer`, and `roles/iam.serviceAccountUser`.

3. **Cloud Run Cost & Performance Flags:**
   - `--min-instances=0` (scale to zero when idle)
   - `--max-instances=2` (prevent runaway billing spikes)
   - `--concurrency=80`
   - `--cpu-throttling` (CPU allocated only during request processing)
   - `--region=us-central1` (Always Free eligible region)
   - Configure an **Artifact Registry cleanup policy** to keep only the last 3–5 container image tags so storage stays within the 0.5 GB free tier.

4. **Infrastructure as Code (OpenTofu / Terraform):**
   - Manage the GCP project APIs, Workload Identity Pool, Artifact Registry repository, Cloud Run services, `$1` budget alert, and Cloudflare DNS/Tunnel records declaratively so the entire stack can be audited or recreated cleanly.

---

## 3. Cloudflare Tunnel (`cloudflared`) for Local GPU Demos (Tier 3)

For stateful or GPU-bound demos (`aiwa` + local Ollama on RTX 4090):
- Run `cloudflared` alongside the app in Docker Compose.
- Route `aiwa.keithsmith.dev` -> `http://localhost:<port>` over an outbound-only encrypted tunnel (no open router ports).
- Optionally layer **Cloudflare Zero Trust / Access** in front of admin or heavy-inference routes.
