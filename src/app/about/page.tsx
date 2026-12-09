import {
  Building2Icon,
  CalendarIcon,
  MapPinIcon,
  ShieldCheckIcon,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";

import { CtaBanner } from "@/components/home/cta-banner";
import { ModuleIcon } from "@/components/shared/module-icon";
import {
  Reveal,
  ScrollSectionBand,
  StaggerGrid,
  StaggerItem,
} from "@/components/shared/motion";
import { PageBanner } from "@/components/shared/page-banner";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";

import { COMPANY_PILLARS } from "@/data/company";

export const metadata: Metadata = {
  title: "Our Story | About gCODE Technologies",
  description:
    "Learn about gCODE Technologies, our mission, local offices, and institutional software engineering principles.",
};

export default function AboutPage() {
  return (
    <>
      <PageBanner
        eyebrow={
          <>
            About <span className="normal-case">gCODE</span> Technologies
          </>
        }
        title="Our Story"
        description="An Ethiopian software engineering company building dependable, transparent digital infrastructure for public and enterprise institutions."
      />

      <section className="bg-surface py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <Reveal
              immediate
              direction="right"
              delay={0.08}
              className="lg:col-span-5"
            >
              <Card className="border-t-4 border-t-[#030359] p-7 sm:p-8 dark:border-t-[#f27c22]">
                <div className="border-b border-border pb-6">
                  <Image
                    src="/logo.png"
                    alt="gCODE Technologies"
                    width={176}
                    height={88}
                    priority
                    className="h-14 w-auto object-contain dark:hidden"
                  />
                  <Image
                    src="/logo-light.png"
                    alt="gCODE Technologies"
                    width={176}
                    height={88}
                    priority
                    className="hidden h-14 w-auto object-contain dark:block"
                  />
                  <p className="mt-3 text-xs font-bold uppercase tracking-widest text-[#030359] dark:text-[#fdba74]">
                    Software Engineering &amp; Enterprise Systems
                  </p>
                </div>

                <ul className="mt-6 space-y-3.5 text-sm text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <MapPinIcon className="mt-0.5 size-4 shrink-0 text-[#d15f0c] dark:text-[#f27c22]" />
                    <span>
                      Offices in{" "}
                      <strong className="text-foreground">Addis Ababa</strong>{" "}
                      &amp;{" "}
                      <strong className="text-foreground">Debre Birhan</strong>,
                      Ethiopia
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Building2Icon className="mt-0.5 size-4 shrink-0 text-[#d15f0c] dark:text-[#f27c22]" />
                    <span>
                      Serving ministries, public universities, diocesan offices,
                      and multi-branch organizations
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CalendarIcon className="mt-0.5 size-4 shrink-0 text-[#d15f0c] dark:text-[#f27c22]" />
                    <span>
                      Dedicated in-country engineering, migration &amp; support
                      specialists
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ShieldCheckIcon className="mt-0.5 size-4 shrink-0 text-[#d15f0c] dark:text-[#f27c22]" />
                    <span>
                      Engineered for data sovereignty, auditability &amp;
                      long-term institutional reliability
                    </span>
                  </li>
                </ul>
              </Card>
            </Reveal>

            <Reveal
              immediate
              direction="left"
              delay={0.14}
              className="space-y-4 lg:col-span-7"
            >
              <h2 className="text-3xl font-bold tracking-tight text-foreground">
                Built for civil service &amp; enterprise institutions.
              </h2>
              <p className="text-base text-muted-foreground leading-relaxed">
                gCODE Technologies was founded with a straightforward
                conviction: public institutions and growing organizations
                deserve enterprise software crafted around their actual
                regulations, languages, and operational realities—not adapted
                foreign templates.
              </p>
              <p className="text-base text-muted-foreground leading-relaxed">
                Our engineers, implementation specialists, and trainers partner
                closely with HR directors, finance officers, and IT leaders to
                replace manual spreadsheets and fragmented paper files with
                dependable, accountable digital workflows.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <ScrollSectionBand>
        <section
          id="principles"
          className="scroll-mt-24 bg-surface-container py-16 lg:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="mx-auto max-w-2xl space-y-3 text-center">
              <p className="text-[11px] font-bold uppercase tracking-widest text-[#030359] dark:text-[#fdba74]">
                Our Principles
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                How we work and build
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed sm:text-base">
                Our engineering and service standards guide every institutional
                engagement from first discovery to ongoing support.
              </p>
            </Reveal>

            <StaggerGrid className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {COMPANY_PILLARS.map((pillar, index) => (
                <StaggerItem key={pillar.id} interactive>
                  <Card className="flex h-full flex-col justify-between p-6 transition-colors hover:border-[#030359]/45 dark:hover:border-[#f27c22]/50">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex size-11 items-center justify-center bg-[#030359]/10 text-[#030359] dark:bg-[#f27c22]/15 dark:text-[#fdba74]">
                          <ModuleIcon
                            name={pillar.iconName}
                            className="size-5"
                          />
                        </div>
                        <span className="font-mono text-xs font-semibold text-muted-foreground">
                          0{index + 1}
                        </span>
                      </div>
                      <div className="space-y-2">
                        <CardTitle className="text-foreground">
                          {pillar.title}
                        </CardTitle>
                        <CardDescription>{pillar.description}</CardDescription>
                      </div>
                    </div>
                  </Card>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </section>
      </ScrollSectionBand>

      <ScrollSectionBand>
        <CtaBanner />
      </ScrollSectionBand>
    </>
  );
}
