import { describe, it, expect } from "vitest";
import { getPosts, getPostBySlug } from "@/lib/posts";

describe("Blog posts loader (lib/posts.ts)", () => {
  it("loads all MDX posts from content/blog", () => {
    const posts = getPosts();
    expect(posts.length).toBeGreaterThanOrEqual(1);
    const helloWorld = posts.find((p) => p.slug === "hello-world");
    expect(helloWorld).toBeDefined();
    expect(helloWorld?.frontmatter.title).toBeTruthy();
    expect(helloWorld?.frontmatter.date).toBeTruthy();
  });

  it("sorts posts by date descending", () => {
    const posts = getPosts();
    for (let i = 1; i < posts.length; i++) {
      const prevDate = new Date(posts[i - 1].frontmatter.date).getTime();
      const currDate = new Date(posts[i].frontmatter.date).getTime();
      expect(prevDate).toBeGreaterThanOrEqual(currDate);
    }
  });

  it("loads a single post by slug and returns null for missing slugs", () => {
    const post = getPostBySlug("hello-world");
    expect(post).not.toBeNull();
    expect(post?.slug).toBe("hello-world");
    expect(post?.content.length).toBeGreaterThan(0);

    const missing = getPostBySlug("this-post-does-not-exist");
    expect(missing).toBeNull();
  });
});
