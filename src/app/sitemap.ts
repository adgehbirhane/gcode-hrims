import type { MetadataRoute } from "next";

import { BLOG_POSTS } from "@/data/blogs";
import { LIFECYCLE_STAGES } from "@/data/lifecycle";
import { SITE_URL } from "@/data/site";
import { LOCALE_META, SUPPORTED_LNGS } from "@/i18n/config";
import { localizeHref } from "@/i18n/routing";
import { toIsoDate } from "@/lib/utils";

function localizedUrlMap(path: string): Record<string, string> {
  return Object.fromEntries(
    SUPPORTED_LNGS.map((lng) => [
      LOCALE_META[lng].hreflang,
      `${SITE_URL}${localizeHref(path, lng)}`,
    ]),
  );
}

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-09T00:00:00.000Z");

  const staticRoutes: {
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }[] = [
    { path: "/", changeFrequency: "weekly", priority: 1 },
    { path: "/pricing", changeFrequency: "weekly", priority: 0.9 },
    { path: "/about", changeFrequency: "monthly", priority: 0.8 },
    { path: "/blogs", changeFrequency: "weekly", priority: 0.85 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.85 },
    { path: "/security", changeFrequency: "monthly", priority: 0.75 },
    { path: "/privacy", changeFrequency: "yearly", priority: 0.5 },
    { path: "/terms", changeFrequency: "yearly", priority: 0.5 },
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.flatMap((route) =>
    SUPPORTED_LNGS.map((lng) => ({
      url: `${SITE_URL}${localizeHref(route.path, lng)}`,
      lastModified,
      changeFrequency: route.changeFrequency,
      priority:
        lng === "en"
          ? route.priority
          : Number((route.priority * 0.9).toFixed(2)),
      alternates: {
        languages: localizedUrlMap(route.path),
      },
    })),
  );

  const blogEntries: MetadataRoute.Sitemap = BLOG_POSTS.flatMap((post) => {
    const path = `/blogs/${post.slug}`;
    return SUPPORTED_LNGS.map((lng) => ({
      url: `${SITE_URL}${localizeHref(path, lng)}`,
      lastModified: new Date(toIsoDate(post.publishedAt)),
      changeFrequency: "monthly" as const,
      priority: lng === "en" ? 0.7 : 0.65,
      alternates: {
        languages: localizedUrlMap(path),
      },
    }));
  });

  const lifecycleEntries: MetadataRoute.Sitemap = LIFECYCLE_STAGES.flatMap(
    (stage) => {
      const path = `/lifecycle/${stage.id}`;
      return SUPPORTED_LNGS.map((lng) => ({
        url: `${SITE_URL}${localizeHref(path, lng)}`,
        lastModified,
        changeFrequency: "monthly" as const,
        priority: lng === "en" ? 0.8 : 0.72,
        alternates: {
          languages: localizedUrlMap(path),
        },
      }));
    },
  );

  return [...staticEntries, ...lifecycleEntries, ...blogEntries];
}
