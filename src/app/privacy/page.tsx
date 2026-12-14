import type { Metadata } from "next";
import Link from "next/link";

import { CtaBanner } from "@/components/home/cta-banner";
import { Reveal, ScrollSectionBand } from "@/components/shared/motion";
import { PageBanner } from "@/components/shared/page-banner";
import { SITE_CONFIG } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How gCODE Technologies collects, uses, and protects institutional inquiry information on the gCODE HRMS website.",
  path: "/privacy",
});

const POLICY_SECTIONS = [
  {
    heading: "1. Information We Collect on This Website",
    paragraphs: [
      "When you request a live demonstration, institutional quote, or technical walkthrough through our forms, we collect the contact and organizational details you choose to provide—such as your name, work email address, phone number, institution name, workforce scale, and deployment preference.",
      "We do not sell, rent, or trade institutional contact information to third parties.",
    ],
  },
  {
    heading: "2. How Inquiry Data Is Used",
    paragraphs: [
      "Information submitted via our contact and demo forms is used solely by gCODE Technologies solutions specialists to prepare a tailored product demonstration, scope implementation requirements, and communicate with your institution.",
    ],
  },
  {
    heading: "3. Institutional HRMS Platform Data Ownership",
    paragraphs: [
      "When an organization deploys gCODE HRMS in production—whether on-premise or in managed cloud—all personnel dossiers, biometric attendance records, leave histories, and payroll ledgers remain under the exclusive ownership and governance of the client institution.",
    ],
  },
  {
    heading: "4. Retention & Contact",
    paragraphs: [
      `To request updates, corrections, or removal of inquiry records submitted through this website, contact our team at ${SITE_CONFIG.email} or ${SITE_CONFIG.salesEmail}.`,
    ],
  },
] as const;

export default function PrivacyPage() {
  return (
    <>
      <PageBanner
        eyebrow="Trust & Legal"
        title="Privacy Policy"
        description="Clear commitments on how gCODE Technologies handles website inquiries and respects institutional data sovereignty."
      />

      <section className="bg-surface py-14 lg:py-20">
        <div className="mx-auto max-w-4xl space-y-8 px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Last Updated: December 2026 · {SITE_CONFIG.companyName}
          </p>

          {POLICY_SECTIONS.map((section) => (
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
            Review our{" "}
            <Link
              href="/security"
              className="font-semibold text-[#030359] hover:underline dark:text-[#f27c22]"
            >
              Security &amp; Data Sovereignty Architecture
            </Link>{" "}
            or{" "}
            <Link
              href="/terms"
              className="font-semibold text-[#030359] hover:underline dark:text-[#f27c22]"
            >
              Terms of Service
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
