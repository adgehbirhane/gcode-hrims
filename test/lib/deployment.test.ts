import { describe, expect, it } from "vitest";
import { POST as postDemoRequest } from "@/app/api/demo-request/route";
import { GET as getHealth } from "@/app/api/health/route";
import manifest from "@/app/manifest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { BLOG_POSTS } from "@/data/blogs";
import { LIFECYCLE_STAGES } from "@/data/lifecycle";

describe("Deployment & SEO endpoints", () => {
  it("generates complete sitemap covering core pages and all blog articles", () => {
    const entries = sitemap();
    const urls = entries.map((entry) => entry.url);

    expect(urls.some((u) => u.endsWith("/"))).toBe(true);
    expect(urls.some((u) => u.endsWith("/pricing"))).toBe(true);
    expect(urls.some((u) => u.endsWith("/about"))).toBe(true);
    expect(urls.some((u) => u.endsWith("/blogs"))).toBe(true);
    expect(urls.some((u) => u.endsWith("/contact"))).toBe(true);
    expect(urls.some((u) => u.endsWith("/security"))).toBe(true);
    expect(urls.some((u) => u.endsWith("/privacy"))).toBe(true);
    expect(urls.some((u) => u.endsWith("/terms"))).toBe(true);

    for (const post of BLOG_POSTS) {
      expect(urls.some((u) => u.endsWith(`/blogs/${post.slug}`))).toBe(true);
    }
    for (const stage of LIFECYCLE_STAGES) {
      expect(urls.some((u) => u.endsWith(`/lifecycle/${stage.id}`))).toBe(true);
    }
    for (const stage of LIFECYCLE_STAGES) {
      expect(urls.some((u) => u.endsWith(`/lifecycle/${stage.id}`))).toBe(true);
    }
  });

  it("generates valid robots, web manifest, and health check responses", async () => {
    const robotsConfig = robots();
    expect(robotsConfig.sitemap).toContain("/sitemap.xml");

    const appManifest = manifest();
    expect(appManifest.short_name).toBe("gCODE HRMS");
    expect(appManifest.start_url).toBe("/");

    const healthRes = getHealth();
    expect(healthRes.status).toBe(200);
    expect(healthRes.headers.get("Cache-Control")).toBe("no-store");
    const healthJson = await healthRes.json();
    expect(healthJson.ok).toBe(true);
  });

  it("rejects non-object JSON payloads cleanly on /api/demo-request", async () => {
    const req = new Request("http://localhost/api/demo-request", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(["invalid"]),
    });
    const res = await postDemoRequest(req);
    expect(res.status).toBe(400);
    expect(res.headers.get("Cache-Control")).toBe("no-store");
  });
});
