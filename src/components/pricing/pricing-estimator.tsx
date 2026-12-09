"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRightIcon, CheckCircle2Icon } from "lucide-react";
import { useState } from "react";

import { useDemoModal } from "@/components/shared/demo-modal-provider";
import { EASE_ORGANIC, Reveal } from "@/components/shared/motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import { PRICING_TIERS } from "@/data/company";
import { cn } from "@/lib/utils";

const HEADCOUNT_BANDS = [
  { id: "under-500", label: "Under 500 Staff" },
  { id: "500-2500", label: "500 – 2,500 Staff" },
  { id: "2500-5000", label: "2,500 – 5,000 Staff" },
  { id: "5000-plus", label: "5,000+ & Multi-Tier" },
] as const;

const ADD_ONS = [
  { id: "payroll", label: "Automated Payroll & Statutory Tax" },
  { id: "biometrics", label: "Biometric Face & Gate Attendance" },
  { id: "isolation", label: "Multi-Campus & Regional Isolation" },
] as const;

const COMPARISON_MATRIX: {
  capability: string;
  core: string;
  pro: string;
  enterprise: string;
}[] = [
  {
    capability: "Active Workforce Scope",
    core: "Up to 500",
    pro: "500 – 5,000",
    enterprise: "5,000+ & Multi-Tier",
  },
  {
    capability: "Staff Dossiers, Org Hierarchy & ID Studio",
    core: "Included",
    pro: "Included",
    enterprise: "Included",
  },
  {
    capability: "Leave & Digital Approval Workflows",
    core: "Included",
    pro: "Included",
    enterprise: "Custom Multi-Tier",
  },
  {
    capability: "Public Careers Portal & Merit Screening",
    core: "—",
    pro: "Included",
    enterprise: "Included",
  },
  {
    capability: "Biometric & Facial Attendance Sync",
    core: "—",
    pro: "Included",
    enterprise: "Multi-Campus Sync",
  },
  {
    capability: "Automated Payroll, Tax & Ledgers",
    core: "—",
    pro: "Included",
    enterprise: "Included + Custom",
  },
  {
    capability: "4 Languages (EN/AM/OM/TI) & Dual Calendars",
    core: "Included",
    pro: "Included",
    enterprise: "Included",
  },
  {
    capability: "Regional / Zonal / Campus Data Isolation",
    core: "Single Org",
    pro: "Branch Scoped",
    enterprise: "Strict Jurisdictional",
  },
  {
    capability: "Deployment & Support SLA",
    core: "Cloud / Local",
    pro: "On-Prem / Cloud",
    enterprise: "Sovereign + 24/7 SLA",
  },
];

