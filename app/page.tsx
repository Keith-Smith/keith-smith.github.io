import Link from "next/link";
import { ArrowRight, Cpu, BookOpen, Layers, Network } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center pt-20 pb-16 px-6 relative overflow-hidden">
      {/* Background Gradient Blob */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[100px] -z-10 animate-pulse" />

      <div className="text-center max-w-4xl mx-auto space-y-8">
        <div className="inline-flex items-center rounded-full border border-border bg-secondary/50 px-3 py-1 text-sm leading-6 text-muted-foreground backdrop-blur-sm">
          <span>Available for hire</span>
          <ArrowRight className="ml-1 h-3 w-3" />
        </div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
          Building Intelligent <br className="hidden sm:block" />
          <span className="text-primary">Digital Experiences</span>
        </h1>

        <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          I&apos;m Keith Smith, a developer and AI engineer. I build
          high-performance web applications, cloud-native APIs, and local LLM
          systems.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <Link
            href="/projects"
            className="px-8 py-3 rounded-full bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-all flex items-center gap-2"
          >
            <Layers className="w-4 h-4" /> View Projects
          </Link>
          <Link
            href="/architecture"
            className="px-8 py-3 rounded-full border border-border bg-background hover:bg-secondary transition-all font-medium flex items-center gap-2"
          >
            <Network className="w-4 h-4" /> Cloud Architecture
          </Link>
          <Link
            href="/blog"
            className="px-8 py-3 rounded-full border border-border bg-background hover:bg-secondary transition-all font-medium flex items-center gap-2"
          >
            <BookOpen className="w-4 h-4" /> Read Blog
          </Link>
        </div>
      </div>

      {/* Feature Grid Mini */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-24 max-w-5xl w-full">
        {[
          {
            title: "Static Core",
            desc: "Next.js 16 & React 19 static export hosted 24/7 on Cloudflare / GitHub Pages.",
            icon: Layers,
          },
          {
            title: "Stateless Cloud Run",
            desc: "Dockerized FastAPI microservices deployed via GitHub Actions & Workload Identity Federation.",
            icon: Network,
          },
          {
            title: "Local AI Ops",
            desc: "Stateful LLM demos running on RTX 4090, exposed securely via Cloudflare Tunnels.",
            icon: Cpu,
          },
        ].map((item, i) => (
          <div
            key={i}
            className="p-6 rounded-2xl border border-border/50 bg-card/30 backdrop-blur-sm hover:bg-card/50 transition-colors"
          >
            <item.icon className="w-8 h-8 text-primary mb-4" />
            <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
            <p className="text-muted-foreground">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
