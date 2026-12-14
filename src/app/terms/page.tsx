import type { Metadata } from "next";
import Link from "next/link";

import { CtaBanner } from "@/components/home/cta-banner";
import { Reveal, ScrollSectionBand } from "@/components/shared/motion";
import { PageBanner } from "@/components/shared/page-banner";
import { SITE_CONFIG } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Terms of Service",
  description:
    "Website terms of use and institutional licensing overview for gCODE HRMS by gCODE Technologies.",
  path: "/terms",
});

const TERMS_SECTIONS = [
  {
    heading: "1. Website Scope & Purpose",
    paragraphs: [
      "This website provides product information, architectural overviews, pricing bands, and demonstration scheduling for gCODE HRMS, engineered by gCODE Technologies.",
      "Information presented on this website is intended for institutional evaluation and does not replace a signed software licensing or service level agreement.",
    ],
  },
  {
    heading: "2. Institutional Licensing & Deployments",
    paragraphs: [
      "Production deployments of gCODE HRMS—including Core, Pro, and Enterprise Sovereign editions—are governed by separate written master service, licensing, and support agreements executed between gCODE Technologies and each client institution.",
    ],
  },
  {
    heading: "3. Intellectual Property",
    paragraphs: [
      "All gCODE HRMS trademarks, software architecture descriptions, editorial articles, and visual materials published on this site remain the intellectual property of gCODE Technologies unless otherwise attributed.",
    ],
  },
  {
    heading: "4. Contact Information",
    paragraphs: [
      `Questions regarding these terms or institutional procurement agreements may be directed to ${SITE_CONFIG.salesEmail} or ${SITE_CONFIG.email}.`,
    ],
  },
] as const;

export default function TermsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Trust & Legal"
        title="Terms of Service"
        description="Terms governing the use of the gCODE HRMS product website and institutional evaluation services."
      />

      <section className="bg-surface py-14 lg:py-20">
        <div className="mx-auto max-w-4xl space-y-8 px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Last Updated: December 2026 · {SITE_CONFIG.companyName}
          </p>

          {TERMS_SECTIONS.map((section) => (
            <Reveal
              key={section.heading}
              className="space-y-3 border-b border-border pb-6 last:border-b-0"
            >
              <h2 className="text-xl font-bold tracking-tight text-foreground">
                {section.heading}
              </h2>
              {section.paragraphs.map((text) => (
                <p
                  key={text}
                  className="text-sm leading-relaxed text-muted-foreground sm:text-base"
                >
                  {text}
                </p>
              ))}
            </Reveal>
          ))}

          <div className="pt-2 text-sm text-muted-foreground">
            See also our{" "}
            <Link
              href="/privacy"
              className="font-semibold text-[#030359] hover:underline dark:text-[#f27c22]"
            >
              Privacy Policy
            </Link>{" "}
            and{" "}
            <Link
              href="/security"
              className="font-semibold text-[#030359] hover:underline dark:text-[#f27c22]"
            >
              Security Architecture
            </Link>
            .
          </div>
        </div>
      </section>

      <ScrollSectionBand>
        <CtaBanner />
      </ScrollSectionBand>
    </>
  );
}
