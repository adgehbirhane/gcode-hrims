"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRightIcon } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

import { useDemoModal } from "@/components/shared/demo-modal-provider";
import { ModuleIcon } from "@/components/shared/module-icon";
import {
  EASE_ORGANIC,
  Reveal,
  VIEWPORT_ONCE,
} from "@/components/shared/motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import { PLATFORM_MODULES } from "@/data/modules";
import { cn } from "@/lib/utils";
import type { PlatformStackPillar } from "@/types/hrims";

function StackingPillarCard({
  pillar,
  index,
}: {
  pillar: PlatformStackPillar;
  index: number;
}) {
  const { openDemoModal } = useDemoModal();
  const [activeSubId, setActiveSubId] = useState(pillar.subFeatures[0].id);
  const [highlighted, setHighlighted] = useState(false);

  useEffect(() => {
    const validIds = new Set(pillar.subFeatures.map((s) => s.id));
    const currentHash = window.location.hash.replace(/^#/, "");
    const params = new URLSearchParams(window.location.search);
    const initialFeature = params.get("feature");
    let timer: ReturnType<typeof setTimeout> | undefined;

    if (currentHash === pillar.id) {
      if (initialFeature && validIds.has(initialFeature)) {
        setActiveSubId(initialFeature);
      }
      setHighlighted(true);
      timer = setTimeout(() => setHighlighted(false), 1400);
    }

    function handleSelectFeature(event: Event) {
      const customEvent = event as CustomEvent<{
        pillarId?: string;
        featureId?: string | null;
      }>;
      if (customEvent.detail?.pillarId !== pillar.id) return;
      if (
        customEvent.detail.featureId &&
        validIds.has(customEvent.detail.featureId)
      ) {
        setActiveSubId(customEvent.detail.featureId);
      }
      setHighlighted(true);
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => setHighlighted(false), 1400);
    }

    window.addEventListener("hrims:select-feature", handleSelectFeature);
    return () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener("hrims:select-feature", handleSelectFeature);
    };
  }, [pillar.id, pillar.subFeatures]);

  const activeSub =
    pillar.subFeatures.find((item) => item.id === activeSubId) ??
    pillar.subFeatures[0];

  return (
    <motion.div
      id={pillar.id}
      style={{ zIndex: index + 1 }}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.56, ease: EASE_ORGANIC }}
      className={cn(
        "scroll-mt-28 lg:sticky lg:top-28 border bg-card transition-shadow duration-300",
        highlighted
          ? "border-secondary ring-2 ring-secondary/40 shadow-[var(--elevation-4)]"
          : "border-border shadow-[var(--elevation-2)]",
      )}
    >
      <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
        <div className="space-y-5 lg:col-span-5">
          <div className="flex items-center gap-3">
            <div className="flex size-11 shrink-0 items-center justify-center bg-primary text-primary-foreground">
              <ModuleIcon name={pillar.iconName} className="size-5" />
            </div>
            <div>
              <span className="block text-[10px] font-bold uppercase tracking-widest text-primary">
                Pillar 0{index + 1}
              </span>
              <h3 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                {pillar.title}
              </h3>
            </div>
          </div>

          <div
            role="tablist"
            aria-label={`${pillar.title} capabilities`}
            className="flex flex-col items-start gap-1.5"
          >
            {pillar.subFeatures.map((sub) => {
              const active = sub.id === activeSub.id;
              return (
                <button
                  key={sub.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveSubId(sub.id)}
                  className={cn(
                    "border-l-3 pl-3 py-1 text-left text-base font-bold transition-colors",
                    active
                      ? "border-primary text-primary"
                      : "border-transparent text-foreground/75 hover:border-primary/40 hover:text-foreground",
                  )}
                >
                  {sub.title}
                </button>
              );
            })}
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed sm:text-base">
            {pillar.summary}
          </p>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeSub.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: EASE_ORGANIC }}
              className="border border-border bg-surface-container-low p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <Badge variant="gold">{activeSub.previewBadge}</Badge>
                <span className="text-xs font-bold text-primary">
                  {activeSub.previewMetric}
                </span>
              </div>
              <p className="mt-2 text-xs text-foreground leading-relaxed sm:text-sm">
                {activeSub.description}
              </p>
            </motion.div>
          </AnimatePresence>

          <Button
            type="button"
            variant="outline"
            onClick={() => openDemoModal([pillar.title, activeSub.title])}
          >
            Get a Demo
            <ArrowRightIcon className="size-4 text-primary" />
          </Button>
        </div>

        <div className="lg:col-span-7">
          <div className="border border-border bg-surface-container-low shadow-brand-edge">
            <div className="flex items-center justify-between border-b border-border bg-card px-4 py-2 text-[11px]">
              <span className="font-mono font-semibold text-muted-foreground">
                0{index + 1} · {pillar.title}
              </span>
              <div className="flex items-center gap-1.5">
                {pillar.subFeatures.map((sub) => (
                  <span
                    key={sub.id}
                    className={cn(
                      "h-1.5 transition-all",
                      sub.id === activeSub.id
                        ? "w-5 bg-secondary"
                        : "w-1.5 bg-border",
                    )}
                  />
                ))}
              </div>
            </div>
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <Image
                src={pillar.imageSrc}
                alt={pillar.imageAlt}
                fill
                className={
                  pillar.imageSrc.endsWith(".png")
                    ? "bg-[#f8f7fc] object-contain p-2 dark:bg-[#16082f]"
                    : "bg-[#f7f4ff] object-cover"
                }
              />
            </div>
            <div className="flex items-center justify-between gap-3 border-t border-border bg-card px-4 py-2.5 text-xs">
              <span className="font-semibold text-foreground">
                {activeSub.title}
              </span>
              <span className="font-semibold text-primary">
                {activeSub.previewBadge}
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function PlatformStackSection() {
  return (
    <section id="platform" className="bg-surface-container py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl space-y-2 text-center">
          <p className="text-[11px] font-bold uppercase tracking-widest text-primary">
            Complete Institutional Suite
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            A single platform where everything works together
          </h2>
          <p className="pt-2 text-base text-muted-foreground leading-relaxed sm:text-lg">
            gCODE HRIMS saves you time and effort so you can focus on what
            matters most—growing your people, improving transparency, and moving
            your institution forward.
          </p>
        </Reveal>

        <div className="mt-12 space-y-8">
          {PLATFORM_MODULES.map((pillar, index) => (
            <StackingPillarCard key={pillar.id} pillar={pillar} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
