import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import Header from "@/components/Header";
import { ProjectCard } from "@/components/projects/ProjectCard";
import type { Project } from "@/app/types/project";

vi.mock("next/navigation", () => ({
  usePathname: () => "/projects",
}));

vi.mock("next-themes", () => ({
  useTheme: () => ({ theme: "dark", setTheme: vi.fn() }),
}));

vi.mock("@/components/projects/GitHubStats", () => ({
  GitHubStats: ({ repo }: { repo: string }) => (
    <div data-testid="github-stats">{repo}</div>
  ),
}));

describe("Header component", () => {
  it("renders brand and primary navigation links", () => {
    render(<Header />);
    expect(screen.getByText("keithsmith.dev")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /projects/i })).toHaveAttribute(
      "href",
      "/projects"
    );
    expect(screen.getByRole("link", { name: /architecture/i })).toHaveAttribute(
      "href",
      "/architecture"
    );
    expect(screen.getByRole("link", { name: /blog/i })).toHaveAttribute(
      "href",
      "/blog"
    );
    expect(screen.getByRole("link", { name: /services/i })).toHaveAttribute(
      "href",
      "/services"
    );
  });
});

describe("ProjectCard component", () => {
  const sampleProject: Project = {
    id: "sample",
    title: "Sample Cloud App",
    description: "A stateless FastAPI service on Cloud Run.",
    tags: ["FastAPI", "Docker"],
    githubRepo: "Keith-Smith/sample",
    demoUrl: "https://sample.keithsmith.dev",
    hostingTier: "Cloud Run (Stateless)",
    status: "Live",
  };

  it("renders title, status, hostingTier, tags, and external links", () => {
    render(<ProjectCard project={sampleProject} />);
    expect(screen.getByText("Sample Cloud App")).toBeInTheDocument();
    expect(screen.getByText("Live")).toBeInTheDocument();
    expect(screen.getByText("Cloud Run (Stateless)")).toBeInTheDocument();
    expect(screen.getByText("FastAPI")).toBeInTheDocument();
    expect(screen.getByText("Docker")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /view sample cloud app source on github/i })
    ).toHaveAttribute("href", "https://github.com/Keith-Smith/sample");
    expect(
      screen.getByRole("link", { name: /open sample cloud app demo/i })
    ).toHaveAttribute("href", "https://sample.keithsmith.dev");
  });
});
