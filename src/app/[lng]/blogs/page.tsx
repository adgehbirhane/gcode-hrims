import type { Metadata } from "next";

import { BlogsExplorer } from "@/components/blogs/blogs-explorer";
import { CtaBanner } from "@/components/home/cta-banner";
import { ScrollSectionBand } from "@/components/shared/motion";
import { PageBanner } from "@/components/shared/page-banner";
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
  const { t } = await getT("blogs", { lng: locale });

  return pageMetadata({
    title: t("meta.title"),
    description: t("meta.description"),
    path: "/blogs",
    lng: locale,
  });
}

export default async function BlogsPage({
  params,
}: {
  params: Promise<{ lng: string }>;
}) {
  const { lng } = await params;
  const locale = resolveLocale(lng);
  const { t } = await getT("blogs", { lng: locale });

  return (
    <>
      <PageBanner
        eyebrow={t("banner.eyebrow")}
        title={t("banner.title")}
        description={t("banner.description")}
      />
      <ScrollSectionBand>
        <BlogsExplorer />
      </ScrollSectionBand>
      <ScrollSectionBand>
        <CtaBanner />
      </ScrollSectionBand>
    </>
  );
}
