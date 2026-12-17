import {
  CheckCircle2Icon,
  DatabaseIcon,
  FileCheckIcon,
  LockIcon,
  ServerIcon,
} from "lucide-react";
import type { Metadata } from "next";

import { CtaBanner } from "@/components/home/cta-banner";
import { Eyebrow } from "@/components/shared/eyebrow";
import {
  Reveal,
  ScrollSectionBand,
  StaggerGrid,
  StaggerItem,
} from "@/components/shared/motion";
import { PageBanner } from "@/components/shared/page-banner";
import { SectionHeader } from "@/components/shared/section-header";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { resolveLocale } from "@/i18n/config";
import { getT } from "@/i18n/server";
import { pageMetadata } from "@/lib/metadata";

const CONTROL_ICONS = [
  ServerIcon,
  DatabaseIcon,
  LockIcon,
  FileCheckIcon,
] as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lng: string }>;
}): Promise<Metadata> {
  const { lng } = await params;
  const locale = resolveLocale(lng);
  const { t } = await getT("pages", { lng: locale });

  return pageMetadata({
    title: t("security.meta.title"),
    description: t("security.meta.description"),
    path: "/security",
    lng: locale,
  });
}

export default async function SecurityPage({
  params,
}: {
  params: Promise<{ lng: string }>;
}) {
  const { lng } = await params;
  const locale = resolveLocale(lng);
  const { t } = await getT("pages", { lng: locale });

  const controls = t("security.controls", { returnObjects: true }) as {
    title: string;
    description: string;
  }[];
  const guarantees = t("security.readiness.guarantees", {
    returnObjects: true,
  }) as string[];

  return (
    <>
      <PageBanner
        eyebrow={t("security.banner.eyebrow")}
        title={t("security.banner.title")}
        description={t("security.banner.description")}
      />

      <section className="bg-surface py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={t("security.header.eyebrow")}
            title={t("security.header.title")}
            description={t("security.header.description")}
          />

          <StaggerGrid className="mt-12 grid gap-6 sm:grid-cols-2">
            {(Array.isArray(controls) ? controls : []).map((control, index) => {
              const Icon = CONTROL_ICONS[index] ?? ServerIcon;
              return (
                <StaggerItem key={control.title} interactive>
                  <Card className="flex h-full flex-col justify-between p-7 transition-colors hover:border-brand-secondary/45 dark:hover:border-brand-primary/50">
                    <div className="space-y-3.5">
                      <div className="flex size-11 items-center justify-center rounded-lg bg-brand-secondary/10 text-brand-secondary dark:bg-brand-primary/15 dark:text-brand-primary">
                        <Icon className="size-5" />
                      </div>
                      <CardTitle>{control.title}</CardTitle>
                      <CardDescription>{control.description}</CardDescription>
                    </div>
                  </Card>
                </StaggerItem>
              );
            })}
          </StaggerGrid>

          <Reveal className="mt-12 rounded-2xl border border-border bg-card p-7 shadow-[var(--elevation-1)] sm:p-9">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl space-y-2">
                <Eyebrow>{t("security.readiness.eyebrow")}</Eyebrow>
                <h3 className="text-2xl font-bold tracking-tight text-foreground">
                  {t("security.readiness.title")}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {t("security.readiness.description")}
                </p>
              </div>
              <ul className="grid gap-2.5 sm:grid-cols-2 lg:max-w-xl">
                {(Array.isArray(guarantees) ? guarantees : []).map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-lg border border-border/80 bg-surface-container-low p-3 text-xs font-medium text-foreground"
                  >
                    <CheckCircle2Icon className="mt-0.5 size-4 shrink-0 text-brand-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <ScrollSectionBand>
        <CtaBanner />
      </ScrollSectionBand>
    </>
  );
}
