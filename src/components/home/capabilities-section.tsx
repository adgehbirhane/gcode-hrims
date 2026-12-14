"use client";

import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";

import { useDemoModal } from "@/components/shared/demo-modal-provider";
import { ModuleIcon } from "@/components/shared/module-icon";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/shared/motion";
import { SectionHeader } from "@/components/shared/section-header";
import { Button } from "@/components/ui/button";

import { ROI_METRICS } from "@/data/company";
import { PLATFORM_CAPABILITIES } from "@/data/modules";

export function CapabilitiesSection() {
  const { openDemoModal } = useDemoModal();

  return (
    <section
      id="capabilities"
      className="bg-[#030359] py-20 text-white lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          onDark
          eyebrow="Platform Capabilities"
          title="Everything Your HR & Finance Teams Need"
          description="Clear, modular infrastructure built for institutional accountability—with full workflows shown privately during your live demo."
        />

        <div className="mt-14 border border-white/15">
          <StaggerGrid className="grid gap-px bg-white/15 sm:grid-cols-2 lg:grid-cols-3">
            {PLATFORM_CAPABILITIES.map((item) => (
              <StaggerItem key={item.id} className="bg-[#030359]">
                <div
                  id={item.id}
                  className="group h-full scroll-mt-24 p-8 transition-colors hover:bg-white/[0.06]"
                >
                  <ModuleIcon
                    name={item.iconName}
                    className="size-7 text-[#f27c22]"
                  />
                  <h3 className="mt-6 text-lg font-bold tracking-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <div className="grid divide-y divide-white/15 border-t-2 border-[#f27c22] bg-white/[0.06] md:grid-cols-3 md:divide-x md:divide-y-0">
            {ROI_METRICS.map((metric, index) => (
              <Reveal key={metric.id} delay={index * 0.1} className="p-8">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#f27c22]">
                  {metric.category}
                </p>
                <h3 className="mt-3 text-xl font-bold tracking-tight text-white">
                  {metric.highlight}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  {metric.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>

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
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-white/30 bg-transparent text-white hover:border-white hover:bg-white hover:text-[#030359] dark:hover:bg-white dark:hover:text-[#030359]"
          >
            <Link href="/pricing">View Plans &amp; Licensing</Link>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
