import type { Metadata } from "next";

import { CapabilitiesSection } from "@/components/home/capabilities-section";
import { CustomersMarqueeSection } from "@/components/home/customers-marquee-section";
import { DeliveryMethodologySection } from "@/components/home/delivery-methodology-section";
import { FaqSection } from "@/components/home/faq-section";
import { HeroSection } from "@/components/home/hero-section";
import { LifecycleWorkflowSection } from "@/components/home/lifecycle-workflow-section";
import { JsonLd } from "@/components/shared/json-ld";
import { ScrollSectionBand } from "@/components/shared/motion";
import { FAQ_ITEMS } from "@/data/faq";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: [item.answer, ...(item.bullets ?? [])].join(" "),
    },
  })),
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={FAQ_SCHEMA} />
      <HeroSection />
      <LifecycleWorkflowSection />
      <ScrollSectionBand>
        <CapabilitiesSection />
      </ScrollSectionBand>
      <ScrollSectionBand>
        <DeliveryMethodologySection />
      </ScrollSectionBand>
      <ScrollSectionBand>
        <FaqSection />
      </ScrollSectionBand>
      <ScrollSectionBand>
        <CustomersMarqueeSection />
      </ScrollSectionBand>
    </>
  );
}
