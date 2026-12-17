import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ChevronRightIcon,
  LayersIcon,
  MonitorIcon,
} from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CtaBanner } from "@/components/home/cta-banner";
import { LifecycleModuleWorkbench } from "@/components/lifecycle/lifecycle-module-workbench";
import { LifecycleScreenShowcase } from "@/components/lifecycle/lifecycle-screen-showcase";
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

import { LIFECYCLE_SCREENSHOTS, LIFECYCLE_STAGES } from "@/data/lifecycle";
import { SITE_CONFIG, SITE_URL } from "@/data/site";
import { LOCALE_META, resolveLocale } from "@/i18n/config";
import { localizeHref } from "@/i18n/routing";
import { getT } from "@/i18n/server";
import { buildDemoContactHref } from "@/lib/demo-link";
import { LIFECYCLE_ICON_MAP } from "@/lib/lifecycle-icons";
import { languageAlternates } from "@/lib/metadata";
import { cn } from "@/lib/utils";
import type {
  LifecycleStageFeature,
  LifecycleStageScreenshot,
} from "@/types/hrims";

interface LifecycleDetailPageProps {
  params: Promise<{ lng: string; slug: string }>;
}

interface TranslatedScreenshotCopy {
  title?: string;
}

export function generateStaticParams() {
  return LIFECYCLE_STAGES.map((stage) => ({ slug: stage.id }));
}

