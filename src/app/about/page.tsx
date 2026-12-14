import {
  Building2Icon,
  CalendarIcon,
  MapPinIcon,
  ShieldCheckIcon,
} from "lucide-react";
import type { Metadata } from "next";

import { CtaBanner } from "@/components/home/cta-banner";
import { Eyebrow } from "@/components/shared/eyebrow";
import { ModuleIcon } from "@/components/shared/module-icon";
import {
  Reveal,
  ScrollSectionBand,
  StaggerGrid,
  StaggerItem,
} from "@/components/shared/motion";
import { PageBanner } from "@/components/shared/page-banner";
import { SectionHeader } from "@/components/shared/section-header";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";

import { COMPANY_PILLARS } from "@/data/company";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "About Us",
  description:
    "gCODE Technologies is a technology, consultancy, and learning company based in Debre Birhan & Addis Ababa, Ethiopia—bridging technology, academia, and industry.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageBanner
        eyebrow={
          <>
            About <span className="normal-case">gCODE</span> Technologies
          </>
        }
        title="Built on expertise, powered by purpose"
        description="We are a technology, consultancy, and learning company founded to close the gap between ambition and execution for organizations across Ethiopia and the wider region."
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
                <ul className="space-y-3.5 text-sm text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <MapPinIcon className="mt-0.5 size-4 shrink-0 text-[#f27c22]" />
                    <span>
                      Based in{" "}
                      <strong className="text-foreground">Debre Birhan</strong>{" "}
                      &amp;{" "}
                      <strong className="text-foreground">Addis Ababa</strong>,
                      Ethiopia
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CalendarIcon className="mt-0.5 size-4 shrink-0 text-[#f27c22]" />
                    <span>
                      Registered technology company established in{" "}
                      <strong className="text-foreground">January 2024</strong>
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Building2Icon className="mt-0.5 size-4 shrink-0 text-[#f27c22]" />
                    <span>
                      Serving governmental agencies, private enterprises, public
                      offices, and development sectors
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ShieldCheckIcon className="mt-0.5 size-4 shrink-0 text-[#f27c22]" />
                    <span>
                      Software engineering, system integration, IT consultancy,
                      and capacity-building programs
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
              <Eyebrow>Our Story · “Pioneering the path to tomorrow”</Eyebrow>
              <h2 className="text-3xl font-bold tracking-tight text-[#030359] dark:text-white">
                Bridging technology, academia, and industry.
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground">
                Registered in Debre Birhan, Ethiopia in January 2024, gCODE
                Technologies specializes in software development, digital
                transformation, and innovation-driven consultancy—delivering
                practical software systems, skill-building programs, and process
                improvement frameworks for public, private, and development
                institutions.
              </p>
              <p className="text-base leading-relaxed text-muted-foreground">
                Committed to bridging the digital divide and pioneering
                technology-driven solutions across the nation, our engineering
                and consultancy teams partner closely with institutions to turn
                complex operational mandates into dependable digital workflows.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <ScrollSectionBand>
        <section
          id="principles"
          className="bg-surface-container py-16 lg:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              eyebrow="Our Principles"
              title="How we work and build"
              description="Our engineering and service standards guide every institutional engagement from first discovery to ongoing support."
            />

            <StaggerGrid className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {COMPANY_PILLARS.map((pillar, index) => (
                <StaggerItem key={pillar.id} interactive>
                  <Card className="flex h-full flex-col justify-between p-6 transition-colors hover:border-[#030359]/45 dark:hover:border-[#f27c22]/50">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex size-11 items-center justify-center rounded-lg bg-[#030359]/10 text-[#030359] dark:bg-[#f27c22]/15 dark:text-[#f27c22]">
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
