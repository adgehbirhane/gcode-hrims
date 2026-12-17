"use client";

import { motion } from "framer-motion";
import {
  ArrowRightIcon,
  CalendarIcon,
  ClockIcon,
  SearchIcon,
  XIcon,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import { LocalizedLink } from "@/components/shared/localized-link";
import { EASE_ORGANIC, Reveal } from "@/components/shared/motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

import { BLOG_CATEGORIES, BLOG_POSTS } from "@/data/blogs";
import { useT } from "@/i18n/client";
import { cn } from "@/lib/utils";

export function BlogsExplorer() {
  const { t } = useT("blogs");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [query, setQuery] = useState("");

  const normalizedQuery = query.trim().toLowerCase();
  const filteredPosts = BLOG_POSTS.filter((post) => {
    const matchesCategory =
      selectedCategory === "All" || post.category === selectedCategory;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;

    const localizedTitle = t(`posts.${post.slug}.title`).toLowerCase();
    const localizedExcerpt = t(`posts.${post.slug}.excerpt`).toLowerCase();
    const localizedCategory = t(
      `posts.${post.slug}.categoryLabel`,
    ).toLowerCase();
    const localizedAuthor = t(`posts.${post.slug}.author`).toLowerCase();
    const localizedHighlights = t(`posts.${post.slug}.highlights`, {
      returnObjects: true,
    }) as string[];

    return (
      localizedTitle.includes(normalizedQuery) ||
      localizedExcerpt.includes(normalizedQuery) ||
      localizedCategory.includes(normalizedQuery) ||
      localizedAuthor.includes(normalizedQuery) ||
      (Array.isArray(localizedHighlights) &&
        localizedHighlights.some((h) =>
          h.toLowerCase().includes(normalizedQuery),
        )) ||
      post.title.toLowerCase().includes(normalizedQuery)
    );
  });

  return (
    <section className="bg-surface py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Category Filter Tabs & Search */}
        <Reveal className="flex flex-col gap-4 border-b border-border pb-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            {BLOG_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    "relative overflow-hidden rounded-full border px-4 py-2 text-xs font-semibold transition-colors active:scale-[0.98]",
                    isActive
                      ? "border-brand-secondary/35 text-brand-secondary dark:border-brand-primary/50 dark:text-white"
                      : "border-border bg-card text-foreground/80 hover:border-brand-secondary/40 hover:bg-surface-container-low hover:text-brand-ink",
                  )}
                >
                  {isActive ? (
                    <>
                      <motion.span
                        layoutId="blogs-category-bg"
                        transition={{ duration: 0.25, ease: EASE_ORGANIC }}
                        className="absolute inset-0 bg-brand-secondary/[0.08] dark:bg-white/10"
                      />
                      <motion.span
                        layoutId="blogs-category-line"
                        transition={{ duration: 0.25, ease: EASE_ORGANIC }}
                        className="absolute inset-x-0 bottom-0 h-[2px] bg-brand-primary"
                      />
                    </>
                  ) : null}
                  <span className="relative z-10">
                    {t(`explorer.categories.${category}`)}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative w-full sm:w-64">
              <SearchIcon
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground"
              />
              <Input
                id="blog-search"
                name="q"
                type="text"
                role="searchbox"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t("explorer.searchPlaceholder")}
                aria-label={t("explorer.searchAriaLabel")}
                className="h-9 pr-8 pl-8 text-xs"
              />
              {query ? (
                <button
                  type="button"
                  aria-label={t("explorer.clearSearch")}
                  onClick={() => setQuery("")}
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
                >
                  <XIcon className="size-3.5" />
                </button>
              ) : null}
            </div>
            <p className="text-xs font-medium text-muted-foreground">
              {t("explorer.showing", { count: filteredPosts.length })}
            </p>
          </div>
        </Reveal>

        {/* Clean Editorial Card Grid */}
        {filteredPosts.length === 0 ? (
          <div className="mt-10 rounded-xl border border-border bg-card p-10 text-center">
            <p className="text-base font-bold text-foreground">
              {t("explorer.emptyTitle")}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              {t("explorer.emptyDescription")}
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="mt-4"
              onClick={() => {
                setSelectedCategory("All");
                setQuery("");
              }}
            >
              {t("explorer.resetFilters")}
            </Button>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredPosts.map((post, idx) => (
              <Reveal key={post.slug} delay={idx * 0.05}>
                <LocalizedLink
                  href={`/blogs/${post.slug}`}
                  className="group block h-full"
                >
                  <Card className="flex h-full flex-col justify-between overflow-hidden border-t-4 border-t-brand-secondary bg-card transition-all duration-200 hover:-translate-y-0.5 hover:border-t-brand-primary hover:shadow-[var(--elevation-3)] dark:border-t-brand-primary">
                    <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-border bg-surface-container">
                      <Image
                        src={post.coverImage}
                        alt={t(`posts.${post.slug}.coverAlt`)}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                    <CardHeader className="space-y-3 pb-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                          {idx === 0 &&
                          selectedCategory === "All" &&
                          normalizedQuery.length === 0 ? (
                            <Badge variant="solid">
                              {t("explorer.featuredBadge")}
                            </Badge>
                          ) : null}
                          <Badge variant="gold">
                            {t(`posts.${post.slug}.categoryLabel`)}
                          </Badge>
                        </div>
                        <span className="inline-flex items-center gap-3 text-[11px] font-medium text-muted-foreground">
                          <span className="inline-flex items-center gap-1">
                            <CalendarIcon className="size-3 text-brand-secondary dark:text-white" />
                            {t(`posts.${post.slug}.publishedAt`)}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <ClockIcon className="size-3 text-brand-primary" />
                            {t(`posts.${post.slug}.readTime`)}
                          </span>
                        </span>
                      </div>
                      <CardTitle
                        as="h2"
                        className="text-xl font-bold leading-snug text-foreground transition-colors group-hover:text-brand-ink"
                      >
                        {t(`posts.${post.slug}.title`)}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-1 flex-col justify-between gap-6 pt-0">
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {t(`posts.${post.slug}.excerpt`)}
                      </p>
                      <div className="flex items-center justify-between border-t border-border pt-4 text-xs font-semibold text-brand-secondary dark:text-white">
                        <span>{t(`posts.${post.slug}.author`)}</span>
                        <span className="inline-flex items-center gap-1 transition-transform duration-200 group-hover:translate-x-0.5">
                          <span>{t("explorer.readArticle")}</span>
                          <ArrowRightIcon className="size-3.5 text-brand-primary" />
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </LocalizedLink>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
