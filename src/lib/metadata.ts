import type { Metadata } from "next";

import { SITE_CONFIG } from "@/data/site";

export const OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: `${SITE_CONFIG.brandName}: ${SITE_CONFIG.tagline}`,
};

/**
 * Per-page metadata. Next.js merges `openGraph` and `twitter` shallowly, so each
 * page must restate them or it inherits the homepage's share title and summary.
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const shareTitle = `${title} | ${SITE_CONFIG.brandName}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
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
