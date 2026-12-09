"use client";

import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";

import { useDemoModal } from "@/components/shared/demo-modal-provider";
import { ModuleIcon } from "@/components/shared/module-icon";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/shared/motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import { ROI_METRICS } from "@/data/company";
import { PLATFORM_CAPABILITIES } from "@/data/modules";

export function CapabilitiesSection() {
  const { openDemoModal } = useDemoModal();

  return (
    <section id="capabilities" className="bg-surface py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <Reveal className="mx-auto max-w-2xl space-y-3 text-center">
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#030359] dark:text-[#fdba74]">
            Platform Capabilities
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Everything Your HR &amp; Finance Teams Need
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed sm:text-base">
            Clear, modular infrastructure built for institutional
            accountability—with full workflows shown privately during your live
            demo.
          </p>
        </Reveal>

        {/* 6 Clean Non-Overlapping Capability Cards */}
        <StaggerGrid className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PLATFORM_CAPABILITIES.map((item) => (
            <StaggerItem key={item.id} interactive>
              <div
                id={item.id}
                className="flex h-full scroll-mt-24 flex-col justify-between border border-border bg-card p-6 shadow-[var(--elevation-1)] transition-colors hover:border-[#030359]/45 dark:hover:border-[#f27c22]/50"
              >
                <div className="space-y-3">
                  <div className="flex size-11 items-center justify-center bg-[#030359]/10 text-[#030359] dark:bg-[#f27c22]/15 dark:text-[#fdba74]">
                    <ModuleIcon name={item.iconName} className="size-5" />
                  </div>
                  <h3 className="text-lg font-bold tracking-tight text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>

        {/* 3 Crisp Operational Outcomes Strip */}
        <StaggerGrid className="mt-12 grid divide-y divide-border border border-border bg-card shadow-[var(--elevation-1)] md:grid-cols-3 md:divide-x md:divide-y-0">
          {ROI_METRICS.map((metric) => (
            <StaggerItem key={metric.id}>
              <div className="flex h-full flex-col items-center justify-between p-7 text-center">
                <div className="space-y-2.5">
                  <Badge variant="gold">{metric.category}</Badge>
                  <h3 className="pt-1 text-lg font-bold tracking-tight text-foreground">
                    {metric.highlight}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {metric.description}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>

        <Reveal
          delay={0.08}
          className="mt-10 flex flex-wrap justify-center gap-3"
        >
          <Button
            type="button"
            size="lg"
            onClick={() => openDemoModal(["Full Platform Walkthrough"])}
          >
            Request Private Walkthrough
            <ArrowRightIcon className="size-4" />
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/pricing">View Plans &amp; Licensing</Link>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
