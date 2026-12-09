"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeftIcon, ArrowRightIcon, ShieldCheckIcon } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { useDemoModal } from "@/components/shared/demo-modal-provider";
import { ModuleIcon } from "@/components/shared/module-icon";
import { EASE_ORGANIC, Reveal } from "@/components/shared/motion";
import { SectionCurve } from "@/components/shared/section-curve";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import { ROLE_VOICE_CARDS } from "@/data/modules";
import { cn } from "@/lib/utils";

export function RolesCarouselSection() {
  const { openDemoModal } = useDemoModal();
  const [activeIndex, setActiveIndex] = useState(0);

  function stepSlide(delta: -1 | 1) {
    setActiveIndex(
      (prev) =>
        (prev + delta + ROLE_VOICE_CARDS.length) % ROLE_VOICE_CARDS.length,
    );
  }

  const activeCard = ROLE_VOICE_CARDS[activeIndex];

  return (
    <section id="roles" className="bg-[#030359] text-white">
      <SectionCurve fillClassName="fill-[#020236]" flip />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <Reveal className="space-y-2 text-center">
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#f27c22]">
            Built for Every Stakeholder
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            How every institutional team works with gCODE HRIMS
          </h2>
        </Reveal>

        <Reveal delay={0.08} className="mt-12 grid gap-6 lg:grid-cols-12">
          <div className="flex flex-col justify-between border border-white/20 bg-[#020236] p-7 shadow-brand-edge lg:col-span-4">
            <div className="space-y-4">
              <div className="flex size-12 items-center justify-center bg-[#f27c22] text-[#030359]">
                <ShieldCheckIcon className="size-6" />
              </div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#f27c22]">
                Institutional Readiness
              </p>
              <h3 className="text-2xl font-bold text-white">
                4 Core Teams. 1 Unified Platform.
              </h3>
              <p className="text-sm text-blue-100 leading-relaxed">
                Explore how gCODE HRIMS supports HR directors, finance officers,
                department supervisors, and IT administrators every day.
              </p>
            </div>

            <div className="mt-6 flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label="Previous role"
                onClick={() => stepSlide(-1)}
                className="border-white/30 bg-white/10 text-white hover:bg-white/20"
              >
                <ArrowLeftIcon className="size-4" />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label="Next role"
                onClick={() => stepSlide(1)}
                className="border-white/30 bg-white/10 text-white hover:bg-white/20"
              >
                <ArrowRightIcon className="size-4" />
              </Button>
              <div className="ml-2 flex items-center gap-1.5">
                {ROLE_VOICE_CARDS.map((card, idx) => (
                  <button
                    key={card.id}
                    type="button"
                    aria-label={`View ${card.role}`}
                    aria-pressed={idx === activeIndex}
                    onClick={() => setActiveIndex(idx)}
                    className={cn(
                      "h-2 transition-all",
                      idx === activeIndex
                        ? "w-6 bg-[#f27c22]"
                        : "w-2 bg-white/30 hover:bg-white/60",
                    )}
                  />
                ))}
              </div>
              <span className="ml-auto font-mono text-xs text-blue-200">
                0{activeIndex + 1} / 0{ROLE_VOICE_CARDS.length}
              </span>
            </div>
          </div>

          <div
            aria-live="polite"
            className="flex flex-col justify-between border border-white/20 bg-card p-7 text-foreground shadow-[var(--elevation-5)] lg:col-span-8"
          >
            <div
              role="tablist"
              aria-label="Team roles"
              onKeyDown={(e) => {
                if (e.key === "ArrowLeft") stepSlide(-1);
                if (e.key === "ArrowRight") stepSlide(1);
              }}
              className="flex flex-wrap gap-2 border-b border-border pb-4"
            >
              {ROLE_VOICE_CARDS.map((card, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={card.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(idx)}
                    className={cn(
                      "relative border px-3.5 py-1.5 text-xs font-semibold transition-colors active:scale-[0.98]",
                      isActive
                        ? "border-[#030359]/35 text-[#030359] dark:border-[#f27c22]/50 dark:text-white"
                        : "border-border bg-surface-container-low text-muted-foreground hover:border-[#030359]/40 hover:text-foreground",
                    )}
                  >
                    {isActive ? (
                      <>
                        <motion.span
                          layoutId="roles-active-tab-bg"
                          transition={{ duration: 0.25, ease: EASE_ORGANIC }}
                          className="absolute inset-0 bg-[#030359]/[0.08] dark:bg-blue-400/18"
                        />
                        <motion.span
                          layoutId="roles-active-tab-line"
                          transition={{ duration: 0.25, ease: EASE_ORGANIC }}
                          className="absolute inset-x-0 bottom-0 h-[2px] bg-[#f27c22]"
                        />
                      </>
                    ) : null}
                    <span className="relative z-10">{card.role}</span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeCard.id}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2, ease: EASE_ORGANIC }}
                className="my-6 space-y-5"
              >
                <Badge variant="gold">{activeCard.outcome}</Badge>
                <p className="text-lg font-medium text-foreground leading-relaxed sm:text-xl">
                  {activeCard.quote}
                </p>
                <div className="flex items-center gap-3 pt-2">
                  <div className="flex size-10 items-center justify-center bg-[#030359]/10 text-[#030359] dark:bg-[#f27c22]/15 dark:text-[#fdba74]">
                    <ModuleIcon name={activeCard.iconName} className="size-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-foreground">
                      {activeCard.role}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {activeCard.department}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex flex-wrap items-center gap-3 border-t border-border pt-5">
              <Button
                type="button"
                onClick={() => openDemoModal([activeCard.role])}
              >
                Request a Demo
                <ArrowRightIcon className="size-4" />
              </Button>
              <Button asChild variant="outline">
                <Link href="/about">About gCODE Technologies</Link>
              </Button>
            </div>
          </div>
        </Reveal>
      </div>

      <SectionCurve fillClassName="fill-surface-container" />
    </section>
  );
}
