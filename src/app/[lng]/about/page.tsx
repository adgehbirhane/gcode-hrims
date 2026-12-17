import {
  Building2Icon,
  CalendarIcon,
  MapPinIcon,
  ShieldCheckIcon,
} from "lucide-react";
import type { Metadata } from "next";
import { Trans } from "react-i18next/TransWithoutContext";

import { CtaBanner } from "@/components/home/cta-banner";
import { Eyebrow } from "@/components/shared/eyebrow";
import { ModuleIcon } from "@/components/shared/module-icon";
import {
  Reveal,
  ScrollSectionBand,
  StaggerGrid,
  StaggerItem,
} from "@/components/shared/motion";
import { PageBanner } from "@/components/shared/page-banner";
import { SectionHeader } from "@/components/shared/section-header";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";

import { COMPANY_PILLARS } from "@/data/company";
import { resolveLocale } from "@/i18n/config";
import { getT } from "@/i18n/server";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lng: string }>;
}): Promise<Metadata> {
  const { lng } = await params;
  const locale = resolveLocale(lng);
  const { t } = await getT("pages", { lng: locale });

  return pageMetadata({
    title: t("about.meta.title"),
    description: t("about.meta.description"),
    path: "/about",
    lng: locale,
  });
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ lng: string }>;
}) {
  const { lng } = await params;
  const locale = resolveLocale(lng);
  const { t } = await getT("pages", { lng: locale });

  return (
    <>
      <PageBanner
        eyebrow={
          <Trans
            t={t}
            i18nKey="about.banner.eyebrow"
            components={{
              brand: <span className="normal-case" />,
            }}
          />
        }
        title={t("about.banner.title")}
        description={t("about.banner.description")}
      />

      <section className="bg-surface py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <Reveal
              immediate
              direction="right"
              delay={0.08}
              className="lg:col-span-5"
            >
              <Card className="border-t-4 border-t-brand-secondary p-7 sm:p-8 dark:border-t-brand-primary">
                <ul className="space-y-3.5 text-sm text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <MapPinIcon className="mt-0.5 size-4 shrink-0 text-brand-primary" />
                    <span>
                      <Trans
                        t={t}
                        i18nKey="about.facts.location"
                        components={{
                          strong: <strong className="text-foreground" />,
                        }}
                      />
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CalendarIcon className="mt-0.5 size-4 shrink-0 text-brand-primary" />
                    <span>
                      <Trans
                        t={t}
                        i18nKey="about.facts.founded"
                        components={{
                          strong: <strong className="text-foreground" />,
                        }}
                      />
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Building2Icon className="mt-0.5 size-4 shrink-0 text-brand-primary" />
                    <span>{t("about.facts.sectors")}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ShieldCheckIcon className="mt-0.5 size-4 shrink-0 text-brand-primary" />
                    <span>{t("about.facts.services")}</span>
                  </li>
                </ul>
              </Card>
            </Reveal>

            <Reveal
              immediate
              direction="left"
              delay={0.14}
              className="space-y-4 lg:col-span-7"
            >
              <Eyebrow>{t("about.story.eyebrow")}</Eyebrow>
              <h2 className="text-3xl font-bold tracking-tight text-brand-secondary dark:text-white">
                {t("about.story.title")}
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground">
                {t("about.story.p1")}
              </p>
              <p className="text-base leading-relaxed text-muted-foreground">
                {t("about.story.p2")}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <ScrollSectionBand>
        <section
          id="principles"
          className="bg-surface-container py-16 lg:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              eyebrow={t("about.principles.eyebrow")}
              title={t("about.principles.title")}
              description={t("about.principles.description")}
            />

            <StaggerGrid className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {COMPANY_PILLARS.map((pillar, index) => (
                <StaggerItem key={pillar.id} interactive>
                  <Card className="flex h-full flex-col justify-between p-6 transition-colors hover:border-brand-secondary/45 dark:hover:border-brand-primary/50">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex size-11 items-center justify-center rounded-lg bg-brand-secondary/10 text-brand-secondary dark:bg-brand-primary/15 dark:text-brand-primary">
                          <ModuleIcon
                            name={pillar.iconName}
                            className="size-5"
                          />
                        </div>
                        <span className="font-mono text-xs font-semibold text-muted-foreground">
                          0{index + 1}
                        </span>
                      </div>
                      <div className="space-y-2">
                        <CardTitle className="text-foreground">
                          {t(`about.principles.pillars.${pillar.id}.title`)}
                        </CardTitle>
                        <CardDescription>
                          {t(
                            `about.principles.pillars.${pillar.id}.description`,
                          )}
                        </CardDescription>
                      </div>
                    </div>
                  </Card>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </section>
      </ScrollSectionBand>

      <ScrollSectionBand>
        <CtaBanner />
      </ScrollSectionBand>
    </>
  );
}
