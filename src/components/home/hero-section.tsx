"use client";

import { ArrowDownIcon, ArrowRightIcon, ShieldCheckIcon } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import {
  HeroDeviceShowcase,
  WORKBENCH_TABS,
  type WorkbenchTabId,
} from "@/components/home/hero-device-showcase";
import { useDemoModal } from "@/components/shared/demo-modal-provider";
import { Reveal } from "@/components/shared/motion";
import { SectionCurve } from "@/components/shared/section-curve";
import { Button } from "@/components/ui/button";

const HERO_TRUST_METRICS = [
  { value: "EN / AM", label: "Bilingual & Dual Calendar" },
  { value: "11+", label: "Self-Service Request Desks" },
  { value: "100%", label: "Attendance-to-Payroll Sync" },
] as const;

export function HeroSection() {
  const { openDemoModal } = useDemoModal();
  const [activeTab, setActiveTab] = useState<WorkbenchTabId>("workforce");

  const currentTab =
    WORKBENCH_TABS.find((t) => t.id === activeTab) ?? WORKBENCH_TABS[0];

  return (
    <section className="relative overflow-hidden bg-institutional-hero text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-blueprint-grid opacity-45"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-24 lg:px-8 lg:pt-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* LEFT COLUMN: Clear Value Hierarchy & Conversion */}
          <div className="space-y-6 lg:col-span-5">
            <Reveal immediate y={10}>
              <div className="inline-flex items-center gap-2 border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-blue-100">
                <ShieldCheckIcon className="size-3.5 text-secondary" />
                <span>GCode Technologies · GCode HRIMS</span>
              </div>
            </Reveal>

            <Reveal immediate delay={0.05} y={14}>
              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:leading-[1.12] text-balance">
                One Unified Platform for{" "}
                <span className="underline decoration-secondary decoration-4 underline-offset-8">
                  Workforce, Attendance &amp; Payroll
                </span>
              </h1>
            </Reveal>

            <Reveal immediate delay={0.1} y={14}>
              <p className="text-base text-blue-100 leading-relaxed sm:text-lg">
                Built by{" "}
                <strong className="font-semibold text-white">
                  GCode Technologies
                </strong>{" "}
                for civil service commissions, public universities, and modern
                institutions—eliminating paper bottlenecks from hire to retire.
              </p>
            </Reveal>

            <Reveal immediate delay={0.15} y={12}>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Button
                  type="button"
                  variant="secondary"
                  size="lg"
                  onClick={() => openDemoModal([currentTab.label])}
                  className="font-bold"
                >
                  Get My Free Demo
                  <ArrowRightIcon className="size-4" />
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-white/35 bg-white/5 text-white hover:border-white hover:bg-white/15"
                >
                  <Link href="/#platform">
                    Explore Platform
                    <ArrowDownIcon className="size-4 text-secondary" />
                  </Link>
                </Button>
              </div>
            </Reveal>

            {/* Scannable Executive Proof Bar */}
            <Reveal immediate delay={0.2} y={12}>
              <div className="grid grid-cols-3 divide-x divide-white/20 border-t border-white/20 pt-6">
                {HERO_TRUST_METRICS.map((item) => (
                  <div key={item.label} className="px-3 first:pl-0 last:pr-0">
                    <p className="text-xl font-bold text-secondary sm:text-2xl">
                      {item.value}
                    </p>
                    <p className="mt-0.5 text-[11px] font-medium text-blue-100 leading-snug">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* RIGHT COLUMN: Synchronized Multi-Device Framer Motion Showcase */}
          <div className="lg:col-span-7">
            <HeroDeviceShowcase
              activeTab={activeTab}
              onTabChange={setActiveTab}
            />
          </div>
        </div>
      </div>

      {/* Sweeping Organic Curve transitioning into TrustStripSection */}
      <SectionCurve
        fillClassName="fill-card"
        className="relative z-10 -mt-12 sm:-mt-16 lg:-mt-20"
      />
    </section>
  );
}
