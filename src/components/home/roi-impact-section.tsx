"use client";

import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";

import { useDemoModal } from "@/components/shared/demo-modal-provider";
import { ModuleIcon } from "@/components/shared/module-icon";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/shared/motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import { ROI_METRICS } from "@/data/company";

export function RoiImpactSection() {
  const { openDemoModal } = useDemoModal();

  return (
    <section id="roi" className="bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl space-y-2 text-center">
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#030359] dark:text-[#fdba74]">
            Measurable Institutional Impact
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Institutions save hundreds of hours and{" "}
            <span className="border-b-4 border-[#f27c22] pb-0.5">
              eliminate manual HR bottlenecks
            </span>
          </h2>
        </Reveal>

        <StaggerGrid className="mt-12 grid divide-y divide-border overflow-hidden border border-border bg-card shadow-[var(--elevation-1)] md:grid-cols-3 md:divide-x md:divide-y-0">
          {ROI_METRICS.map((item) => (
            <StaggerItem key={item.id} interactive>
              <div className="flex h-full flex-col items-center justify-between p-8 text-center transition-colors hover:bg-surface-container-low/60">
                <div className="space-y-4">
                  <div className="mx-auto flex size-12 items-center justify-center bg-[#030359]/10 text-[#030359] dark:bg-[#f27c22]/15 dark:text-[#fdba74]">
                    <ModuleIcon name={item.iconName} className="size-6" />
                  </div>
                  <h3 className="text-xl font-bold tracking-tight text-foreground">
                    {item.highlight}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed sm:text-base">
                    {item.description}
                  </p>
                </div>
                <div className="mt-6">
                  <Badge variant="gold">{item.category}</Badge>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>

        <Reveal
          delay={0.1}
          className="mt-10 flex flex-wrap justify-center gap-3"
        >
          <Button
            type="button"
            size="lg"
            onClick={() => openDemoModal(["Operational Value & ROI"])}
          >
            Request a Demo
            <ArrowRightIcon className="size-4" />
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/pricing">Explore Pricing &amp; Estimator</Link>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
