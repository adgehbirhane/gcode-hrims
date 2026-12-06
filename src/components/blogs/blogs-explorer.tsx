"use client";

import { motion } from "framer-motion";
import { ArrowRightIcon, CalendarIcon, ClockIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { EASE_ORGANIC, Reveal } from "@/components/shared/motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { BLOG_CATEGORIES, BLOG_POSTS } from "@/data/blogs";
import { cn } from "@/lib/utils";

export function BlogsExplorer() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filteredPosts =
    selectedCategory === "All"
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.category === selectedCategory);

  return (
    <section className="bg-surface py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Category Filter Tabs */}
        <Reveal className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
          <div className="flex flex-wrap items-center gap-2">
            {BLOG_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    "relative border px-3.5 py-1.5 text-xs font-semibold transition-colors",
                    isActive
                      ? "border-primary text-primary-foreground"
                      : "border-border bg-card text-foreground/80 hover:border-primary/40 hover:text-primary",
                  )}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="blogs-category-pill"
                      transition={{ duration: 0.25, ease: EASE_ORGANIC }}
                      className="absolute inset-0 bg-primary"
                    />
                  ) : null}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
          <p className="text-xs font-medium text-muted-foreground">
            Showing {filteredPosts.length}{" "}
            {filteredPosts.length === 1 ? "article" : "articles"}
          </p>
        </Reveal>

        {/* Minimal Editorial Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {filteredPosts.map((post, idx) => (
            <Reveal key={post.slug} delay={idx * 0.05}>
              <Link href={`/blogs/${post.slug}`} className="group block h-full">
                <Card className="flex h-full flex-col overflow-hidden border-border bg-card transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/45 hover:shadow-[var(--elevation-3)]">
                  <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-border bg-surface-container-low">
                    <Image
                      src={post.imageSrc}
                      alt={post.imageAlt}
                      fill
                      className={cn(
                        "transition-transform duration-500 group-hover:scale-[1.03]",
                        post.imageSrc.endsWith(".png")
                          ? "bg-[#f8f7fc] object-contain p-1.5 dark:bg-[#16082f]"
                          : "object-cover",
                      )}
                    />
                  </div>
                  <CardHeader className="space-y-2.5 pb-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge variant="gold">{post.category}</Badge>
                      <span className="inline-flex items-center gap-3 text-[11px] font-medium text-muted-foreground">
                        <span className="inline-flex items-center gap-1">
                          <CalendarIcon className="size-3 text-primary" />
                          {post.publishedAt}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <ClockIcon className="size-3 text-secondary" />
                          {post.readTime}
                        </span>
                      </span>
                    </div>
                    <CardTitle className="text-xl font-bold leading-snug text-foreground transition-colors group-hover:text-primary">
                      {post.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-1 flex-col justify-between gap-5 pt-0">
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between border-t border-border pt-3 text-xs font-semibold text-primary">
                      <span>{post.author}</span>
                      <span className="inline-flex items-center gap-1 transition-transform duration-200 group-hover:translate-x-0.5">
                        <span>Read Article</span>
                        <ArrowRightIcon className="size-3.5 text-secondary" />
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
