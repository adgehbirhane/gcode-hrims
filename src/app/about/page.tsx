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
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { COMPANY_PILLARS, IMPLEMENTATION_PHASES } from "@/data/company";

export const metadata: Metadata = {
  title: "Our Story | About gCODE Technologies",
  description:
    "Learn about gCODE Technologies, our story, principles, and 4-phase methodology for deploying gCODE HRIMS.",
};

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-surface-container pt-28 pb-16 sm:pt-32 lg:pt-36 lg:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal immediate className="mx-auto max-w-2xl space-y-3 text-center">
            <Badge variant="gold">
              About <span className="normal-case">gCODE</span> Technologies
            </Badge>
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Our Story
            </h1>
            <p className="text-base text-muted-foreground leading-relaxed">
              Building transparent, localized, and audit-ready workforce
              infrastructure for civil service and enterprise institutions.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:items-center">
            <Reveal
              immediate
              direction="right"
              delay={0.08}
              className="lg:col-span-6"
            >
              <div className="relative aspect-[3/2] w-full overflow-hidden border border-border bg-[#030359] shadow-[var(--elevation-3)]">
                <Image
                  src="/images/announcement-org.svg"
                  alt="gCODE HRIMS organizational hierarchy and workforce directory"
                  fill
                  priority
                  className="object-contain"
                />
              </div>
            </Reveal>

            <Reveal
              immediate
              direction="left"
              delay={0.14}
              className="space-y-4 lg:col-span-6"
            >
              <h2 className="text-3xl font-bold tracking-tight text-[#030359] dark:text-white">
                Built for civil service &amp; enterprise institutions.
              </h2>
              <p className="text-base text-muted-foreground leading-relaxed">
                gCODE Technologies created gCODE HRIMS with a clear mission: to
                free HR officers, finance teams, and institutional leaders from
                fragmented spreadsheets and paper bottlenecks. We empower public
                ministries, universities, regional administrations, and growing
                enterprises to simplify complex personnel processes so teams can
                focus on supporting their people.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <ScrollSectionBand>
        <section className="bg-background py-16 lg:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
            <Reveal
              direction="right"
              className="order-2 space-y-4 lg:order-1 lg:col-span-6"
            >
              <h2 className="text-3xl font-bold tracking-tight text-foreground">
                Accurate records power accountable teams.
              </h2>
              <p className="text-base text-muted-foreground leading-relaxed">
                Every public service mandate and organizational milestone
                depends on an engaged, well-supported workforce. Accountability,
                retention, and timely service delivery start with accurate
                records and transparent workflows.
              </p>
              <p className="text-base text-muted-foreground leading-relaxed">
                With gCODE HRIMS, HR professionals and department leaders spend
                less time reconciling attendance logs or chasing signatures—and
                more time building capable, motivated teams.
              </p>
            </Reveal>

            <Reveal
              direction="left"
              delay={0.08}
              className="order-1 lg:order-2 lg:col-span-6"
            >
              <div className="relative aspect-[2/1] w-full overflow-hidden border border-border bg-white shadow-brand-edge">
                <Image
                  src="/images/hero-desktop-dashboard.png"
                  alt="gCODE HRIMS personnel records and staff profiles"
                  fill
                  className="object-contain"
                />
              </div>
            </Reveal>
          </div>
        </section>
      </ScrollSectionBand>

      <ScrollSectionBand>
        <section className="bg-surface-container py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <Reveal direction="right" className="space-y-4 lg:col-span-5">
                <h2 className="text-3xl font-bold tracking-tight text-foreground">
                  Engineering standards that endure.
                </h2>
                <p className="text-base text-muted-foreground leading-relaxed">
                  Our engineering and service values inform everything we build
                  at gCODE Technologies—setting the standard for reliability,
                  security, local relevance, and long-term partnership with
                  every institution we serve.
                </p>
              </Reveal>

              <Reveal direction="left" delay={0.08} className="lg:col-span-7">
                <div className="relative aspect-[2/1] w-full overflow-hidden border border-border bg-white shadow-[var(--elevation-3)]">
                  <Image
                    src="/images/hero-desktop-employee-profile.png"
                    alt="gCODE HRIMS institutional command center"
                    fill
                    className="object-contain"
                  />
                </div>
              </Reveal>
            </div>

            <StaggerGrid className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {COMPANY_PILLARS.map((pillar) => (
                <StaggerItem key={pillar.id} interactive>
                  <Card className="h-full border-t-4 border-t-[#030359] dark:border-t-[#f27c22]">
                    <CardHeader>
                      <div className="flex size-11 items-center justify-center bg-[#030359]/10 text-[#030359] dark:bg-[#f27c22]/15 dark:text-[#fdba74]">
                        <ModuleIcon name={pillar.iconName} className="size-5" />
                      </div>
                      <CardTitle className="pt-2 text-lg">
                        {pillar.title}
                      </CardTitle>
                      <CardDescription>{pillar.description}</CardDescription>
                    </CardHeader>
                  </Card>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </section>
      </ScrollSectionBand>

      <ScrollSectionBand>
        <section id="methodology" className="bg-background py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="mx-auto max-w-2xl space-y-3 text-center">
              <p className="text-xs font-bold uppercase tracking-widest text-[#030359] dark:text-[#fdba74]">
                Rollout Methodology
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-foreground">
                A Structured 4-Phase Institutional Onboarding Path
              </h2>
              <p className="text-base text-muted-foreground leading-relaxed">
                From organizational mapping and records verification to workflow
                alignment and hands-on team training.
              </p>
            </Reveal>

            <StaggerGrid className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {IMPLEMENTATION_PHASES.map((item) => (
                <StaggerItem key={item.phase} interactive>
                  <Card className="h-full border-t-4 border-t-[#f27c22]">
                    <CardHeader>
                      <p className="text-2xl font-bold text-[#d15f0c] dark:text-[#fdba74]">
                        {item.phase}
                      </p>
                      <CardTitle className="mt-1 text-lg">
                        {item.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm text-muted-foreground leading-relaxed">
                      {item.description}
                    </CardContent>
                  </Card>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </section>
      </ScrollSectionBand>

      <ScrollSectionBand>
        <CtaBanner topFillClassName="fill-background" />
      </ScrollSectionBand>
    </>
  );
}
