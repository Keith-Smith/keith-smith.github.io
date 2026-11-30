import { Project } from "../types/project";

const PSS_DEMO_URL =
  process.env.NEXT_PUBLIC_PSS_DEMO_URL || "https://pss.keithsmith.dev";
const AIWA_DEMO_URL =
  process.env.NEXT_PUBLIC_AIWA_DEMO_URL || "https://aiwa.keithsmith.dev";

export const projects: Project[] = [
  {
    id: "portfolio",
    title: "Core Portfolio & Architecture",
    description:
      "Static Next.js 16 + React 19 + MDX portfolio hosted 24/7 on Cloudflare Pages / GitHub Pages, serving as the hub for decoupled cloud and local AI demos.",
    tags: ["Next.js", "Tailwind v4", "MDX", "Static Export"],
    githubRepo: "Keith-Smith/keith-smith.github.io",
    demoUrl:
      process.env.NEXT_PUBLIC_PORTFOLIO_URL || "https://keith-smith.github.io",
    hostingTier: "Static (Cloudflare / GitHub Pages)",
    status: "Live",
    featured: true,
  },
  {
    id: "pss-demo",
    title: "Patient Prescreening System",
    description:
      "Stateless clinical trial prescreening dashboard and FastAPI service showing 'Work Done' metrics, study matching, and patient workflow management.",
    tags: ["Healthcare", "FastAPI", "Docker", "Cloud Run"],
    githubRepo: "Keith-Smith/pss-demo",
    demoUrl: PSS_DEMO_URL,
    hostingTier: "Cloud Run (Stateless)",
    status: "In Migration",
    featured: true,
  },
  {
    id: "aiwa",
    title: "AI Wizarding Academy",
    description:
      "Interactive AI-powered school management RPG with SQLite persistence and WebSocket streaming to local Ollama LLMs on an RTX 4090.",
    tags: ["AI", "FastAPI", "WebSockets", "Ollama"],
    githubRepo: "Keith-Smith/aiwa",
    demoUrl: AIWA_DEMO_URL,
    hostingTier: "Cloudflare Tunnel (Local GPU)",
    status: "In Migration",
    featured: true,
  },
];
