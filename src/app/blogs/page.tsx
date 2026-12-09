import type { Metadata } from "next";

import { BlogsExplorer } from "@/components/blogs/blogs-explorer";
import { CtaBanner } from "@/components/home/cta-banner";
import { ScrollSectionBand } from "@/components/shared/motion";
import { PageBanner } from "@/components/shared/page-banner";

export const metadata: Metadata = {
  title: "Blogs & Insights",
  description:
    "Product engineering notes, implementation best practices, and civil service & enterprise HRMS insights from the gCODE HRMS team.",
};

export default function BlogsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Engineering & Product Insights"
        title="Insights & Engineering Updates"
        description="Practical engineering notes on 5-tier workforce governance, biometric attendance sync, 4-language dual-calendar localization, and double-entry payroll in gCODE HRMS."
      />
      <ScrollSectionBand>
        <BlogsExplorer />
      </ScrollSectionBand>
      <ScrollSectionBand>
        <CtaBanner topFillClassName="fill-surface" />
      </ScrollSectionBand>
    </>
  );
}
