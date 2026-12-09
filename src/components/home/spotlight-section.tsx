"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRightIcon, SparklesIcon } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";

import { useDemoModal } from "@/components/shared/demo-modal-provider";
import { Reveal } from "@/components/shared/motion";
import { SectionCurve } from "@/components/shared/section-curve";
import { Button } from "@/components/ui/button";

export function SpotlightSection() {
  const { openDemoModal } = useDemoModal();
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const frameY = useTransform(scrollYProgress, [0, 1], [16, -16]);

  return (
    <section
      id="spotlight"
      ref={sectionRef}
      className="relative overflow-hidden bg-institutional-spotlight text-white"
    >
      <SectionCurve fillClassName="fill-background" flip />

      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8 lg:py-20">
        <Reveal direction="right" className="space-y-5 lg:col-span-5">
          <div className="inline-flex items-center gap-2 border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-semibold tracking-wider text-blue-100">
            <SparklesIcon className="size-3.5 text-[#f27c22]" />
            <span>gCODE Technologies</span>
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Every Staff Dossier in One Workspace
          </h2>

          <p className="text-base text-blue-100 leading-relaxed">
            Inspect complete personnel profiles—from position grade and salary
            scale to education, dependents, emergency contacts, and official CV
            exports—in a single clean interface.
          </p>

          <div className="flex flex-wrap gap-2 pt-1 text-[11px] font-semibold uppercase tracking-wider text-blue-100">
            <span className="border border-white/20 bg-white/8 px-2.5 py-1">
              10-Section Dossier
            </span>
            <span className="border border-white/20 bg-white/8 px-2.5 py-1">
              Position &amp; Salary History
            </span>
            <span className="border border-white/20 bg-white/8 px-2.5 py-1">
              Instant CV Export
            </span>
          </div>

          <Button
            type="button"
            size="lg"
            onClick={() => openDemoModal(["gCODE HRIMS Command Spotlight"])}
          >
            Learn About gCODE HRIMS
            <ArrowRightIcon className="size-4" />
          </Button>
        </Reveal>

        <Reveal direction="left" delay={0.12} className="lg:col-span-7">
          <motion.div
            style={{ y: shouldReduceMotion ? 0 : frameY }}
            className="border border-white/20 bg-slate-950 shadow-[var(--elevation-5)]"
          >
            <div className="flex items-center justify-between border-b border-white/10 bg-[#020236] px-4 py-2 text-[11px] text-blue-100/85">
              <div className="flex items-center gap-1.5">
                <span className="size-2 bg-[#f27c22]" />
                <span className="size-2 bg-blue-300/50" />
                <span className="size-2 bg-blue-300/30" />
              </div>
              <span className="font-mono tracking-wide">
                gCODE HRIMS · Employee Dossier &amp; Governance
              </span>
            </div>
            <div className="relative aspect-[2/1] w-full overflow-hidden bg-white">
              <Image
                src="/images/hero-desktop-employee-profile.png"
                alt="gCODE HRIMS unified command center dashboard"
                fill
                className="object-contain"
              />
            </div>
          </motion.div>
        </Reveal>
      </div>

      <SectionCurve fillClassName="fill-surface-container" />
    </section>
  );
}
