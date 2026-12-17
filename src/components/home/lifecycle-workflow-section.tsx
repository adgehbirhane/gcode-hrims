"use client";

import { ArrowRightIcon, ArrowUpRightIcon } from "lucide-react";

import { LocalizedLink } from "@/components/shared/localized-link";
import { Reveal } from "@/components/shared/motion";
import { SectionHeader } from "@/components/shared/section-header";
import { Button } from "@/components/ui/button";

import { LIFECYCLE_STAGES } from "@/data/lifecycle";
import { useT } from "@/i18n/client";
import { buildDemoContactHref } from "@/lib/demo-link";
import { LIFECYCLE_ICON_MAP } from "@/lib/lifecycle-icons";

export function LifecycleWorkflowSection() {
  const { t } = useT("home");
  const { t: tLifecycle } = useT("lifecycle");

  return (
    <section
      id="lifecycle-workflow"
      aria-label={t("lifecycle.ariaLabel")}
      className="bg-surface py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t("lifecycle.eyebrow")}
          title={t("lifecycle.title")}
          description={t("lifecycle.description", {
            count: LIFECYCLE_STAGES.length,
          })}
        />

        <Reveal delay={0.04} className="mt-5">
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-muted-foreground">
            <span
              aria-hidden="true"
              className="size-2 rounded-full bg-brand-primary"
            />
            <span>{tLifecycle("ui.interactiveHint")}</span>
          </p>
        </Reveal>

        {/* Interactive architectural cards linking to dedicated lifecycle module pages */}
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {LIFECYCLE_STAGES.map((stage) => {
            const Icon = LIFECYCLE_ICON_MAP[stage.iconName];
            const stageTitle = t(`lifecycle.stages.${stage.id}.title`);
            const stagePhase = t(`lifecycle.stages.${stage.id}.phase`);
            const analyticsFocus = t(
              `lifecycle.stages.${stage.id}.analyticsFocus`,
            );
            const items = t(`lifecycle.stages.${stage.id}.items`, {
              returnObjects: true,
            }) as string[];

            return (
              <Reveal
                key={stage.id}
                delay={((stage.step - 1) % 3) * 0.08}
                className="flex"
              >
                <article className="group relative flex flex-1 flex-col border border-border bg-card p-6 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-brand-primary/60 hover:shadow-[var(--elevation-3)] focus-within:border-brand-primary focus-within:ring-2 focus-within:ring-brand-primary/30">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-brand-primary transition-transform duration-300 group-hover:scale-x-100"
                  />
                  <div className="flex items-start gap-3">
                    <span className="flex size-9 shrink-0 items-center justify-center bg-brand-secondary text-brand-primary transition-colors duration-300 group-hover:bg-brand-primary group-hover:text-brand-secondary dark:bg-brand-primary/15 dark:group-hover:bg-brand-primary dark:group-hover:text-brand-secondary">
                      <Icon aria-hidden="true" className="size-4.5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                        {stagePhase}
                      </p>
                      <h3 className="mt-0.5 text-base font-bold leading-snug tracking-tight text-brand-secondary dark:text-white">
                        {stageTitle}
                      </h3>
                    </div>
                    <span
                      aria-hidden="true"
                      className="text-xs font-semibold tabular-nums text-muted-foreground"
                    >
                      {String(stage.step).padStart(2, "0")}
                    </span>
                  </div>

                  <p className="mt-4 text-[13px] leading-relaxed text-muted-foreground lg:min-h-16">
                    {t(`lifecycle.stages.${stage.id}.summary`)}
                  </p>

                  <ul className="mt-4 grid flex-1 grid-cols-2 content-start gap-x-4 gap-y-1.5 border-t border-border pt-4 text-xs leading-snug text-foreground">
                    {(Array.isArray(items) ? items : stage.items).map(
                      (item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-1.5 size-1 shrink-0 bg-brand-primary"
                          />
                          <span>{item}</span>
                        </li>
                      ),
                    )}
                  </ul>

                  <div className="mt-5 flex items-center justify-between gap-2 border-t border-border/80 pt-3.5 text-xs">
                    <span className="truncate font-medium text-muted-foreground">
                      {analyticsFocus}
                    </span>
                    <LocalizedLink
                      href={`/lifecycle/${stage.id}`}
                      aria-label={tLifecycle("ui.exploreStageAria", {
                        title: stageTitle,
                      })}
                      className="inline-flex shrink-0 items-center gap-1 font-semibold text-brand-secondary transition-colors after:absolute after:inset-0 group-hover:text-brand-primary focus-visible:outline-none dark:text-brand-primary"
                    >
                      <span>{tLifecycle("ui.exploreStage")}</span>
                      <ArrowUpRightIcon
                        aria-hidden="true"
                        className="size-3.5 text-brand-primary transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </LocalizedLink>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 sm:flex-row sm:items-center">
          <p className="text-lg font-semibold text-foreground">
            {t("lifecycle.footerPrompt")}
          </p>
          <Button asChild size="lg">
            <LocalizedLink
              href={buildDemoContactHref({
                focus: [t("capabilities.walkthroughInterest")],
              })}
            >
              {t("lifecycle.ctaLabel")}
              <ArrowRightIcon aria-hidden="true" className="size-4" />
            </LocalizedLink>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
