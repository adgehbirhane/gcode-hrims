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
import { resolveLocale } from "@/i18n/config";
import { localizeHref } from "@/i18n/routing";
import { getT } from "@/i18n/server";
import { languageAlternates } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lng: string }>;
}): Promise<Metadata> {
  const { lng } = await params;
  const locale = resolveLocale(lng);
  return {
    alternates: {
      canonical: localizeHref("/", locale),
      languages: languageAlternates("/"),
    },
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ lng: string }>;
}) {
  const { lng } = await params;
  const locale = resolveLocale(lng);
  const { t } = await getT("home", { lng: locale });

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => {
      const bullets = t(`faq.items.${item.id}.bullets`, {
        returnObjects: true,
        defaultValue: [],
      }) as string[];
      const answer = t(`faq.items.${item.id}.answer`);
      return {
        "@type": "Question",
        name: t(`faq.items.${item.id}.question`),
        acceptedAnswer: {
          "@type": "Answer",
          text: [answer, ...(Array.isArray(bullets) ? bullets : [])].join(" "),
        },
      };
    }),
  };

  return (
    <>
      <JsonLd data={faqSchema} />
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
