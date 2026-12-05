import { CtaBanner } from "@/components/home/cta-banner";
import { EcosystemSection } from "@/components/home/ecosystem-section";
import { FaqSection } from "@/components/home/faq-section";
import { HeroSection } from "@/components/home/hero-section";
import { HighlightsSection } from "@/components/home/highlights-section";
import { PlatformStackSection } from "@/components/home/platform-stack-section";
import { RoiImpactSection } from "@/components/home/roi-impact-section";
import { RolesCarouselSection } from "@/components/home/roles-carousel-section";
import { SpotlightSection } from "@/components/home/spotlight-section";
import { TrustStripSection } from "@/components/home/trust-strip-section";
import { ScrollSectionBand } from "@/components/shared/motion";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustStripSection />
      <ScrollSectionBand>
        <HighlightsSection />
      </ScrollSectionBand>
      <ScrollSectionBand showDividerSweep={false}>
        <SpotlightSection />
      </ScrollSectionBand>
      <ScrollSectionBand>
        <PlatformStackSection />
      </ScrollSectionBand>
      <ScrollSectionBand>
        <RoiImpactSection />
      </ScrollSectionBand>
      <ScrollSectionBand>
        <EcosystemSection />
      </ScrollSectionBand>
      <ScrollSectionBand>
        <RolesCarouselSection />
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
