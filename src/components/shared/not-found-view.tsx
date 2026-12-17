"use client";

import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";

import { Eyebrow } from "@/components/shared/eyebrow";
import { LocalizedLink } from "@/components/shared/localized-link";
import { Reveal } from "@/components/shared/motion";
import { Button } from "@/components/ui/button";
import { useT } from "@/i18n/client";
import { DEMO_CONTACT_HREF } from "@/lib/demo-link";

export function NotFoundView() {
  const { t } = useT("common");

  return (
    <section className="relative flex min-h-[72dvh] items-center overflow-hidden bg-institutional-hero pt-32 pb-20 text-white">
      <Reveal
        immediate
        className="relative z-10 mx-auto flex max-w-2xl flex-col items-center px-4 text-center sm:px-6"
      >
        <Eyebrow onDark>{t("notFound.eyebrow")}</Eyebrow>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
          {t("notFound.title")}
        </h1>
        <p className="mt-4 max-w-lg text-base text-white/85 leading-relaxed">
          {t("notFound.description")}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button asChild size="lg">
            <LocalizedLink href="/">
              <ArrowLeftIcon className="size-4" />
              <span>{t("notFound.returnHome")}</span>
            </LocalizedLink>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-white/40 bg-transparent text-white hover:border-white hover:bg-white hover:text-brand-secondary dark:hover:bg-white dark:hover:text-brand-secondary"
          >
            <LocalizedLink href={DEMO_CONTACT_HREF}>
              <span>{t("notFound.requestDemo")}</span>
              <ArrowRightIcon className="size-4 text-brand-primary" />
            </LocalizedLink>
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
