"use client";

import { ArrowRightIcon, SparklesIcon } from "lucide-react";
import Image from "next/image";

import { useDemoModal } from "@/components/shared/demo-modal-provider";
import { Reveal } from "@/components/shared/motion";
import { SectionCurve } from "@/components/shared/section-curve";
import { Button } from "@/components/ui/button";

export function SpotlightSection() {
  const { openDemoModal } = useDemoModal();

  return (
    <section
      id="spotlight"
      className="relative overflow-hidden bg-institutional-spotlight text-white"
    >
      <SectionCurve fillClassName="fill-background" flip />

      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8 lg:py-20">
        <Reveal direction="right" className="space-y-5 lg:col-span-5">
          <div className="inline-flex items-center gap-2 border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-blue-100">
            <SparklesIcon className="size-3.5 text-secondary" />
            <span>gCODE Technologies</span>
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Meet gCODE HRIMS
          </h2>

          <p className="text-base text-blue-100 leading-relaxed">
            A unified Human Resource &amp; Finance Information Management System
            combining 5-tier org hierarchies, biometric attendance, 11 request
            desks, 7-stage hiring, and double-entry payroll in 4 languages.
          </p>

          <Button
            type="button"
            variant="secondary"
            size="lg"
            onClick={() => openDemoModal(["gCODE HRIMS Command Spotlight"])}
          >
            Learn About gCODE HRIMS
            <ArrowRightIcon className="size-4" />
          </Button>
        </Reveal>

        <Reveal direction="left" delay={0.12} className="lg:col-span-7">
          <div className="relative aspect-[16/9] w-full overflow-hidden border border-white/20 bg-card shadow-[var(--elevation-5)]">
            <Image
              src="/images/hero-desktop-employee-profile.png"
              alt="gCODE HRIMS unified command center dashboard"
              fill
              className="object-cover object-top"
            />
          </div>
        </Reveal>
      </div>

      <SectionCurve fillClassName="fill-surface-container" />
    </section>
  );
}
