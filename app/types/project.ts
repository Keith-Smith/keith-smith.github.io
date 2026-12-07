export type HostingTier =
  | "Static (Cloudflare / GitHub Pages)"
  | "Cloud Run (Stateless)"
  | "Cloudflare Tunnel (Local GPU)"
  | "On-Device Native (Android / Room)"
  | "Local-First Desktop / CLI";

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  githubRepo?: string; // e.g. "Keith-Smith/keith-smith.github.io"
  demoUrl?: string; // External URL or internal route
  hostingTier?: HostingTier;
  status?: "Live" | "Active Build" | "In Migration" | "Planned";
  image?: string;
  featured?: boolean;
}
