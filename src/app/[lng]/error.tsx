"use client";

import { ArrowLeftIcon, RotateCwIcon } from "lucide-react";

import { Eyebrow } from "@/components/shared/eyebrow";
import { LocalizedLink } from "@/components/shared/localized-link";
import { Reveal } from "@/components/shared/motion";
import { Button } from "@/components/ui/button";
import { useT } from "@/i18n/client";

export default function GlobalError({
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  const { t } = useT("common");

  return (
    <section className="relative flex min-h-[75dvh] items-center bg-institutional-hero pt-28 pb-20 text-white">
      <Reveal
        immediate
        className="relative mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8"
      >
        <Eyebrow onDark className="justify-center">
          {t("error.eyebrow")}
        </Eyebrow>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
          {t("error.title")}
        </h1>
        <p className="mt-3 text-base text-white/85 leading-relaxed">
          {t("error.description")}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button type="button" size="lg" onClick={() => retry()}>
            <RotateCwIcon className="size-4" />
            <span>{t("error.tryAgain")}</span>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-white/40 bg-transparent text-white hover:border-white hover:bg-white hover:text-brand-secondary dark:hover:bg-white dark:hover:text-brand-secondary"
          >
            <LocalizedLink href="/">
              <ArrowLeftIcon className="size-4" />
              <span>{t("error.returnHome")}</span>
            </LocalizedLink>
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
