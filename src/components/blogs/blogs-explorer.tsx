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
import Link from "next/link";
import { useState } from "react";

import { EASE_ORGANIC, Reveal } from "@/components/shared/motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

import { BLOG_CATEGORIES, BLOG_POSTS } from "@/data/blogs";
import { cn } from "@/lib/utils";

export function BlogsExplorer() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [query, setQuery] = useState("");

  const normalizedQuery = query.trim().toLowerCase();
  const filteredPosts = BLOG_POSTS.filter((post) => {
    const matchesCategory =
      selectedCategory === "All" || post.category === selectedCategory;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    return (
      post.title.toLowerCase().includes(normalizedQuery) ||
      post.excerpt.toLowerCase().includes(normalizedQuery) ||
      post.category.toLowerCase().includes(normalizedQuery) ||
      post.author.toLowerCase().includes(normalizedQuery) ||
      post.highlights.some((h) => h.toLowerCase().includes(normalizedQuery))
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
                    "relative border px-3.5 py-1.5 text-xs font-semibold transition-colors active:scale-[0.98]",
                    isActive
                      ? "border-[#030359]/35 text-[#030359] dark:border-[#f27c22]/50 dark:text-white"
                      : "border-border bg-card text-foreground/80 hover:border-[#030359]/40 hover:bg-surface-container-low hover:text-[#030359] dark:hover:text-[#fdba74]",
                  )}
                >
                  {isActive ? (
                    <>
                      <motion.span
                        layoutId="blogs-category-bg"
                        transition={{ duration: 0.25, ease: EASE_ORGANIC }}
                        className="absolute inset-0 bg-[#030359]/[0.08] dark:bg-blue-400/20"
                      />
                      <motion.span
                        layoutId="blogs-category-line"
                        transition={{ duration: 0.25, ease: EASE_ORGANIC }}
                        className="absolute inset-x-0 bottom-0 h-[2px] bg-[#f27c22]"
                      />
                    </>
                  ) : null}
                  <span className="relative z-10">{category}</span>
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
                placeholder="Search articles..."
                aria-label="Search blog articles"
                className="h-9 pr-8 pl-8 text-xs"
              />
              {query ? (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setQuery("")}
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
                >
                  <XIcon className="size-3.5" />
                </button>
              ) : null}
            </div>
            <p className="text-xs font-medium text-muted-foreground">
              Showing {filteredPosts.length}{" "}
              {filteredPosts.length === 1 ? "article" : "articles"}
            </p>
          </div>
        </Reveal>

        {/* Minimal Editorial Grid (Featured + 2x2 balanced layout) */}
        {filteredPosts.length === 0 ? (
          <div className="mt-10 border border-border bg-card p-10 text-center">
            <p className="text-base font-bold text-foreground">
              No matching articles found
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Try clearing your search term or switching back to all categories.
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
              Reset Filters
            </Button>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {filteredPosts.map((post, idx) => {
              const isFeatured =
                idx === 0 &&
                selectedCategory === "All" &&
                normalizedQuery.length === 0 &&
                filteredPosts.length % 2 === 1;

              if (isFeatured) {
                return (
                  <Reveal key={post.slug} className="md:col-span-2">
                    <Link
                      href={`/blogs/${post.slug}`}
                      className="group block h-full"
                    >
                      <Card className="grid overflow-hidden border-border bg-card transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/45 hover:shadow-[var(--elevation-3)] lg:grid-cols-12">
                        <div
                          className={cn(
                            "relative aspect-[4/3] w-full overflow-hidden border-b border-border lg:col-span-7 lg:aspect-auto lg:min-h-[320px] lg:border-r lg:border-b-0",
                            post.imageSrc.includes("announcement-")
                              ? "bg-[#11012b]"
                              : "bg-[#f7f4ff] dark:bg-[#16082f]",
                          )}
                        >
                          <Image
                            src={post.imageSrc}
                            alt={post.imageAlt}
                            fill
                            priority
                            className="object-contain p-2 transition-transform duration-500 group-hover:scale-[1.02]"
                          />
                        </div>
                        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
                          <div className="space-y-4">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex items-center gap-2">
                                <Badge variant="solid">Featured</Badge>
                                <Badge variant="gold">{post.category}</Badge>
                              </div>
                              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-muted-foreground">
                                <ClockIcon className="size-3 text-secondary" />
                                {post.readTime}
                              </span>
                            </div>
                            <h2 className="text-2xl font-bold leading-snug tracking-tight text-foreground transition-colors group-hover:text-primary">
                              {post.title}
                            </h2>
                            <p className="text-sm text-muted-foreground leading-relaxed">
                              {post.excerpt}
                            </p>
                          </div>
                          <div className="mt-6 flex items-center justify-between border-t border-border pt-4 text-xs font-semibold text-primary">
                            <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                              <CalendarIcon className="size-3 text-primary" />
                              {post.publishedAt}
                            </span>
                            <span className="inline-flex items-center gap-1 transition-transform duration-200 group-hover:translate-x-0.5">
                              <span>Read Article</span>
                              <ArrowRightIcon className="size-3.5 text-secondary" />
                            </span>
                          </div>
                        </div>
                      </Card>
                    </Link>
                  </Reveal>
                );
              }

              return (
                <Reveal key={post.slug} delay={idx * 0.05}>
                  <Link
                    href={`/blogs/${post.slug}`}
                    className="group block h-full"
                  >
                    <Card className="flex h-full flex-col overflow-hidden border-border bg-card transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/45 hover:shadow-[var(--elevation-3)]">
                      <div
                        className={cn(
                          "relative aspect-[4/3] w-full overflow-hidden border-b border-border",
                          post.imageSrc.includes("announcement-")
                            ? "bg-[#11012b]"
                            : "bg-[#f7f4ff] dark:bg-[#16082f]",
                        )}
                      >
                        <Image
                          src={post.imageSrc}
                          alt={post.imageAlt}
                          fill
                          priority={idx === 0}
                          className="object-contain p-1.5 transition-transform duration-500 group-hover:scale-[1.02]"
                        />
                      </div>
                      <CardHeader className="space-y-2.5 pb-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5">
                            {idx === 0 &&
                            selectedCategory === "All" &&
                            normalizedQuery.length === 0 ? (
                              <Badge variant="solid">Featured</Badge>
                            ) : null}
                            <Badge variant="gold">{post.category}</Badge>
                          </div>
                          <span className="inline-flex items-center gap-3 text-[11px] font-medium text-muted-foreground">
                            <span className="inline-flex items-center gap-1">
                              <CalendarIcon className="size-3 text-[#030359] dark:text-blue-200" />
                              {post.publishedAt}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <ClockIcon className="size-3 text-[#f27c22]" />
                              {post.readTime}
                            </span>
                          </span>
                        </div>
                        <CardTitle className="text-xl font-bold leading-snug text-foreground transition-colors group-hover:text-[#030359] dark:group-hover:text-[#fdba74]">
                          {post.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="flex flex-1 flex-col justify-between gap-5 pt-0">
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {post.excerpt}
                        </p>
                        <div className="flex items-center justify-between border-t border-border pt-3 text-xs font-semibold text-[#030359] dark:text-blue-200">
                          <span>{post.author}</span>
                          <span className="inline-flex items-center gap-1 transition-transform duration-200 group-hover:translate-x-0.5">
                            <span>Read Article</span>
                            <ArrowRightIcon className="size-3.5 text-[#f27c22]" />
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
