"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRightIcon, CheckCircle2Icon } from "lucide-react";
import { useState } from "react";

import { LocalizedLink } from "@/components/shared/localized-link";
import { EASE_ORGANIC, Reveal } from "@/components/shared/motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import { PRICING_TIERS } from "@/data/company";
import { useT } from "@/i18n/client";
import { buildDemoContactHref } from "@/lib/demo-link";
import { cn } from "@/lib/utils";

const HEADCOUNT_BAND_IDS = [
  "under-500",
  "500-2500",
  "2500-5000",
  "5000-plus",
] as const;

type AddOnId = "payroll" | "biometrics" | "isolation";

const ADD_ON_IDS: readonly AddOnId[] = ["payroll", "biometrics", "isolation"];

const DEFAULT_ADD_ONS: AddOnId[] = ["payroll", "biometrics"];

export function PricingEstimator() {
  const { t } = useT("pages");
  const [headcount, setHeadcount] = useState<string>("500-2500");
  const [hosting, setHosting] = useState<"cloud" | "on-premise">("on-premise");
  const [selectedAddOns, setSelectedAddOns] =
    useState<AddOnId[]>(DEFAULT_ADD_ONS);

  function toggleAddOn(id: AddOnId) {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }

  const headcountLabel = t(`pricing.estimator.headcountBands.${headcount}`);

  const requiresEnterprise =
    headcount === "5000-plus" || selectedAddOns.includes("isolation");
  const requiresPro =
    selectedAddOns.includes("payroll") || selectedAddOns.includes("biometrics");

  const recommendedPlanId = requiresEnterprise
    ? "enterprise"
    : headcount === "under-500" && !requiresPro
      ? "core"
      : "pro";

  const recommendedPlanName = t(`pricing.tiers.${recommendedPlanId}.name`);

  const selectedAddOnLabels = selectedAddOns.map((id) =>
    t(`pricing.estimator.addOns.${id}`),
  );

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
      {/* Minimal 3-Column Edition Comparison */}
      <div className="grid gap-6 lg:grid-cols-3">
        {PRICING_TIERS.map((tier, index) => {
          const isMatch = tier.id === recommendedPlanId;
          const tierName = t(`pricing.tiers.${tier.id}.name`);
          const tierFeatures = t(`pricing.tiers.${tier.id}.features`, {
            returnObjects: true,
          }) as string[];
          const hostingSummary =
            tier.id === "enterprise"
              ? t("pricing.estimator.hostingSovereign")
              : hosting === "on-premise"
                ? t("pricing.estimator.hostingHybrid")
                : t("pricing.estimator.hostingCloud");
          return (
            <Reveal key={tier.id} delay={index * 0.08} className="h-full">
              <div
                className={cn(
                  "flex h-full flex-col overflow-hidden rounded-xl border bg-card shadow-[var(--elevation-1)] transition-transform duration-200 hover:-translate-y-1",
                  isMatch
                    ? "border-2 border-brand-primary shadow-[var(--elevation-3)]"
                    : "border-border",
                )}
              >
                {/* Plan Header */}
                <div className="border-b border-border p-6">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-2xl font-bold text-foreground">
                      {tierName}
                    </h2>
                    {isMatch ? (
                      <Badge variant="gold">
                        {t("pricing.estimator.bestFitBadge")}
                      </Badge>
                    ) : null}
                  </div>
                  <p className="mt-2 text-lg font-bold text-brand-secondary dark:text-white">
                    {t(`pricing.tiers.${tier.id}.scopeLabel`)}
                  </p>
                  <p className="mt-1 text-xs font-medium text-muted-foreground">
                    {t("pricing.estimator.quotePrefix")} · {hostingSummary}
                  </p>

                  <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                    {t(`pricing.tiers.${tier.id}.tagline`)}
                  </p>

                  <Button
                    asChild
                    variant={isMatch ? "default" : "outline"}
                    className="mt-5 w-full"
                  >
                    <LocalizedLink
                      href={buildDemoContactHref({
                        mode: "quote",
                        focus: [
                          t("pricing.estimator.planSuffix", { name: tierName }),
                          headcountLabel,
                        ],
                      })}
                    >
                      {t(`pricing.tiers.${tier.id}.ctaLabel`)}
                      <ArrowRightIcon className="size-4" />
                    </LocalizedLink>
                  </Button>
                </div>

                {/* Concise Key Deliverables */}
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-brand-ink">
                    {t(`pricing.tiers.${tier.id}.includesHeader`)}
                  </p>
                  <ul className="mt-4 space-y-2.5 text-sm text-foreground">
                    {(Array.isArray(tierFeatures)
                      ? tierFeatures
                      : tier.features
                    ).map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <CheckCircle2Icon className="mt-0.5 size-4 shrink-0 text-brand-primary" />
                        <span className="leading-snug">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>

      {/* Compact Plan Recommender */}
      <Reveal className="mt-12 rounded-2xl border border-border bg-surface-container p-6 shadow-[var(--elevation-1)] sm:p-8">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
          <div className="space-y-4 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-ink">
                {t("pricing.estimator.recommenderEyebrow")}
              </p>
              <button
                type="button"
                onClick={() => {
                  setHeadcount("500-2500");
                  setHosting("on-premise");
                  setSelectedAddOns(DEFAULT_ADD_ONS);
                }}
                className="text-xs font-semibold text-muted-foreground underline-offset-4 transition-colors hover:text-brand-ink hover:underline"
              >
                {t("pricing.estimator.resetDefaults")}
              </button>
            </div>
            <h2 className="text-2xl font-bold text-foreground">
              {t("pricing.estimator.recommenderTitle")}
            </h2>

            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {t("pricing.estimator.headcountLabel")}
              </p>
              <div className="flex flex-wrap gap-2">
                {HEADCOUNT_BAND_IDS.map((bandId) => {
                  const isActive = headcount === bandId;
                  return (
                    <button
                      key={bandId}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setHeadcount(bandId)}
                      className={cn(
                        "relative overflow-hidden rounded-lg border px-4 py-2 text-xs font-semibold transition-colors active:scale-[0.98]",
                        isActive
                          ? "border-brand-secondary/35 text-brand-secondary dark:border-brand-primary/50 dark:text-white"
                          : "border-border bg-card text-foreground hover:border-brand-secondary/40 hover:text-brand-ink",
                      )}
                    >
                      {isActive ? (
                        <>
                          <motion.span
                            layoutId="pricing-headcount-bg"
                            transition={{ duration: 0.25, ease: EASE_ORGANIC }}
                            className="absolute inset-0 bg-brand-secondary/[0.08] dark:bg-white/10"
                          />
                          <motion.span
                            layoutId="pricing-headcount-line"
                            transition={{ duration: 0.25, ease: EASE_ORGANIC }}
                            className="absolute inset-x-0 bottom-0 h-[2px] bg-brand-primary"
                          />
                        </>
                      ) : null}
                      <span className="relative z-10">
                        {t(`pricing.estimator.headcountBands.${bandId}`)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {t("pricing.estimator.hostingLabel")}
                </p>
                <div className="flex flex-wrap gap-2">
                  {(["cloud", "on-premise"] as const).map((optionId) => {
                    const isActive = hosting === optionId;
                    return (
                      <button
                        key={optionId}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => setHosting(optionId)}
                        className={cn(
                          "relative overflow-hidden rounded-lg border px-4 py-2 text-xs font-semibold transition-colors active:scale-[0.98]",
                          isActive
                            ? "border-brand-secondary/35 text-brand-secondary dark:border-brand-primary/50 dark:text-white"
                            : "border-border bg-card text-foreground hover:border-brand-secondary/40 hover:text-brand-ink",
                        )}
                      >
                        {isActive ? (
                          <>
                            <motion.span
                              layoutId="pricing-hosting-bg"
                              transition={{
                                duration: 0.25,
                                ease: EASE_ORGANIC,
                              }}
                              className="absolute inset-0 bg-brand-secondary/[0.08] dark:bg-white/10"
                            />
                            <motion.span
                              layoutId="pricing-hosting-line"
                              transition={{
                                duration: 0.25,
                                ease: EASE_ORGANIC,
                              }}
                              className="absolute inset-x-0 bottom-0 h-[2px] bg-brand-primary"
                            />
                          </>
                        ) : null}
                        <span className="relative z-10">
                          {t(`pricing.estimator.hostingOptions.${optionId}`)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {t("pricing.estimator.optionalModulesLabel")}
                </p>
                <div className="flex flex-wrap gap-2">
                  {ADD_ON_IDS.map((addonId) => {
                    const active = selectedAddOns.includes(addonId);
                    return (
                      <motion.button
                        key={addonId}
                        type="button"
                        whileTap={{ scale: 0.98 }}
                        aria-pressed={active}
                        onClick={() => toggleAddOn(addonId)}
                        className={cn(
                          "rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors",
                          active
                            ? "border-brand-secondary border-b-2 border-b-brand-primary bg-brand-secondary/[0.08] font-semibold text-brand-secondary dark:border-brand-primary dark:bg-brand-primary/20 dark:text-white"
                            : "border-border bg-card text-muted-foreground hover:border-brand-secondary/40 hover:text-foreground",
                        )}
                      >
                        {active ? "✓ " : "+ "}
                        {t(`pricing.estimator.addOns.${addonId}`)}
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-border border-t-4 border-t-brand-primary bg-card p-6 lg:col-span-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${headcount}-${hosting}-${selectedAddOns.length}`}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: EASE_ORGANIC }}
              >
                <Badge variant="gold">
                  {t("pricing.estimator.recommendedBadge", {
                    name: recommendedPlanName,
                  })}
                </Badge>
                <p className="mt-3 text-xl font-bold text-foreground">
                  {headcountLabel}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {hosting === "on-premise"
                    ? t("pricing.estimator.hostingSummaryOnPrem")
                    : t("pricing.estimator.hostingSummaryCloud")}
                </p>
                <p className="mt-3 text-xs font-semibold text-foreground">
                  {t("pricing.estimator.selectedModules", {
                    count: selectedAddOns.length,
                  })}
                </p>
                {selectedAddOnLabels.length > 0 ? (
                  <ul className="mt-2 space-y-1 text-[11px] text-muted-foreground">
                    {selectedAddOnLabels.map((addonLabel) => (
                      <li
                        key={addonLabel}
                        className="flex items-center gap-1.5"
                      >
                        <CheckCircle2Icon className="size-3 shrink-0 text-brand-primary" />
                        <span>{addonLabel}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </motion.div>
            </AnimatePresence>

            <Button asChild className="mt-5 w-full">
              <LocalizedLink
                href={buildDemoContactHref({
                  mode: "quote",
                  focus: [
                    t("pricing.estimator.planSuffix", {
                      name: recommendedPlanName,
                    }),
                    headcountLabel,
                    hosting === "on-premise"
                      ? t("pricing.estimator.hostingTagOnPrem")
                      : t("pricing.estimator.hostingTagCloud"),
                    ...selectedAddOnLabels,
                  ],
                })}
              >
                {t("pricing.estimator.requestCustomQuote")}
                <ArrowRightIcon className="size-4" />
              </LocalizedLink>
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
