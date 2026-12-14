import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CalendarIcon,
  CheckIcon,
  ClockIcon,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { CtaBanner } from "@/components/home/cta-banner";
import { JsonLd } from "@/components/shared/json-ld";
import {
  Reveal,
  ScrollSectionBand,
  StaggerGrid,
  StaggerItem,
} from "@/components/shared/motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import { BLOG_POSTS } from "@/data/blogs";
import { SITE_CONFIG, SITE_URL } from "@/data/site";
import { toIsoDate } from "@/lib/utils";

interface BlogDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((item) => item.slug === slug);
  if (!post) {
    return { title: "Article Not Found" };
  }
  const canonicalPath = `/blogs/${post.slug}`;
  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: "article",
      url: canonicalPath,
      title: post.title,
      description: post.excerpt,
      siteName: SITE_CONFIG.brandName,
      authors: [post.author],
      publishedTime: toIsoDate(post.publishedAt),
      images: [
        {
          url: post.coverImage,
          alt: post.coverAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [post.coverImage],
    },
  };
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((item) => item.slug === slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = BLOG_POSTS.filter(
    (item) => item.slug !== post.slug,
  ).slice(0, 2);

  const articleUrl = `${SITE_URL}/blogs/${post.slug}`;
  const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: post.title,
        description: post.excerpt,
        image: `${SITE_URL}${post.coverImage}`,
        datePublished: toIsoDate(post.publishedAt),
        articleSection: post.category,
        mainEntityOfPage: articleUrl,
        author: { "@type": "Organization", name: post.author },
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { name: "Home", item: SITE_URL },
          { name: "Blogs", item: `${SITE_URL}/blogs` },
          { name: post.title, item: articleUrl },
        ].map((crumb, index) => ({
          "@type": "ListItem",
          position: index + 1,
          ...crumb,
        })),
      },
    ],
  };

  return (
    <>
      <JsonLd data={articleSchema} />
      <section className="relative overflow-hidden bg-institutional-hero pt-28 pb-14 text-white sm:pt-32 lg:pt-36 lg:pb-20">
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal immediate y={12} className="space-y-4">
            <Link
              href="/blogs"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-white/85 transition-colors hover:text-[#f27c22]"
            >
              <ArrowLeftIcon className="size-3.5 text-[#f27c22]" />
              <span>Back to Blogs</span>
            </Link>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Badge
                variant="gold"
                className="border-[#f27c22] bg-[#f27c22] text-[#030359] dark:bg-[#f27c22] dark:text-[#030359]"
              >
                {post.category}
              </Badge>
              <span className="inline-flex items-center gap-1 text-xs text-white/85">
                <CalendarIcon className="size-3.5 text-[#f27c22]" />
                {post.publishedAt}
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-white/85">
                <ClockIcon className="size-3.5 text-[#f27c22]" />
                {post.readTime}
              </span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:leading-tight">
              {post.title}
            </h1>
            <p className="text-base text-white/85 leading-relaxed">
              {post.excerpt}
            </p>
            <p className="text-xs font-semibold tracking-wide text-white/85">
              By {post.author}
            </p>
          </Reveal>
        </div>
      </section>

      <ScrollSectionBand>
        <article className="bg-surface py-12 lg:py-16">
          <div className="mx-auto max-w-4xl space-y-10 px-4 sm:px-6 lg:px-8">
            <Reveal immediate>
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-border bg-surface-container shadow-[var(--elevation-2)]">
                <Image
                  src={post.coverImage}
                  alt={post.coverAlt}
                  fill
                  priority
                  sizes="(max-width: 896px) 100vw, 896px"
                  className="object-cover"
                />
              </div>
            </Reveal>

            <Reveal className="rounded-xl border border-[#030359]/20 bg-surface-container-low p-6 dark:border-blue-300/20">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#030359] dark:text-[#f27c22]">
                Key Takeaways
              </h2>
              <ul className="mt-3 space-y-2.5">
                {post.highlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-foreground"
                  >
                    <CheckIcon className="mt-0.5 size-4 shrink-0 text-[#f27c22]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <div className="space-y-8">
              {post.sections.map((section) => (
                <Reveal key={section.heading} className="space-y-3">
                  <h2 className="text-2xl font-bold tracking-tight text-foreground">
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-base text-muted-foreground leading-relaxed"
                    >
                      {paragraph}
                    </p>
                  ))}
                </Reveal>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-border pt-6">
              <Button asChild variant="outline" size="sm">
                <Link href="/blogs">
                  <ArrowLeftIcon className="size-3.5" />
                  <span>All Articles</span>
                </Link>
              </Button>
              <Button asChild size="sm">
                <Link href="/contact">Request Live Walkthrough</Link>
              </Button>
            </div>

            {relatedPosts.length > 0 ? (
              <section className="border-t border-border pt-10">
                <Reveal>
                  <h2 className="text-lg font-bold tracking-tight text-foreground">
                    Continue Reading
                  </h2>
                </Reveal>
                <StaggerGrid className="mt-4 grid gap-4 sm:grid-cols-2">
                  {relatedPosts.map((related) => (
                    <StaggerItem key={related.slug} interactive>
                      <Link
                        href={`/blogs/${related.slug}`}
                        className="group flex h-full flex-col justify-between rounded-xl border border-border bg-card p-5 transition-colors hover:border-[#030359]/45 dark:hover:border-[#f27c22]/50"
                      >
                        <div className="space-y-2">
                          <Badge variant="gold">{related.category}</Badge>
                          <h3 className="text-base font-bold leading-snug text-foreground group-hover:text-[#030359] dark:group-hover:text-[#f27c22]">
                            {related.title}
                          </h3>
                        </div>
                        <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#030359] dark:text-white">
                          <span>Read Article</span>
                          <ArrowRightIcon className="size-3.5 text-[#f27c22] transition-transform group-hover:translate-x-0.5" />
                        </span>
                      </Link>
                    </StaggerItem>
                  ))}
                </StaggerGrid>
              </section>
            ) : null}
          </div>
        </article>
      </ScrollSectionBand>

      <ScrollSectionBand>
        <CtaBanner />
      </ScrollSectionBand>
    </>
  );
}
