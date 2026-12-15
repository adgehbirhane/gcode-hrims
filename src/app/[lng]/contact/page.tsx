import {
  ClockIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  ShieldCheckIcon,
} from "lucide-react";
import type { Metadata } from "next";

import { DemoRequestForm } from "@/components/forms/demo-request-form";
import { CtaBanner } from "@/components/home/cta-banner";
import { FaqSection } from "@/components/home/faq-section";
import { Reveal, ScrollSectionBand } from "@/components/shared/motion";
import { PageBanner } from "@/components/shared/page-banner";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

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
    title: t("contact.meta.title"),
    description: t("contact.meta.description"),
    path: "/contact",
    lng: locale,
  });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ lng: string }>;
}) {
  const { lng } = await params;
  const locale = resolveLocale(lng);
  const [{ t }, { t: tCommon }] = await Promise.all([
    getT("pages", { lng: locale }),
    getT("common", { lng: locale }),
  ]);

  const demoBullets = t("contact.demoCovers.bullets", {
    returnObjects: true,
  }) as string[];

  return (
    <>
      <PageBanner
        eyebrow={t("contact.banner.eyebrow")}
        title={t("contact.banner.title")}
        description={t("contact.banner.description")}
      />

      <ScrollSectionBand>
        <section className="mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8">
          <Reveal
            immediate
            direction="right"
            delay={0.08}
            className="space-y-6 lg:col-span-5"
          >
            <Card>
              <CardHeader className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <CardTitle as="h2" className="text-lg">
                    {t("contact.deskCard.title")}
                  </CardTitle>
                  <Badge variant="gold">
                    <ClockIcon className="size-3" />
                    {t("contact.deskCard.slaBadge")}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4 text-sm text-muted-foreground">
                <a
                  href={`mailto:${SITE_CONFIG.salesEmail}`}
                  className="flex items-center gap-3 transition-colors hover:text-[#030359] dark:hover:text-[#f27c22]"
                >
                  <MailIcon className="size-4 text-[#f27c22]" />
                  <span>{SITE_CONFIG.salesEmail}</span>
                </a>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex items-center gap-3 transition-colors hover:text-[#030359] dark:hover:text-[#f27c22]"
                >
                  <MailIcon className="size-4 text-[#f27c22]" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
                <a
                  href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-3 transition-colors hover:text-[#030359] dark:hover:text-[#f27c22]"
                >
                  <PhoneIcon className="size-4 text-[#f27c22]" />
                  <span>{SITE_CONFIG.phone}</span>
                </a>
                <a
                  href={`tel:${SITE_CONFIG.secondaryPhone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-3 transition-colors hover:text-[#030359] dark:hover:text-[#f27c22]"
                >
                  <PhoneIcon className="size-4 text-[#f27c22]" />
                  <span>{SITE_CONFIG.secondaryPhone}</span>
                </a>
                <div className="flex items-center gap-3">
                  <MapPinIcon className="size-4 text-[#f27c22]" />
                  <span>{tCommon("site.location")}</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-t-4 border-t-[#030359] dark:border-t-[#f27c22]">
              <CardHeader>
                <CardTitle as="h2" className="flex items-center gap-2 text-lg">
                  <ShieldCheckIcon className="size-5 text-[#030359] dark:text-[#f27c22]" />
                  {t("contact.demoCovers.title")}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2.5 text-sm text-muted-foreground leading-relaxed">
                {(Array.isArray(demoBullets) ? demoBullets : []).map((line) => (
                  <p key={line}>• {line}</p>
                ))}
              </CardContent>
            </Card>
          </Reveal>

          <Reveal
            immediate
            direction="left"
            delay={0.14}
            className="lg:col-span-7"
          >
            <DemoRequestForm />
          </Reveal>
        </section>
      </ScrollSectionBand>

      <ScrollSectionBand>
        <FaqSection />
      </ScrollSectionBand>
      <ScrollSectionBand>
        <CtaBanner
          secondaryHref="/pricing"
          secondaryLabel={t("contact.ctaSecondary")}
        />
      </ScrollSectionBand>
    </>
  );
}
