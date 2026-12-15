import type { Metadata } from "next";

import { SITE_CONFIG } from "@/data/site";
import {
  type AppLocale,
  FALLBACK_LNG,
  LOCALE_META,
  SUPPORTED_LNGS,
} from "@/i18n/config";
import { localizeHref } from "@/i18n/routing";

export const OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: `${SITE_CONFIG.brandName}: ${SITE_CONFIG.tagline}`,
};

export function languageAlternates(path: string): Record<string, string> {
  const entries = SUPPORTED_LNGS.map((code) => [
    LOCALE_META[code].hreflang,
    localizeHref(path, code),
  ]);
  entries.push(["x-default", localizeHref(path, FALLBACK_LNG)]);
  return Object.fromEntries(entries);
}

/**
 * Per-page metadata. Next.js merges `openGraph` and `twitter` shallowly, so each
 * page must restate them or it inherits the homepage's share title and summary.
 */
export function pageMetadata({
  title,
  description,
  path,
  lng = FALLBACK_LNG,
}: {
  title: string;
  description: string;
  path: string;
  lng?: AppLocale;
}): Metadata {
  const canonicalPath = localizeHref(path, lng);
  const shareTitle = `${title} | ${SITE_CONFIG.brandName}`;
  return {
    title,
    description,
    alternates: {
      canonical: canonicalPath,
      languages: languageAlternates(path),
    },
    openGraph: {
      type: "website",
      url: canonicalPath,
      locale: LOCALE_META[lng].ogLocale,
      siteName: SITE_CONFIG.brandName,
      title: shareTitle,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
