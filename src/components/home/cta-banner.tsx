"use client";

import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";

import { useDemoModal } from "@/components/shared/demo-modal-provider";
import { Reveal } from "@/components/shared/motion";
import { SectionCurve } from "@/components/shared/section-curve";
import { Button } from "@/components/ui/button";

interface CtaBannerProps {
  topFillClassName?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}

export function CtaBanner({
  topFillClassName = "fill-surface-container",
  secondaryHref = "/contact",
  secondaryLabel = "Contact Sales Team",
}: CtaBannerProps) {
  const { openDemoModal } = useDemoModal();

  return (
    <section className="bg-[#030359] text-white dark:bg-[#020236]">
      <SectionCurve fillClassName={topFillClassName} flip />

      <Reveal className="mx-auto flex max-w-4xl flex-col items-center px-4 py-14 text-center sm:px-6 lg:px-8 lg:py-20">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Ready to modernize your institution&apos;s HR &amp; payroll?
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-blue-100 leading-relaxed sm:text-base">
          Schedule a live walkthrough with gCODE Technologies to see your
          organizational hierarchy, biometric attendance, request desks, and
          payroll in action.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Button type="button" size="lg" onClick={() => openDemoModal()}>
            Request a Demo
            <ArrowRightIcon className="size-4" />
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-white/40 bg-transparent text-white hover:border-white hover:bg-white/10 hover:text-white"
          >
            <Link href={secondaryHref}>{secondaryLabel}</Link>
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