export async function generateMetadata({
  params,
}: LifecycleDetailPageProps): Promise<Metadata> {
  const { lng, slug } = await params;
  const locale = resolveLocale(lng);
  const { t: tHome } = await getT("home", { lng: locale });
  const { t: tLifecycle } = await getT("lifecycle", { lng: locale });
  const stage = LIFECYCLE_STAGES.find((item) => item.id === slug);

  if (!stage) {
    return { title: tLifecycle("ui.page.notFoundTitle") };
  }

  const internalPath = `/lifecycle/${stage.id}`;
  const canonicalPath = localizeHref(internalPath, locale);
  const title = tHome(`lifecycle.stages.${stage.id}.title`);
  const summary = tHome(`lifecycle.stages.${stage.id}.summary`);
  const primaryImage = LIFECYCLE_SCREENSHOTS[stage.id]?.[0]?.src;

  return {
    title,
    description: summary,
    alternates: {
      canonical: canonicalPath,
      languages: languageAlternates(internalPath),
    },
    openGraph: {
      type: "article",
      url: canonicalPath,
      locale: LOCALE_META[locale].ogLocale,
      title,
      description: summary,
      siteName: SITE_CONFIG.brandName,
      ...(primaryImage
        ? {
            images: [{ url: primaryImage, alt: title }],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: summary,
      ...(primaryImage ? { images: [primaryImage] } : {}),
    },
  };
}

export default async function LifecycleModulePage({
  params,
}: LifecycleDetailPageProps) {
  const { lng, slug } = await params;
  const locale = resolveLocale(lng);
  const stageIndex = LIFECYCLE_STAGES.findIndex((item) => item.id === slug);

  if (stageIndex < 0) {
    notFound();
  }

  const stage = LIFECYCLE_STAGES[stageIndex];
  // Chronological pager: no wrap-around, so stage 12 never "continues" to stage 1.
  const previousStage = LIFECYCLE_STAGES[stageIndex - 1] ?? null;
  const nextStage = LIFECYCLE_STAGES[stageIndex + 1] ?? null;

  const { t: tHome } = await getT("home", { lng: locale });
  const { t: tLifecycle } = await getT("lifecycle", { lng: locale });

  const StageIcon = LIFECYCLE_ICON_MAP[stage.iconName];
  const stageTitle = tHome(`lifecycle.stages.${stage.id}.title`);
  const stagePhase = tHome(`lifecycle.stages.${stage.id}.phase`);
  const stageSummary = tHome(`lifecycle.stages.${stage.id}.summary`);
  const analyticsFocus = tHome(`lifecycle.stages.${stage.id}.analyticsFocus`);
  const rawItems = tHome(`lifecycle.stages.${stage.id}.items`, {
    returnObjects: true,
  }) as string[];
  const items = Array.isArray(rawItems) ? rawItems : stage.items;

  const overview = tLifecycle(`stages.${stage.id}.overview`);
  const rawWorkflowSteps = tLifecycle(`stages.${stage.id}.workflowSteps`, {
    returnObjects: true,
  }) as string[];
  const workflowSteps = Array.isArray(rawWorkflowSteps) ? rawWorkflowSteps : [];

  const rawCapabilities = tLifecycle(`stages.${stage.id}.capabilities`, {
    returnObjects: true,
  }) as LifecycleStageFeature[];
  const capabilities = Array.isArray(rawCapabilities) ? rawCapabilities : [];

  const rawGovernance = tLifecycle(`stages.${stage.id}.governanceRules`, {
    returnObjects: true,
  }) as string[];
  const governanceRules = Array.isArray(rawGovernance) ? rawGovernance : [];

  const rawRoles = tLifecycle(`stages.${stage.id}.rolesAndApprovals`, {
    returnObjects: true,
  }) as string[];
  const rolesAndApprovals = Array.isArray(rawRoles) ? rawRoles : [];

  const rawOutputs = tLifecycle(`stages.${stage.id}.outputsAndReports`, {
    returnObjects: true,
  }) as string[];
  const outputsAndReports = Array.isArray(rawOutputs) ? rawOutputs : [];

  const baseScreenshots = LIFECYCLE_SCREENSHOTS[stage.id] ?? [];
  const translatedShotList = tLifecycle(`stages.${stage.id}.screenshots`, {
    returnObjects: true,
  }) as TranslatedScreenshotCopy[] | string;
  const localizedShots = Array.isArray(translatedShotList)
    ? translatedShotList
    : [];

  const screenshots: LifecycleStageScreenshot[] = baseScreenshots.map(
    (shot, idx) => ({
      src: shot.src,
      title: localizedShots[idx]?.title || shot.title,
    }),
  );

  const facts = [
    {
      label: tLifecycle("ui.page.factStage"),
      value: `${String(stage.step).padStart(2, "0")} / ${LIFECYCLE_STAGES.length}`,
    },
    {
      label: tLifecycle("ui.page.factComponents"),
      value: String(items.length),
    },
    {
      label: tLifecycle("ui.page.factViews"),
      value: String(screenshots.length),
    },
    { label: tLifecycle("ui.page.factReports"), value: analyticsFocus },
  ];

  const sectionLinks = [
    { href: "#overview", label: tLifecycle("ui.page.navOverview") },
    { href: "#workflow", label: tLifecycle("ui.page.navWorkflow") },
    { href: "#capabilities", label: tLifecycle("ui.page.navCapabilities") },
    { href: "#policies", label: tLifecycle("ui.page.navPolicies") },
    { href: "#roles", label: tLifecycle("ui.page.navRoles") },
  ];

  const pagerEntries = [
    previousStage
      ? { stage: previousStage, direction: "previous" as const }
      : null,
    nextStage ? { stage: nextStage, direction: "next" as const } : null,
  ].filter((entry) => entry !== null);

  const canonicalUrl = `${SITE_URL}${localizeHref(`/lifecycle/${stage.id}`, locale)}`;
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: tLifecycle("ui.page.breadcrumbHome"),
        item: `${SITE_URL}${localizeHref("/", locale)}`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: tLifecycle("ui.page.breadcrumbLifecycle"),
        item: `${SITE_URL}${localizeHref("/#lifecycle-workflow", locale)}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: stageTitle,
        item: canonicalUrl,
      },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      {/* Clean Editorial Navy Header (Aligned with Blog Detail Page) */}
      <section className="relative overflow-hidden bg-institutional-hero pt-28 pb-24 text-white sm:pt-32 sm:pb-28 lg:pt-36 lg:pb-36">
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal immediate y={12} className="space-y-4">
            <nav aria-label={tLifecycle("ui.page.breadcrumbAria")}>
              <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs font-semibold uppercase tracking-wider text-white/85">
                <li>
                  <LocalizedLink
                    href="/"
                    className="transition-colors hover:text-brand-primary"
                  >
                    {tLifecycle("ui.page.breadcrumbHome")}
                  </LocalizedLink>
                </li>
                <li aria-hidden="true">
                  <ChevronRightIcon className="size-3.5 text-brand-primary" />
                </li>
                <li>
                  <LocalizedLink
                    href="/#lifecycle-workflow"
                    className="transition-colors hover:text-brand-primary"
                  >
                    {tLifecycle("ui.page.breadcrumbLifecycle")}
                  </LocalizedLink>
                </li>
                <li aria-hidden="true">
                  <ChevronRightIcon className="size-3.5 text-brand-primary" />
                </li>
                <li aria-current="page" className="text-white">
                  {stageTitle}
                </li>
              </ol>
            </nav>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Badge
                variant="gold"
                className="border-brand-primary bg-brand-primary text-brand-secondary dark:bg-brand-primary dark:text-brand-secondary"
              >
                <StageIcon aria-hidden="true" className="size-3" />
                <span>
                  {tLifecycle("ui.page.moduleBadge", {
                    step: String(stage.step).padStart(2, "0"),
                    total: LIFECYCLE_STAGES.length,
                  })}
                </span>
              </Badge>
              <span className="inline-flex items-center gap-1 text-xs text-white/85">
                <LayersIcon className="size-3.5 text-brand-primary" />
                {stagePhase}
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-white/85 tabular-nums">
                <MonitorIcon className="size-3.5 text-brand-primary" />
                {tLifecycle("ui.page.screensAvailable", {
                  count: screenshots.length,
                })}
              </span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:leading-tight">
              {stageTitle}
            </h1>
            <p className="text-base leading-relaxed text-white/85">
              {stageSummary}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Single-Column Editorial Body Matching Blog Detail Proportions */}
      <ScrollSectionBand>
        <article className="bg-surface pb-12 lg:pb-16">
          <div className="mx-auto max-w-4xl space-y-10 px-4 sm:px-6 lg:px-8">
            {/* Auto-Sliding Module Screen Showcase Overlapping Hero Boundary */}
            <Reveal
              immediate
              className="relative z-10 -mt-14 sm:-mt-20 lg:-mt-24"
            >
              <LifecycleScreenShowcase
                stageTitle={stageTitle}
                screenshots={screenshots}
                labels={{
                  galleryHeading: tLifecycle("ui.page.galleryHeading"),
                  inspectFullscreen: tLifecycle("ui.page.inspectFullscreen"),
                  closeFullscreen: tLifecycle("ui.page.closeFullscreen"),
                  prevScreen: tLifecycle("ui.page.prevScreen"),
                  nextScreen: tLifecycle("ui.page.nextScreen"),
                }}
              />
            </Reveal>

            {/* At-a-glance facts */}
            <Reveal>
              <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-4">
                {facts.map((fact) => (
                  <div key={fact.label} className="bg-card p-4">
                    <dt className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                      {fact.label}
                    </dt>
                    <dd className="mt-1 text-base font-bold leading-snug text-foreground tabular-nums">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            {/* In-page navigation */}
            <nav
              aria-label={tLifecycle("ui.page.onThisPage")}
              className="flex flex-wrap items-center gap-2"
            >
              <span className="mr-1 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                {tLifecycle("ui.page.onThisPage")}
              </span>
              {sectionLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-brand-secondary/50 hover:text-brand-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:hover:border-brand-primary/50"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Operational Overview, Process Flow, Capabilities, Policies & Outputs */}
            <LifecycleModuleWorkbench
              overview={overview}
              workflowSteps={workflowSteps}
              capabilities={capabilities}
              governanceRules={governanceRules}
              rolesAndApprovals={rolesAndApprovals}
              outputsAndReports={outputsAndReports}
              items={items}
            />

            {/* Bottom Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6">
              <Button asChild variant="outline" size="sm">
                <LocalizedLink href="/#lifecycle-workflow">
                  <ArrowLeftIcon className="size-3.5" />
                  <span>{tLifecycle("ui.page.backToAll")}</span>
                </LocalizedLink>
              </Button>
              <Button asChild size="sm">
                <LocalizedLink
                  href={buildDemoContactHref({ focus: [stageTitle] })}
                >
                  <span>
                    {tLifecycle("ui.page.demoCta", { title: stageTitle })}
                  </span>
                  <ArrowRightIcon className="size-3.5" />
                </LocalizedLink>
              </Button>
            </div>

            {/* Previous / next stage pager */}
            <nav
              aria-label={tLifecycle("ui.page.continueExploring")}
              className="border-t border-border pt-8"
            >
              <StaggerGrid className="grid gap-4 sm:grid-cols-2">
                {pagerEntries.map(({ stage: target, direction }) => {
                  const isNext = direction === "next";
                  const targetTitle = tHome(
                    `lifecycle.stages.${target.id}.title`,
                  );
                  return (
                    <StaggerItem
                      key={target.id}
                      interactive
                      className={cn(
                        isNext && !previousStage && "sm:col-start-2",
                      )}
                    >
                      <LocalizedLink
                        href={`/lifecycle/${target.id}`}
                        className={cn(
                          "group flex h-full flex-col gap-2 rounded-xl border border-border bg-card p-5 transition-colors hover:border-brand-secondary/45 dark:hover:border-brand-primary/50",
                          isNext ? "items-end text-right" : "items-start",
                        )}
                      >
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                          {isNext ? null : (
                            <ArrowLeftIcon
                              aria-hidden="true"
                              className="size-3.5 text-brand-primary transition-transform group-hover:-translate-x-0.5"
                            />
                          )}
                          {tLifecycle(
                            isNext ? "ui.page.nextStage" : "ui.page.prevStage",
                          )}
                          {isNext ? (
                            <ArrowRightIcon
                              aria-hidden="true"
                              className="size-3.5 text-brand-primary transition-transform group-hover:translate-x-0.5"
                            />
                          ) : null}
                        </span>
                        <Badge variant="gold">
                          {tLifecycle("ui.page.moduleBadge", {
                            step: String(target.step).padStart(2, "0"),
                            total: LIFECYCLE_STAGES.length,
                          })}
                        </Badge>
                        <span className="text-base font-bold leading-snug text-foreground group-hover:text-brand-ink">
                          {targetTitle}
                        </span>
                      </LocalizedLink>
                    </StaggerItem>
                  );
                })}
              </StaggerGrid>
            </nav>
          </div>
        </article>
      </ScrollSectionBand>

      <ScrollSectionBand>
        <CtaBanner />
      </ScrollSectionBand>
    </>
  );
}
