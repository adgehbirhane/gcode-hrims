import { CapabilitiesSection } from "@/components/home/capabilities-section";
import { CustomersMarqueeSection } from "@/components/home/customers-marquee-section";
import { DeliveryMethodologySection } from "@/components/home/delivery-methodology-section";
import { FaqSection } from "@/components/home/faq-section";
import { HeroSection } from "@/components/home/hero-section";
import { LifecycleWorkflowSection } from "@/components/home/lifecycle-workflow-section";
import { ScrollSectionBand } from "@/components/shared/motion";

export default function HomePage() {
  return (
    <>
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
