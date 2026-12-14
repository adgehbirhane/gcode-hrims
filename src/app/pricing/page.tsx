import type { Metadata } from "next";

import { CtaBanner } from "@/components/home/cta-banner";
import { FaqSection } from "@/components/home/faq-section";
import { PricingEstimator } from "@/components/pricing/pricing-estimator";
import { ScrollSectionBand } from "@/components/shared/motion";
import { PageBanner } from "@/components/shared/page-banner";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Plans and Pricing",
  description:
    "Explore gCODE HRMS Core, Pro, and Enterprise Sovereign editions—and request a custom institutional quote.",
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <>
      <PageBanner
        eyebrow="Plans & Licensing"
        title="Plans & Licensing Built for Every Institution"
        description="Predictable licensing scaled to your active workforce, selected modules, and preferred hosting environment—cloud or on-premise sovereign."
      />

      <PricingEstimator />
      <ScrollSectionBand>
        <FaqSection />
      </ScrollSectionBand>
      <ScrollSectionBand>
        <CtaBanner />
      </ScrollSectionBand>
    </>
  );
}
