import {
  ClockIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  ShieldCheckIcon,
} from "lucide-react";
import type { Metadata } from "next";

import { DemoRequestForm } from "@/components/forms/demo-request-form";
import { CtaBanner } from "@/components/home/cta-banner";
import { FaqSection } from "@/components/home/faq-section";
import { Reveal, ScrollSectionBand } from "@/components/shared/motion";
import { PageBanner } from "@/components/shared/page-banner";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact & Live Demo",
  description:
    "Contact gCODE Technologies to schedule a tailored gCODE HRIMS demonstration for your institution.",
};

export default function ContactPage() {
  return (
    <>
      <PageBanner
        eyebrow="Live Walkthrough"
        title="Schedule a Tailored gCODE HRIMS Demonstration"
        description="Meet with gCODE Technologies specialists to see how gCODE HRIMS streamlines workforce records, biometric attendance, approvals, and payroll for your institution."
      />

      <ScrollSectionBand>
        <section className="mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8">
          <Reveal
            immediate
            direction="right"
            delay={0.08}
            className="space-y-6 lg:col-span-5"
          >
            <Card>
              <CardHeader className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <CardTitle className="text-lg">
                    gCODE Technologies Desk
                  </CardTitle>
                  <Badge variant="gold">
                    <ClockIcon className="size-3" />1 Business Day SLA
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4 text-sm text-muted-foreground">
                <a
                  href={`mailto:${SITE_CONFIG.salesEmail}`}
                  className="flex items-center gap-3 transition-colors hover:text-[#030359] dark:hover:text-[#fdba74]"
                >
                  <MailIcon className="size-4 text-[#d15f0c] dark:text-[#f27c22]" />
                  <span>{SITE_CONFIG.salesEmail}</span>
                </a>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex items-center gap-3 transition-colors hover:text-[#030359] dark:hover:text-[#fdba74]"
                >
                  <MailIcon className="size-4 text-[#d15f0c] dark:text-[#f27c22]" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
                <a
                  href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-3 transition-colors hover:text-[#030359] dark:hover:text-[#fdba74]"
                >
                  <PhoneIcon className="size-4 text-[#d15f0c] dark:text-[#f27c22]" />
                  <span>{SITE_CONFIG.phone}</span>
                </a>
                <a
                  href={`tel:${SITE_CONFIG.secondaryPhone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-3 transition-colors hover:text-[#030359] dark:hover:text-[#fdba74]"
                >
                  <PhoneIcon className="size-4 text-[#d15f0c] dark:text-[#f27c22]" />
                  <span>{SITE_CONFIG.secondaryPhone}</span>
                </a>
                <div className="flex items-center gap-3">
                  <MapPinIcon className="size-4 text-[#d15f0c] dark:text-[#f27c22]" />
                  <span>{SITE_CONFIG.location}</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-t-4 border-t-[#030359] dark:border-t-[#f27c22]">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <ShieldCheckIcon className="size-5 text-[#030359] dark:text-[#fdba74]" />
                  What Your Demo Covers
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2.5 text-sm text-muted-foreground leading-relaxed">
                <p>
                  • Live tour of organizational structure &amp; staff registry
                </p>
                <p>
                  • Paperless leave, transfer &amp; multi-level approval
                  workflows
                </p>
                <p>
                  • Biometric attendance sync, staff ID issuance &amp; automated
                  payroll
                </p>
                <p>
                  • Cloud or on-premise deployment options &amp; rollout
                  timeline
                </p>
              </CardContent>
            </Card>
          </Reveal>

          <Reveal
            immediate
            direction="left"
            delay={0.14}
            className="lg:col-span-7"
          >
            <DemoRequestForm />
          </Reveal>
        </section>
      </ScrollSectionBand>

      <ScrollSectionBand>
        <FaqSection />
      </ScrollSectionBand>
      <ScrollSectionBand>
        <CtaBanner
          secondaryHref="/pricing"
          secondaryLabel="Explore Plans & Pricing"
        />
      </ScrollSectionBand>
    </>
  );
}
