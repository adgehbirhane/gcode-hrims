"use client";

import { ArrowRightIcon } from "lucide-react";

import { useDemoModal } from "@/components/shared/demo-modal-provider";
import { LocalizedLink } from "@/components/shared/localized-link";
import { ModuleIcon } from "@/components/shared/module-icon";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/shared/motion";
import { SectionHeader } from "@/components/shared/section-header";
import { Button } from "@/components/ui/button";

import { ROI_METRICS } from "@/data/company";
import { PLATFORM_CAPABILITIES } from "@/data/modules";
import { useT } from "@/i18n/client";

export function CapabilitiesSection() {
  const { t } = useT("home");
  const { openDemoModal } = useDemoModal();

  return (
    <section
      id="capabilities"
      className="bg-brand-secondary py-20 text-white lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          onDark
          eyebrow={t("capabilities.eyebrow")}
          title={t("capabilities.title")}
          description={t("capabilities.description")}
        />

        <div className="mt-14 border border-white/15">
          <StaggerGrid className="grid gap-px bg-white/15 sm:grid-cols-2 lg:grid-cols-3">
            {PLATFORM_CAPABILITIES.map((item) => (
              <StaggerItem key={item.id} className="bg-brand-secondary">
                <div
                  id={item.id}
                  className="group h-full scroll-mt-24 p-8 transition-colors hover:bg-white/[0.06]"
                >
                  <ModuleIcon
                    name={item.iconName}
                    className="size-7 text-brand-primary"
                  />
                  <h3 className="mt-6 text-lg font-bold tracking-tight text-white">
                    {t(`capabilities.items.${item.id}.title`)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">
                    {t(`capabilities.items.${item.id}.description`)}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <div className="grid divide-y divide-white/15 border-t-2 border-brand-primary bg-white/[0.06] md:grid-cols-3 md:divide-x md:divide-y-0">
            {ROI_METRICS.map((metric, index) => (
              <Reveal key={metric.id} delay={index * 0.1} className="p-8">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-primary">
                  {t(`capabilities.roiMetrics.${metric.id}.category`)}
                </p>
                <h3 className="mt-3 text-xl font-bold tracking-tight text-white">
                  {t(`capabilities.roiMetrics.${metric.id}.highlight`)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  {t(`capabilities.roiMetrics.${metric.id}.description`)}
                </p>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal
          delay={0.08}
          className="mt-10 flex flex-wrap justify-center gap-3"
        >
          <Button
            type="button"
            size="lg"
            onClick={() =>
              openDemoModal([t("capabilities.walkthroughInterest")])
            }
          >
            {t("capabilities.primaryCta")}
            <ArrowRightIcon className="size-4" />
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-white/30 bg-transparent text-white hover:border-white hover:bg-white hover:text-brand-secondary dark:hover:bg-white dark:hover:text-brand-secondary"
          >
            <LocalizedLink href="/pricing">
              {t("capabilities.secondaryCta")}
            </LocalizedLink>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