export function PricingEstimator() {
  const { openDemoModal } = useDemoModal();
  const [headcount, setHeadcount] = useState<string>("500-2500");
  const [hosting, setHosting] = useState<"cloud" | "on-premise">("on-premise");
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([
    "Automated Payroll & Statutory Tax",
    "Biometric Face & Gate Attendance",
  ]);

  function toggleAddOn(label: string) {
    setSelectedAddOns((prev) =>
      prev.includes(label)
        ? prev.filter((item) => item !== label)
        : [...prev, label],
    );
  }

  const headcountLabel =
    HEADCOUNT_BANDS.find((b) => b.id === headcount)?.label ??
    "500 – 2,500 Staff";

  const requiresEnterprise =
    headcount === "5000-plus" ||
    selectedAddOns.includes("Multi-Campus & Regional Isolation");
  const requiresPro =
    selectedAddOns.includes("Automated Payroll & Statutory Tax") ||
    selectedAddOns.includes("Biometric Face & Gate Attendance");

  const recommendedPlanId = requiresEnterprise
    ? "enterprise"
    : headcount === "under-500" && !requiresPro
      ? "core"
      : "pro";

  const recommendedPlanName =
    PRICING_TIERS.find((t) => t.id === recommendedPlanId)?.name ?? "Pro";

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
      {/* Minimal 3-Column Edition Comparison */}
      <div className="grid gap-6 lg:grid-cols-3">
        {PRICING_TIERS.map((tier) => {
          const isMatch = tier.id === recommendedPlanId;
          const hostingSummary =
            tier.id === "enterprise"
              ? "On-Premise or Sovereign Cloud"
              : hosting === "on-premise"
                ? "On-Premise or Managed Cloud"
                : "Managed Cloud";
          return (
            <div
              key={tier.id}
              className={cn(
                "flex h-full flex-col border bg-card shadow-[var(--elevation-1)] transition-transform duration-200 hover:-translate-y-1",
                isMatch
                  ? "border-2 border-[#f27c22] shadow-brand-edge"
                  : "border-border",
              )}
            >
              {/* Plan Header */}
              <div className="border-b border-border p-6">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-2xl font-bold text-foreground">
                    {tier.name}
                  </h2>
                  {isMatch ? <Badge variant="gold">Best Fit</Badge> : null}
                </div>
                <p className="mt-2 text-lg font-bold text-[#030359] dark:text-blue-200">
                  {tier.scopeLabel}
                </p>
                <p className="mt-1 text-xs font-medium text-muted-foreground">
                  Custom Institutional Quote · {hostingSummary}
                </p>

                <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                  {tier.tagline}
                </p>

                <Button
                  type="button"
                  variant={isMatch ? "default" : "outline"}
                  className="mt-5 w-full"
                  onClick={() =>
                    openDemoModal([`${tier.name} Plan`, headcountLabel])
                  }
                >
                  {tier.ctaLabel}
                  <ArrowRightIcon className="size-4" />
                </Button>
              </div>

              {/* Concise Key Deliverables */}
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-bold uppercase tracking-wider text-[#030359] dark:text-[#fdba74]">
                  {tier.includesHeader}
                </p>
                <ul className="mt-4 space-y-2.5 text-sm text-foreground">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <CheckCircle2Icon className="mt-0.5 size-4 shrink-0 text-[#f27c22]" />
                      <span className="leading-snug">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>

      {/* Compact Plan Recommender */}
      <Reveal className="mt-12 border border-border bg-surface-container p-6 shadow-[var(--elevation-1)] sm:p-8">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
          <div className="space-y-4 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-bold uppercase tracking-widest text-[#030359] dark:text-[#fdba74]">
                Plan Recommender
              </p>
              <button
                type="button"
                onClick={() => {
                  setHeadcount("500-2500");
                  setHosting("on-premise");
                  setSelectedAddOns([
                    "Automated Payroll & Statutory Tax",
                    "Biometric Face & Gate Attendance",
                  ]);
                }}
                className="text-xs font-semibold text-muted-foreground underline-offset-4 transition-colors hover:text-[#030359] hover:underline dark:hover:text-[#fdba74]"
              >
                Reset defaults
              </button>
            </div>
            <h2 className="text-2xl font-bold text-foreground">
              Match your workforce size, hosting &amp; modules
            </h2>

            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Workforce Headcount
              </p>
              <div className="flex flex-wrap gap-2">
                {HEADCOUNT_BANDS.map((band) => {
                  const isActive = headcount === band.id;
                  return (
                    <button
                      key={band.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setHeadcount(band.id)}
                      className={cn(
                        "relative border px-4 py-2 text-xs font-semibold transition-colors active:scale-[0.98]",
                        isActive
                          ? "border-[#030359]/35 text-[#030359] dark:border-[#f27c22]/50 dark:text-white"
                          : "border-border bg-card text-foreground hover:border-[#030359]/40 hover:text-[#030359] dark:hover:text-[#fdba74]",
                      )}
                    >
                      {isActive ? (
                        <>
                          <motion.span
                            layoutId="pricing-headcount-bg"
                            transition={{ duration: 0.25, ease: EASE_ORGANIC }}
                            className="absolute inset-0 bg-[#030359]/[0.08] dark:bg-blue-400/20"
                          />
                          <motion.span
                            layoutId="pricing-headcount-line"
                            transition={{ duration: 0.25, ease: EASE_ORGANIC }}
                            className="absolute inset-x-0 bottom-0 h-[2px] bg-[#f27c22]"
                          />
                        </>
                      ) : null}
                      <span className="relative z-10">{band.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Hosting Environment
                </p>
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      { id: "cloud", label: "Managed Cloud" },
                      { id: "on-premise", label: "On-Premise Sovereign" },
                    ] as const
                  ).map((option) => {
                    const isActive = hosting === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => setHosting(option.id)}
                        className={cn(
                          "relative border px-4 py-2 text-xs font-semibold transition-colors active:scale-[0.98]",
                          isActive
                            ? "border-[#030359]/35 text-[#030359] dark:border-[#f27c22]/50 dark:text-white"
                            : "border-border bg-card text-foreground hover:border-[#030359]/40 hover:text-[#030359] dark:hover:text-[#fdba74]",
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
                              className="absolute inset-0 bg-[#030359]/[0.08] dark:bg-blue-400/20"
                            />
                            <motion.span
                              layoutId="pricing-hosting-line"
                              transition={{
                                duration: 0.25,
                                ease: EASE_ORGANIC,
                              }}
                              className="absolute inset-x-0 bottom-0 h-[2px] bg-[#f27c22]"
                            />
                          </>
                        ) : null}
                        <span className="relative z-10">{option.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Optional Modules
                </p>
                <div className="flex flex-wrap gap-2">
                  {ADD_ONS.map((addon) => {
                    const active = selectedAddOns.includes(addon.label);
                    return (
                      <motion.button
                        key={addon.id}
                        type="button"
                        whileTap={{ scale: 0.98 }}
                        aria-pressed={active}
                        onClick={() => toggleAddOn(addon.label)}
                        className={cn(
                          "border px-3 py-1.5 text-xs font-medium transition-colors",
                          active
                            ? "border-[#030359] border-b-2 border-b-[#f27c22] bg-[#030359]/[0.08] font-semibold text-[#030359] dark:border-[#f27c22] dark:bg-[#f27c22]/20 dark:text-white"
                            : "border-border bg-card text-muted-foreground hover:border-[#030359]/40 hover:text-foreground",
                        )}
                      >
                        {active ? "✓ " : "+ "}
                        {addon.label}
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="border border-border bg-card p-6 shadow-brand-edge lg:col-span-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${headcount}-${hosting}-${selectedAddOns.length}`}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: EASE_ORGANIC }}
              >
                <Badge variant="gold">Recommended: {recommendedPlanName}</Badge>
                <p className="mt-3 text-xl font-bold text-foreground">
                  {headcountLabel}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {hosting === "on-premise"
                    ? "On-Premise Sovereign Deployment"
                    : "High-Availability Managed Cloud"}
                </p>
                <p className="mt-3 text-xs font-semibold text-foreground">
                  {selectedAddOns.length} module
                  {selectedAddOns.length === 1 ? "" : "s"} selected
                </p>
                {selectedAddOns.length > 0 ? (
                  <ul className="mt-2 space-y-1 text-[11px] text-muted-foreground">
                    {selectedAddOns.map((addon) => (
                      <li key={addon} className="flex items-center gap-1.5">
                        <CheckCircle2Icon className="size-3 shrink-0 text-[#f27c22]" />
                        <span>{addon}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </motion.div>
            </AnimatePresence>

            <Button
              type="button"
              className="mt-5 w-full"
              onClick={() =>
                openDemoModal([
                  `${recommendedPlanName} Plan`,
                  headcountLabel,
                  hosting === "on-premise" ? "On-Premise" : "Managed Cloud",
                  ...selectedAddOns,
                ])
              }
            >
              Request Custom Quote
              <ArrowRightIcon className="size-4" />
            </Button>
          </div>
        </div>
      </Reveal>

      {/* Side-by-Side Edition Feature Matrix */}
      <Reveal className="mt-12 border border-border bg-card shadow-[var(--elevation-1)]">
        <div className="border-b border-border px-6 py-5">
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#030359] dark:text-[#fdba74]">
            Detailed Specification
          </p>
          <h2 className="mt-1 text-xl font-bold tracking-tight text-foreground sm:text-2xl">
            Compare Editions Side by Side
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-surface-container-low text-xs font-bold uppercase tracking-wider text-muted-foreground">
                <th className="px-6 py-3.5">Capability</th>
                <th className="px-6 py-3.5">Core</th>
                <th className="px-6 py-3.5 text-[#d15f0c] dark:text-[#fdba74]">
                  Pro
                </th>
                <th className="px-6 py-3.5 text-[#030359] dark:text-blue-200">
                  Enterprise Sovereign
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {COMPARISON_MATRIX.map((row) => (
                <tr
                  key={row.capability}
                  className="transition-colors hover:bg-surface-container-low/60"
                >
                  <td className="px-6 py-3.5 font-medium text-foreground">
                    {row.capability}
                  </td>
                  <td className="px-6 py-3.5 text-muted-foreground">
                    {row.core}
                  </td>
                  <td className="px-6 py-3.5 font-medium text-foreground">
                    {row.pro}
                  </td>
                  <td className="px-6 py-3.5 font-semibold text-[#030359] dark:text-blue-200">
                    {row.enterprise}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>
    </section>
  );
}
