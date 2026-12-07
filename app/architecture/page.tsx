import { Cloud, Cpu, Globe, ShieldCheck, DollarSign, GitBranch, Terminal } from "lucide-react";

export const metadata = {
  title: "Architecture | Keith Smith",
  description:
    "Three-tier free-tier hosting architecture: Cloudflare/GitHub Pages, Google Cloud Run with Workload Identity Federation, and Cloudflare Tunnels.",
};

const tiers = [
  {
    name: "Tier 1: Static Core",
    platform: "Cloudflare Pages / GitHub Pages",
    cost: "$0 / month (24/7 Edge)",
    workload: "Core Portfolio, MDX Blog, Architecture Docs",
    details: [
      "Next.js static export (`output: 'export'`) with zero runtime server dependencies.",
      "Automated build, lint, Vitest suite, and deployment on push to `main`.",
      "Global CDN caching ensures instant load times even when backend demos are asleep.",
    ],
    icon: Globe,
  },
  {
    name: "Tier 2: Stateless APIs & Microservices",
    platform: "Google Cloud Run (Always Free Tier)",
    cost: "$0 / month (Scale-to-Zero)",
    workload: "Patient Prescreening System (`pss-demo`) & Stateless APIs",
    details: [
      "Containerized FastAPI services packaged with multi-stage Dockerfiles.",
      "Keyless CI/CD via GitHub Actions + GCP Workload Identity Federation (no long-lived JSON keys).",
      "Scales to zero when idle; protected by a $1/month GCP Budget Alert.",
    ],
    icon: Cloud,
  },
  {
    name: "Tier 3: Stateful & Local GPU Demos",
    platform: "Cloudflare Tunnels (`cloudflared`) + Zero Trust",
    cost: "$0 / month (Home-Lab Hardware)",
    workload: "AIWA, Captain's Log, privAI, DENNIS & Local Ollama Inference",
    details: [
      "Runs locally on RTX 4090 with SQLite persistence and WebSocket streaming.",
      "Exposed on dedicated subdomains without opening router ports or exposing home IP.",
      "Optional Cloudflare Access policies for rate-limiting or invite-only demos.",
    ],
    icon: Cpu,
  },
];

const devopsPractices = [
  {
    title: "Infrastructure as Code",
    desc: "OpenTofu / Terraform manages GCP APIs, Cloud Run services, Workload Identity Pools, and Cloudflare DNS/Tunnel records declaratively.",
    icon: Terminal,
  },
  {
    title: "Keyless CI/CD (OIDC)",
    desc: "GitHub Actions authenticates to Google Cloud via Workload Identity Federation—eliminating static service account keys.",
    icon: ShieldCheck,
  },
  {
    title: "Cost Guardrails",
    desc: "Strict Cloud Run concurrency/instance caps (`max-instances`), Artifact Registry cleanup policies, and a $1 GCP billing alert.",
    icon: DollarSign,
  },
  {
    title: "Decoupled Repositories",
    desc: "Each demo lives in its own repository with independent Dockerfiles, test suites, and deployment pipelines.",
    icon: GitBranch,
  },
];

export default function ArchitecturePage() {
  return (
    <div className="min-h-screen pt-24 pb-16 px-6">
      <div className="max-w-6xl mx-auto space-y-16">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
            Cloud &amp; Hybrid <span className="text-primary">Architecture</span>
          </h1>
          <p className="text-lg text-muted-foreground">
            A pragmatic three-tier hosting strategy designed for $0/month baseline
            cost, high availability, and clean separation between static content,
            stateless cloud containers, and local GPU workloads.
          </p>
        </div>

        {/* 3-Tier Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {tiers.map((tier) => {
            const Icon = tier.icon;
            return (
              <div
                key={tier.name}
                className="rounded-2xl border border-border/60 bg-card/40 p-6 backdrop-blur-sm flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-secondary text-muted-foreground border border-border/50">
                      {tier.cost}
                    </span>
                  </div>

                  <div>
                    <h2 className="text-xl font-bold">{tier.name}</h2>
                    <p className="text-sm font-medium text-primary mt-0.5">
                      {tier.platform}
                    </p>
                  </div>

                  <p className="text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">Workload:</span>{" "}
                    {tier.workload}
                  </p>

                  <ul className="space-y-2 text-sm text-muted-foreground list-disc pl-4">
                    {tier.details.map((detail, idx) => (
                      <li key={idx}>{detail}</li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* DevOps & GCP Practices */}
        <div className="space-y-6">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
              DevOps &amp; GCP Guardrails
            </h2>
            <p className="text-muted-foreground mt-2">
              Production-grade practices applied to a personal cloud footprint.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {devopsPractices.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-6 rounded-2xl border border-border/50 bg-card/30 flex gap-4 items-start"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
