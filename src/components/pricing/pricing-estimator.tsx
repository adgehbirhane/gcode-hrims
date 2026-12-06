"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRightIcon, CheckCircle2Icon } from "lucide-react";
import { useState } from "react";

import { useDemoModal } from "@/components/shared/demo-modal-provider";
import {
  EASE_ORGANIC,
  Reveal,
  StaggerGrid,
  StaggerItem,
} from "@/components/shared/motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import { PRICING_TIERS } from "@/data/company";
import { cn } from "@/lib/utils";

const HEADCOUNT_BANDS = [
  { id: "under-500", label: "Under 500 Staff" },
  { id: "500-2500", label: "500 – 2,500 Staff" },
  { id: "2500-10000", label: "2,500 – 10,000 Staff" },
  { id: "10000-plus", label: "10,000+ Multi-Tier" },
] as const;

const ADD_ONS = [
  { id: "payroll", label: "Automated Payroll & Statutory Tax" },
  { id: "biometrics", label: "Biometric Face & Gate Attendance" },
  { id: "id-cards", label: "Official Staff ID Card Printing" },
] as const;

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

  const requiresProAddOn = selectedAddOns.some(
    (item) => item !== "Official Staff ID Card Printing",
  );

  const recommendedPlanId =
    headcount === "10000-plus" || headcount === "2500-10000"
      ? "enterprise"
      : headcount === "under-500" && !requiresProAddOn
        ? "core"
        : "pro";

  const recommendedPlanName =
    PRICING_TIERS.find((t) => t.id === recommendedPlanId)?.name ?? "Pro";

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <Reveal className="mx-auto max-w-3xl text-center">
        <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Plans and pricing for every organization
        </h2>
        <p className="mt-3 text-base text-muted-foreground">
          Compare gCODE HRIMS editions or tailor your workforce size and hosting
          options below.
        </p>
      </Reveal>

      {/* BambooHR-style 3-Column Comparison Tables */}
      <StaggerGrid className="mt-12 grid gap-6 lg:grid-cols-3">
        {PRICING_TIERS.map((tier) => {
          const isMatch = tier.id === recommendedPlanId;
          return (
            <StaggerItem key={tier.id} interactive>
              <div
                className={cn(
                  "flex h-full flex-col border bg-card shadow-[var(--elevation-1)]",
                  isMatch
                    ? "border-2 border-primary shadow-brand-edge"
                    : "border-border",
                )}
              >
                {/* Plan Header Block */}
                <div className="border-b border-border p-7 text-center">
                  <div className="flex items-center justify-center gap-2">
                    <h3 className="text-2xl font-bold text-foreground">
                      {tier.name}
                    </h3>
                    {isMatch ? <Badge variant="gold">Best Fit</Badge> : null}
                  </div>
                  <p className="mt-2 text-lg font-bold text-primary">
                    {tier.scopeLabel}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {hosting === "on-premise"
                      ? "On-Premise or Cloud"
                      : "Managed Cloud"}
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

                  <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                    {tier.tagline}
                  </p>
                </div>

                {/* Includes Header */}
                <div className="border-b border-border bg-surface-container px-7 py-3 text-xs font-bold uppercase tracking-wider text-foreground">
                  {tier.includesHeader}
                </div>

                {/* Categorized Comparison Rows (mirrors BambooHR .table.comparison) */}
                <div className="flex-1 divide-y divide-border">
                  {tier.groups.map((group) => (
                    <div key={group.category} className="p-7 space-y-4">
                      <div className="flex items-center gap-2 text-sm font-bold text-primary">
                        <CheckCircle2Icon className="size-4 shrink-0" />
                        <span>{group.category}</span>
                      </div>
                      <div className="space-y-3 pl-6">
                        {group.items.map((item) => (
                          <div key={item.title} className="space-y-0.5 text-xs">
                            <p className="font-bold text-foreground">
                              {item.title}
                            </p>
                            <p className="text-muted-foreground leading-relaxed">
                              {item.detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </StaggerItem>
          );
        })}
      </StaggerGrid>

      {/* Interactive Workforce & Add-On Quote Estimator */}
      <Reveal className="mt-14 border border-border bg-surface-container p-6 sm:p-8 shadow-[var(--elevation-1)]">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
          <div className="space-y-4 lg:col-span-8">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              Tailor Your Estimate
            </p>
            <h3 className="text-2xl font-bold text-foreground">
              Configure workforce size, hosting &amp; add-on capabilities
            </h3>

            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Workforce Headcount
              </p>
              <div className="flex flex-wrap gap-2">
                {HEADCOUNT_BANDS.map((band) => (
                  <button
                    key={band.id}
                    type="button"
                    aria-pressed={headcount === band.id}
                    onClick={() => setHeadcount(band.id)}
                    className={cn(
                      "border px-4 py-2 text-xs font-semibold transition-colors",
                      headcount === band.id
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-card text-foreground hover:border-primary/40",
                    )}
                  >
                    {band.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Hosting Environment
                </p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    aria-pressed={hosting === "cloud"}
                    onClick={() => setHosting("cloud")}
                    className={cn(
                      "border px-4 py-2 text-xs font-semibold transition-colors",
                      hosting === "cloud"
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-card text-foreground hover:border-primary/40",
                    )}
                  >
                    Managed Cloud
                  </button>
                  <button
                    type="button"
                    aria-pressed={hosting === "on-premise"}
                    onClick={() => setHosting("on-premise")}
                    className={cn(
                      "border px-4 py-2 text-xs font-semibold transition-colors",
                      hosting === "on-premise"
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-card text-foreground hover:border-primary/40",
                    )}
                  >
                    On-Premise Sovereign
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Optional Add-Ons
                </p>
                <div className="flex flex-wrap gap-2">
                  {ADD_ONS.map((addon) => {
                    const active = selectedAddOns.includes(addon.label);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleAddOn(addon.label)}
                        className={cn(
                          "border px-3 py-1.5 text-xs font-medium transition-colors",
                          active
                            ? "border-primary bg-primary/10 text-primary font-semibold"
                            : "border-border bg-card text-muted-foreground hover:border-primary/40",
                        )}
                      >
                        {active ? "✓ " : "+ "}
                        {addon.label}
                      </button>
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
                    ? "On-Premise Sovereign Server Deployment"
                    : "High-Availability Managed Cloud"}
                </p>
                <p className="mt-3 text-xs font-semibold text-foreground">
                  {selectedAddOns.length} add-on
                  {selectedAddOns.length === 1 ? "" : "s"} included
                </p>
                {selectedAddOns.length > 0 ? (
                  <ul className="mt-2 space-y-1 text-[11px] text-muted-foreground">
                    {selectedAddOns.map((addon) => (
                      <li key={addon} className="flex items-center gap-1.5">
                        <CheckCircle2Icon className="size-3 shrink-0 text-primary" />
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
              Get Free Price Quote
              <ArrowRightIcon className="size-4" />
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
