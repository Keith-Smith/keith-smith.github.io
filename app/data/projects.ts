import { Project } from "../types/project";

const PSS_DEMO_URL = process.env.NEXT_PUBLIC_PSS_DEMO_URL || "/pss";
const AIWA_DEMO_URL = process.env.NEXT_PUBLIC_AIWA_DEMO_URL || undefined;

export const projects: Project[] = [
  {
    id: "dennis",
    title: "D.E.N.N.I.S.",
    description:
      "Offline-first, energy-aware personal and household companion for Android built around the Human-in-the-Loop Handshake, state-aware routing (Modes 1–3), CashTag budget pulse, and transparent 'Why?' explicability.",
    tags: ["Kotlin", "Jetpack Compose", "Room", "Ethical AI"],
    githubRepo: "Keith-Smith/dennis",
    hostingTier: "On-Device Native (Android / Room)",
    status: "Active Build",
    featured: true,
  },
  {
    id: "captains-log",
    title: "Captain's Log",
    description:
      "World of Warcraft Lua addon (v1.2.0) and real-time AI companion that tails gameplay logs, scrapes Wowhead lore context, and streams first-person roleplay chronicles via local Ollama or Hugging Face.",
    tags: ["Lua", "Python", "Flask SSE", "Ollama RAG"],
    githubRepo: "Keith-Smith/captains-log",
    hostingTier: "Local-First Desktop / CLI",
    status: "Active Build",
    featured: true,
  },
  {
    id: "privai",
    title: "privAI",
    description:
      "Local-first personal OSINT exposure scanner and PBKDF2/Fernet-encrypted identity vault that maps public digital footprint nodes in D3.js and drafts CCPA deletion requests via local Gemma.",
    tags: ["Privacy", "Flask", "Playwright", "D3.js", "Ollama"],
    githubRepo: "Keith-Smith/privai",
    hostingTier: "Local-First Desktop / CLI",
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
    status: "Live",
    featured: true,
  },
  {
    id: "aiwa",
    title: "AI Wizarding Academy & AI Lab",
    description:
      "Interactive AI-powered school management RPG, RTX 4090 WebSocket AI Lab, and multi-session Ollama History CLI with SQLite persistence and real-time local LLM streaming.",
    tags: ["AI", "FastAPI", "WebSockets", "Ollama"],
    githubRepo: "Keith-Smith/aiwa",
    demoUrl: AIWA_DEMO_URL,
    hostingTier: "Cloudflare Tunnel (Local GPU)",
    status: "Live",
    featured: true,
  },
  {
    id: "lp-google",
    title: "LP-Google Password Merger",
    description:
      "100% local, in-memory web UI and CLI utility to normalize, deduplicate, resolve conflicts, separate secure notes, and audit weak or reused credentials across LastPass and Google Password Manager exports.",
    tags: ["Python", "Flask", "CLI", "Security"],
    githubRepo: "Keith-Smith/lp-google",
    hostingTier: "Local-First Desktop / CLI",
    status: "Live",
    featured: true,
  },
  {
    id: "portfolio",
    title: "Core Portfolio & Architecture",
    description:
      "Static Next.js 16 + React 19 + MDX portfolio hosted 24/7 on Cloudflare Pages / GitHub Pages, serving as the hub for decoupled cloud, native, and local-first AI systems.",
    tags: ["Next.js", "Tailwind v4", "MDX", "Static Export"],
    githubRepo: "Keith-Smith/keith-smith.github.io",
    demoUrl: "/architecture",
    hostingTier: "Static (Cloudflare / GitHub Pages)",
    status: "Live",
    featured: true,
  },
];
