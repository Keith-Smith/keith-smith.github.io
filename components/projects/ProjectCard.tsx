import { Project } from "@/app/types/project";
import { Github, ExternalLink, Server } from "lucide-react";
import Link from "next/link";
import { GitHubStats } from "./GitHubStats";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const isExternalDemo = project.demoUrl?.startsWith("http");

  return (
    <div className="group rounded-2xl border border-border/50 bg-card/30 p-6 backdrop-blur-sm transition-all hover:bg-card/50 hover:shadow-lg hover:border-border/80 flex flex-col h-full">
      <div className="flex justify-between items-start mb-3 gap-2">
        <div>
          <h3 className="font-semibold text-xl group-hover:text-primary transition-colors">
            {project.title}
          </h3>
          {project.status && (
            <span className="inline-block mt-1 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              {project.status}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {project.githubRepo && (
            <a
              href={`https://github.com/${project.githubRepo}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium text-muted-foreground hover:text-primary hover:bg-secondary/70 transition-colors"
              aria-label={`View ${project.title} source on GitHub`}
              title="View Source"
            >
              <Github className="w-4 h-4" />
              <span>Source</span>
            </a>
          )}
          {project.demoUrl && (
            <Link
              href={project.demoUrl}
              target={isExternalDemo ? "_blank" : undefined}
              rel={isExternalDemo ? "noopener noreferrer" : undefined}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
              aria-label={`Open ${project.title} demo`}
              title="View Demo"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Demo</span>
            </Link>
          )}
        </div>
      </div>

      {project.hostingTier && (
        <div className="mb-3 inline-flex items-center gap-1.5 text-xs text-muted-foreground bg-secondary/60 border border-border/50 rounded-md px-2.5 py-1 w-fit">
          <Server className="w-3.5 h-3.5 text-primary shrink-0" />
          <span>{project.hostingTier}</span>
        </div>
      )}

      <p className="text-muted-foreground text-sm mb-6 flex-grow leading-relaxed">
        {project.description}
      </p>

      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20"
            >
              {tag}
            </span>
          ))}
        </div>

        {project.githubRepo && <GitHubStats repo={project.githubRepo} />}
      </div>
    </div>
  );
}
