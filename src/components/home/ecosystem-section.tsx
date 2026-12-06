"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRightIcon } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";

import { useDemoModal } from "@/components/shared/demo-modal-provider";
import { ModuleIcon } from "@/components/shared/module-icon";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/shared/motion";
import { SectionCurve } from "@/components/shared/section-curve";
import { Button } from "@/components/ui/button";

import { ECOSYSTEM_NODES } from "@/data/modules";

export function EcosystemSection() {
  const { openDemoModal } = useDemoModal();
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const hubY = useTransform(scrollYProgress, [0, 1], [14, -14]);

  return (
    <section
      id="ecosystem"
      ref={sectionRef}
      className="relative overflow-hidden bg-blue-950 text-white"
    >
      <SectionCurve fillClassName="fill-background" flip />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <Reveal className="mx-auto max-w-2xl space-y-2 text-center">
          <p className="text-[11px] font-bold uppercase tracking-widest text-secondary">
            Connected Architecture
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Built to connect with your institutional ecosystem
          </h2>
          <p className="pt-2 text-sm text-blue-100 leading-relaxed sm:text-base">
            From biometric attendance devices and double-entry finance ledgers
            to 4-language interfaces, dual calendars, and 5-tier scoped hosting,
            gCODE HRIMS fits cleanly into your environment.
          </p>
        </Reveal>

        <Reveal delay={0.06} className="mx-auto mt-10 max-w-4xl">
          <motion.div
            style={{ y: shouldReduceMotion ? 0 : hubY }}
            className="border border-white/20 bg-[#11012b] shadow-[var(--elevation-5)]"
          >
            <div className="flex items-center justify-between border-b border-white/10 bg-[#18023b] px-4 py-2 text-[11px] text-purple-100/80">
              <span className="font-mono tracking-wide">
                Platform Hub · Live Synchronization
              </span>
              <span className="font-semibold uppercase tracking-wider text-secondary">
                13+ Connected Domains
              </span>
            </div>
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <Image
                src="/images/integrations-ecosystem.svg"
                alt="gCODE HRIMS integration ecosystem connecting biometric terminals, bank payroll, tax, ID cards, and servers"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>
        </Reveal>

        <StaggerGrid className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ECOSYSTEM_NODES.map((node) => (
            <StaggerItem key={node.id} interactive>
              <div className="flex h-full items-start gap-4 border border-white/20 bg-white/10 p-5 transition-colors hover:border-secondary/70 hover:bg-white/15">
                <div className="flex size-11 shrink-0 items-center justify-center bg-secondary text-secondary-foreground">
                  <ModuleIcon name={node.iconName} className="size-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">
                    {node.title}
                  </h3>
                  <p className="mt-1 text-xs text-blue-100 leading-relaxed">
                    {node.subtitle}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>

        <Reveal delay={0.1} className="mt-10 text-center">
          <Button
            type="button"
            variant="secondary"
            size="lg"
            onClick={() => openDemoModal(["Ecosystem & Hardware Integrations"])}
          >
            See All Integrations in a Demo
            <ArrowRightIcon className="size-4" />
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
