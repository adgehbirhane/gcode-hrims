import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CalendarIcon,
  CheckIcon,
  ClockIcon,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { CtaBanner } from "@/components/home/cta-banner";
import { JsonLd } from "@/components/shared/json-ld";
import { LocalizedLink } from "@/components/shared/localized-link";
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
import { LOCALE_META, resolveLocale } from "@/i18n/config";
import { localizeHref } from "@/i18n/routing";
import { getT } from "@/i18n/server";
import { languageAlternates } from "@/lib/metadata";
import { toIsoDate } from "@/lib/utils";
import type { BlogArticleSection } from "@/types/hrims";

interface BlogDetailPageProps {
  params: Promise<{ lng: string; slug: string }>;
}

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogDetailPageProps): Promise<Metadata> {
  const { lng, slug } = await params;
  const locale = resolveLocale(lng);
  const { t } = await getT("blogs", { lng: locale });
  const post = BLOG_POSTS.find((item) => item.slug === slug);

  if (!post) {
    return { title: t("meta.notFoundTitle") };
  }

  const internalPath = `/blogs/${post.slug}`;
  const canonicalPath = localizeHref(internalPath, locale);
  const title = t(`posts.${post.slug}.title`);
  const excerpt = t(`posts.${post.slug}.excerpt`);
  const coverAlt = t(`posts.${post.slug}.coverAlt`);

  return {
    title,
    description: excerpt,
    alternates: {
      canonical: canonicalPath,
      languages: languageAlternates(internalPath),
    },
    openGraph: {
      type: "article",
      url: canonicalPath,
      locale: LOCALE_META[locale].ogLocale,
      title,
      description: excerpt,
      siteName: SITE_CONFIG.brandName,
      authors: [post.author],
      publishedTime: toIsoDate(post.publishedAt),
      images: [
        {
          url: post.coverImage,
          alt: coverAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: excerpt,
      images: [post.coverImage],
    },
  };
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { lng, slug } = await params;
  const locale = resolveLocale(lng);
  const post = BLOG_POSTS.find((item) => item.slug === slug);

  if (!post) {
    notFound();
  }

  const { t } = await getT("blogs", { lng: locale });
  const relatedPosts = BLOG_POSTS.filter(
    (item) => item.slug !== post.slug,
  ).slice(0, 2);

  const localizedTitle = t(`posts.${post.slug}.title`);
  const localizedExcerpt = t(`posts.${post.slug}.excerpt`);
  const localizedCategory = t(`posts.${post.slug}.categoryLabel`);
  const localizedCoverAlt = t(`posts.${post.slug}.coverAlt`);
  const localizedPublishedAt = t(`posts.${post.slug}.publishedAt`);
  const localizedReadTime = t(`posts.${post.slug}.readTime`);
  const localizedAuthor = t(`posts.${post.slug}.author`);
  const localizedHighlights = t(`posts.${post.slug}.highlights`, {
    returnObjects: true,
  }) as string[];
  const localizedSections = t(`posts.${post.slug}.sections`, {
    returnObjects: true,
  }) as BlogArticleSection[];

  const articleUrl = `${SITE_URL}${localizeHref(`/blogs/${post.slug}`, locale)}`;
  const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: localizedTitle,
        description: localizedExcerpt,
        image: `${SITE_URL}${post.coverImage}`,
        datePublished: toIsoDate(post.publishedAt),
        inLanguage: locale,
        articleSection: localizedCategory,
        mainEntityOfPage: articleUrl,
        author: { "@type": "Organization", name: localizedAuthor },
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            name: t("detail.breadcrumbHome"),
            item: `${SITE_URL}${localizeHref("/", locale)}`,
          },
          {
            name: t("detail.breadcrumbBlogs"),
            item: `${SITE_URL}${localizeHref("/blogs", locale)}`,
          },
          { name: localizedTitle, item: articleUrl },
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
            <LocalizedLink
              href="/blogs"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-white/85 transition-colors hover:text-brand-primary"
            >
              <ArrowLeftIcon className="size-3.5 text-brand-primary" />
              <span>{t("detail.backToBlogs")}</span>
            </LocalizedLink>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Badge
                variant="gold"
                className="border-brand-primary bg-brand-primary text-brand-secondary dark:bg-brand-primary dark:text-brand-secondary"
              >
                {localizedCategory}
              </Badge>
              <span className="inline-flex items-center gap-1 text-xs text-white/85">
                <CalendarIcon className="size-3.5 text-brand-primary" />
                {localizedPublishedAt}
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-white/85">
                <ClockIcon className="size-3.5 text-brand-primary" />
                {localizedReadTime}
              </span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:leading-tight">
              {localizedTitle}
            </h1>
            <p className="text-base text-white/85 leading-relaxed">
              {localizedExcerpt}
            </p>
            <p className="text-xs font-semibold tracking-wide text-white/85">
              {t("detail.byAuthor", { author: localizedAuthor })}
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
                  alt={localizedCoverAlt}
                  fill
                  priority
                  sizes="(max-width: 896px) 100vw, 896px"
                  className="object-cover"
                />
              </div>
            </Reveal>

            <Reveal className="rounded-xl border border-brand-secondary/20 bg-surface-container-low p-6 dark:border-blue-300/20">
              <h2 className="text-xs font-bold uppercase tracking-wider text-brand-ink">
                {t("detail.keyTakeaways")}
              </h2>
              <ul className="mt-3 space-y-2.5">
                {(Array.isArray(localizedHighlights)
                  ? localizedHighlights
                  : []
                ).map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-foreground"
                  >
                    <CheckIcon className="mt-0.5 size-4 shrink-0 text-brand-primary" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <div className="space-y-8">
              {(Array.isArray(localizedSections) ? localizedSections : []).map(
                (section) => (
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
                ),
              )}
            </div>

            <div className="flex items-center justify-between border-t border-border pt-6">
              <Button asChild variant="outline" size="sm">
                <LocalizedLink href="/blogs">
                  <ArrowLeftIcon className="size-3.5" />
                  <span>{t("detail.allArticles")}</span>
                </LocalizedLink>
              </Button>
              <Button asChild size="sm">
                <LocalizedLink href="/contact">
                  {t("detail.requestWalkthrough")}
                </LocalizedLink>
              </Button>
            </div>

            {relatedPosts.length > 0 ? (
              <section className="border-t border-border pt-10">
                <Reveal>
                  <h2 className="text-lg font-bold tracking-tight text-foreground">
                    {t("detail.continueReading")}
                  </h2>
                </Reveal>
                <StaggerGrid className="mt-4 grid gap-4 sm:grid-cols-2">
                  {relatedPosts.map((related) => (
                    <StaggerItem key={related.slug} interactive>
                      <LocalizedLink
                        href={`/blogs/${related.slug}`}
                        className="group flex h-full flex-col justify-between rounded-xl border border-border bg-card p-5 transition-colors hover:border-brand-secondary/45 dark:hover:border-brand-primary/50"
                      >
                        <div className="space-y-2">
                          <Badge variant="gold">
                            {t(`posts.${related.slug}.categoryLabel`)}
                          </Badge>
                          <h3 className="text-base font-bold leading-snug text-foreground group-hover:text-brand-ink">
                            {t(`posts.${related.slug}.title`)}
                          </h3>
                        </div>
                        <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-secondary dark:text-white">
                          <span>{t("detail.readArticle")}</span>
                          <ArrowRightIcon className="size-3.5 text-brand-primary transition-transform group-hover:translate-x-0.5" />
                        </span>
                      </LocalizedLink>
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
