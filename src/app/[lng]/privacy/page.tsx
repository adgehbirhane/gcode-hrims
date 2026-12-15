import type { Metadata } from "next";
import { Trans } from "react-i18next/TransWithoutContext";

import { CtaBanner } from "@/components/home/cta-banner";
import { LocalizedLink } from "@/components/shared/localized-link";
import { Reveal, ScrollSectionBand } from "@/components/shared/motion";
import { PageBanner } from "@/components/shared/page-banner";
import { SITE_CONFIG } from "@/data/site";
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
    title: t("privacy.meta.title"),
    description: t("privacy.meta.description"),
    path: "/privacy",
    lng: locale,
  });
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ lng: string }>;
}) {
  const { lng } = await params;
  const locale = resolveLocale(lng);
  const { t } = await getT("pages", { lng: locale });

  const sections = t("privacy.sections", {
    returnObjects: true,
    email: SITE_CONFIG.email,
    salesEmail: SITE_CONFIG.salesEmail,
  }) as { heading: string; paragraphs: string[] }[];

  return (
    <>
      <PageBanner
        eyebrow={t("privacy.banner.eyebrow")}
        title={t("privacy.banner.title")}
        description={t("privacy.banner.description")}
      />

      <section className="bg-surface py-14 lg:py-20">
        <div className="mx-auto max-w-4xl space-y-8 px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {t("privacy.lastUpdated", { company: SITE_CONFIG.companyName })}
          </p>

          {(Array.isArray(sections) ? sections : []).map((section) => (
            <Reveal
              key={section.heading}
              className="space-y-3 border-b border-border pb-6 last:border-b-0"
            >
              <h2 className="text-xl font-bold tracking-tight text-foreground">
                {section.heading}
              </h2>
              {section.paragraphs.map((text) => (
                <p
                  key={text}
                  className="text-sm leading-relaxed text-muted-foreground sm:text-base"
                >
                  {text}
                </p>
              ))}
            </Reveal>
          ))}

          <div className="pt-2 text-sm text-muted-foreground">
            <Trans
              t={t}
              i18nKey="privacy.footerLink"
              components={{
                security: (
                  <LocalizedLink
                    href="/security"
                    className="font-semibold text-[#030359] hover:underline dark:text-[#f27c22]"
                  />
                ),
                terms: (
                  <LocalizedLink
                    href="/terms"
                    className="font-semibold text-[#030359] hover:underline dark:text-[#f27c22]"
                  />
                ),
              }}
            />
          </div>
        </div>
      </section>

      <ScrollSectionBand>
        <CtaBanner />
      </ScrollSectionBand>
    </>
  );
}
