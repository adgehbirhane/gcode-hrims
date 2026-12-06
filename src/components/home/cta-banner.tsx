"use client";

import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";

import { useDemoModal } from "@/components/shared/demo-modal-provider";
import { Reveal } from "@/components/shared/motion";
import { SectionCurve } from "@/components/shared/section-curve";
import { Button } from "@/components/ui/button";

interface CtaBannerProps {
  topFillClassName?: string;
}

export function CtaBanner({
  topFillClassName = "fill-surface-container",
}: CtaBannerProps) {
  const { openDemoModal } = useDemoModal();

  return (
    <section className="bg-primary text-primary-foreground">
      <SectionCurve fillClassName={topFillClassName} flip />

      <Reveal className="mx-auto flex max-w-4xl flex-col items-center px-4 py-14 text-center sm:px-6 lg:px-8 lg:py-20">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          In a rush? Try gCODE HRIMS now!
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-blue-100 leading-relaxed sm:text-base">
          Schedule a live demonstration with gCODE Technologies and see your
          workforce hierarchy, biometric attendance, approvals, and payroll in
          action.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Button
            type="button"
            variant="secondary"
            size="lg"
            onClick={() => openDemoModal()}
          >
            Get My Free Demo
            <ArrowRightIcon className="size-4" />
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-white/40 bg-transparent text-white hover:border-white hover:bg-white/10"
          >
            <Link href="/contact">Contact Sales Team</Link>
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
