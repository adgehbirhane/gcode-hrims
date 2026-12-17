"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import { useState } from "react";

import { useDemoModal } from "@/components/shared/demo-modal-provider";
import { LocalizedLink } from "@/components/shared/localized-link";
import { ModuleIcon } from "@/components/shared/module-icon";
import { EASE_ORGANIC, Reveal } from "@/components/shared/motion";
import { SectionHeader } from "@/components/shared/section-header";
import { Button } from "@/components/ui/button";

import { IMPLEMENTATION_PHASES } from "@/data/company";
import { useT } from "@/i18n/client";
import { cn } from "@/lib/utils";
import type { IconName } from "@/types/hrims";

const PHASE_ICONS: Record<string, IconName> = {
  "01": "Network",
  "02": "FileCheck",
  "03": "ScanFace",
  "04": "Award",
};

export function DeliveryMethodologySection() {
  const { t } = useT("home");
  const { openDemoModal } = useDemoModal();
  const [activeIndex, setActiveIndex] = useState(0);

  function stepSlide(delta: -1 | 1) {
    setActiveIndex(
      (prev) =>
        (prev + delta + IMPLEMENTATION_PHASES.length) %
        IMPLEMENTATION_PHASES.length,
    );
  }

  const activePhase = IMPLEMENTATION_PHASES[activeIndex];
  const activeIcon = PHASE_ICONS[activePhase.phase] ?? "CheckCircle2";
  const activePhaseTitle = t(`methodology.phases.${activePhase.phase}.title`);

  return (
    <section id="methodology" className="bg-surface py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t("methodology.eyebrow")}
          title={t("methodology.title")}
          description={t("methodology.description")}
        />

        <Reveal delay={0.08} className="mt-14">
          <div
            role="tablist"
            aria-label={t("methodology.tablistLabel")}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") stepSlide(-1);
              if (e.key === "ArrowRight") stepSlide(1);
            }}
            className="grid gap-x-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {IMPLEMENTATION_PHASES.map((phase, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={phase.phase}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    "border-t-4 py-4 text-left text-sm font-semibold transition-colors",
                    idx <= activeIndex
                      ? "border-brand-primary"
                      : "border-border",
                    isActive
                      ? "text-brand-secondary dark:text-white"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  <span>
                    {phase.phase} ·{" "}
                    {t(`methodology.phases.${phase.phase}.title`)}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            aria-live="polite"
            className="mt-4 border border-border bg-card p-7 sm:p-8"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activePhase.phase}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: EASE_ORGANIC }}
                className="grid gap-6 lg:min-h-16 lg:grid-cols-12 lg:items-center lg:gap-8"
              >
                <div className="flex items-start gap-4 lg:col-span-5">
                  <div className="flex size-14 shrink-0 items-center justify-center bg-brand-secondary text-brand-primary">
                    <ModuleIcon name={activeIcon} className="size-7" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-brand-ink">
                      {t("methodology.phasePrefix", {
                        phase: activePhase.phase,
                      })}
                    </p>
                    <h3 className="mt-1 text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                      {activePhaseTitle}
                    </h3>
                  </div>
                </div>
                <p className="text-lg leading-relaxed text-muted-foreground lg:col-span-7">
                  {t(`methodology.phases.${activePhase.phase}.description`)}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-border pt-6">
              <Button
                type="button"
                onClick={() => openDemoModal([activePhaseTitle])}
              >
                {t("methodology.primaryCta")}
                <ArrowRightIcon className="size-4" />
              </Button>
              <Button asChild variant="outline">
                <LocalizedLink href="/about">
                  {t("methodology.secondaryCta")}
                </LocalizedLink>
              </Button>
              <div className="ml-auto flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label={t("methodology.prevLabel")}
                  onClick={() => stepSlide(-1)}
                >
                  <ArrowLeftIcon className="size-4" />
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label={t("methodology.nextLabel")}
                  onClick={() => stepSlide(1)}
                >
                  <ArrowRightIcon className="size-4" />
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
