import { CheckCircle2Icon } from "lucide-react";
import type { Metadata } from "next";

import { DemoRequestForm } from "@/components/forms/demo-request-form";
import { CtaBanner } from "@/components/home/cta-banner";
import { FaqSection } from "@/components/home/faq-section";
import { PricingEstimator } from "@/components/pricing/pricing-estimator";
import { Reveal, ScrollSectionBand } from "@/components/shared/motion";

export const metadata: Metadata = {
  title: "Plans and Pricing",
  description:
    "Explore gCODE HRIMS Core, Pro, and Enterprise Sovereign plans—and request a custom institutional price quote.",
};

export default function PricingPage() {
  return (
    <>
      <section
        id="scroll-to-form"
        className="relative overflow-hidden bg-institutional-hero pt-28 pb-16 text-foreground transition-colors duration-300 dark:text-white sm:pt-32 lg:pt-36 lg:pb-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-blueprint-grid opacity-75 dark:opacity-50"
        />

        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <Reveal
            immediate
            direction="right"
            className="space-y-6 lg:col-span-7"
          >
            <h1 className="text-4xl font-bold tracking-tight text-foreground dark:text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.15]">
              Get gCODE HRIMS
              <br />
              <span className="underline decoration-secondary decoration-4 underline-offset-8">
                Plans and Pricing
              </span>
            </h1>

            <ul className="space-y-4 pt-2 text-base text-muted-foreground dark:text-blue-100">
              <li className="flex items-start gap-3">
                <CheckCircle2Icon className="mt-0.5 size-5 shrink-0 text-secondary" />
                <span>
                  <strong className="font-bold text-foreground dark:text-white">
                    Comprehensive.
                  </strong>{" "}
                  Take care of everything HR, biometric attendance, approvals,
                  and payroll in one platform.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2Icon className="mt-0.5 size-5 shrink-0 text-secondary" />
                <span>
                  <strong className="font-bold text-foreground dark:text-white">
                    Flexible.
                  </strong>{" "}
                  Find the perfect fit with Core, Pro, and Enterprise Sovereign
                  plans plus modular add-ons.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2Icon className="mt-0.5 size-5 shrink-0 text-secondary" />
                <span>
                  <strong className="font-bold text-foreground dark:text-white">
                    Predictable licensing.
                  </strong>{" "}
                  Transparent institutional tiers scaled by active workforce
                  size and hosting preference.
                </span>
              </li>
            </ul>
          </Reveal>

          <Reveal
            immediate
            direction="left"
            delay={0.12}
            className="lg:col-span-5"
          >
            <div className="border border-border bg-card p-6 text-foreground shadow-[var(--elevation-5)] dark:border-white/20 sm:p-7">
              <h2 className="mb-4 text-xl font-bold text-foreground">
                Get Pricing
              </h2>
              <DemoRequestForm compact />
            </div>
          </Reveal>
        </div>
      </section>

      <ScrollSectionBand>
        <PricingEstimator />
      </ScrollSectionBand>
      <ScrollSectionBand>
        <FaqSection />
      </ScrollSectionBand>
      <ScrollSectionBand>
        <CtaBanner />
      </ScrollSectionBand>
    </>
  );
}
