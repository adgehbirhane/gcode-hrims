"use client";

import { ArrowRightIcon } from "lucide-react";

import { useDemoModal } from "@/components/shared/demo-modal-provider";
import { LocalizedLink } from "@/components/shared/localized-link";
import { Reveal } from "@/components/shared/motion";
import { Button } from "@/components/ui/button";
import { useT } from "@/i18n/client";

interface CtaBannerProps {
  secondaryHref?: string;
  secondaryLabel?: string;
}

export function CtaBanner({
  secondaryHref = "/contact",
  secondaryLabel,
}: CtaBannerProps) {
  const { t } = useT("common");
  const { openDemoModal } = useDemoModal();

  return (
    <section className="bg-surface px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <Reveal className="mx-auto flex max-w-7xl flex-col gap-8 rounded-2xl bg-brand-secondary p-8 text-white sm:p-12 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-balance text-white sm:text-4xl">
            {t("ctaBanner.title")}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/75">
            {t("ctaBanner.description")}
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          <Button type="button" size="lg" onClick={() => openDemoModal()}>
            {t("ctaBanner.primaryCta")}
            <ArrowRightIcon className="size-4" />
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-white/30 bg-transparent text-white hover:border-white hover:bg-white hover:text-brand-secondary dark:hover:bg-white dark:hover:text-brand-secondary"
          >
            <LocalizedLink href={secondaryHref}>
              {secondaryLabel ?? t("ctaBanner.secondaryCta")}
            </LocalizedLink>
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
