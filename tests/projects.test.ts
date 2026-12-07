import { describe, it, expect } from "vitest";
import { projects } from "@/app/data/projects";

describe("Projects catalog (app/data/projects.ts)", () => {
  it("contains unique project IDs across all 7 public repositories", () => {
    const ids = projects.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(projects.length).toBe(7);
  });

  it("ensures every project has required fields and valid GitHub repo format", () => {
    for (const project of projects) {
      expect(project.title.trim().length).toBeGreaterThan(0);
      expect(project.description.trim().length).toBeGreaterThan(0);
      expect(project.tags.length).toBeGreaterThan(0);
      if (project.githubRepo) {
        expect(project.githubRepo).toMatch(/^[\w.-]+\/[\w.-]+$/);
      }
      if (project.demoUrl) {
        expect(
          project.demoUrl.startsWith("http") || project.demoUrl.startsWith("/")
        ).toBe(true);
      }
    }
  });
});
