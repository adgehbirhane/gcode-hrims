"use client";

import { ArrowRightIcon, CheckCircle2Icon } from "lucide-react";

import { Eyebrow } from "@/components/shared/eyebrow";
import { LocalizedLink } from "@/components/shared/localized-link";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/shared/motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

import { FAQ_ITEMS } from "@/data/faq";
import { useT } from "@/i18n/client";

export function FaqSection() {
  const { t } = useT("home");

  return (
    <section id="faq" className="bg-surface-container py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-4">
          <Reveal className="lg:sticky lg:top-28">
            <Eyebrow>{t("faq.eyebrow")}</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-brand-secondary sm:text-[2.6rem] sm:leading-[1.12] dark:text-white">
              {t("faq.title")}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              {t("faq.description")}
            </p>
            <Button asChild variant="secondary" className="mt-8">
              <LocalizedLink href="/contact">
                {t("faq.ctaLabel")}
                <ArrowRightIcon className="size-4" />
              </LocalizedLink>
            </Button>
          </Reveal>
        </div>

        <Accordion type="single" collapsible className="lg:col-span-8">
          <StaggerGrid className="space-y-3">
            {FAQ_ITEMS.map((item) => {
              const bullets = item.bullets
                ? (t(`faq.items.${item.id}.bullets`, {
                    returnObjects: true,
                  }) as string[])
                : undefined;

              return (
                <StaggerItem key={item.id}>
                  <AccordionItem value={item.id}>
                    <AccordionTrigger>
                      {t(`faq.items.${item.id}.question`)}
                    </AccordionTrigger>
                    <AccordionContent>
                      <p>{t(`faq.items.${item.id}.answer`)}</p>
                      {Array.isArray(bullets) && bullets.length > 0 ? (
                        <ul className="mt-3 space-y-2">
                          {bullets.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex items-center gap-2 text-foreground"
                            >
                              <CheckCircle2Icon className="size-4 shrink-0 text-brand-primary" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </AccordionContent>
                  </AccordionItem>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </Accordion>
      </div>
    </section>
  );
}
