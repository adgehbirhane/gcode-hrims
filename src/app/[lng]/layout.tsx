import type { Metadata, Viewport } from "next";
import { Noto_Sans_Ethiopic, Roboto } from "next/font/google";
import { notFound } from "next/navigation";
import type * as React from "react";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { BackToTop } from "@/components/shared/back-to-top";
import { DemoModalProvider } from "@/components/shared/demo-modal-provider";
import { JsonLd } from "@/components/shared/json-ld";
import { MotionProvider } from "@/components/shared/motion";
import { ThemeColorSync } from "@/components/shared/theme-color";
import { ThemeProvider } from "@/components/shared/theme-provider";

import { SITE_CONFIG, SITE_URL } from "@/data/site";
import { I18nProvider } from "@/i18n/client";
import {
  DEFAULT_NS,
  FALLBACK_LNG,
  I18N_NAMESPACES,
  isAppLocale,
  LOCALE_META,
  SUPPORTED_LNGS,
} from "@/i18n/config";
import { generateI18nStaticParams, getResources, getT } from "@/i18n/server";
import { OG_IMAGE } from "@/lib/metadata";

import "../globals.css";

const roboto = Roboto({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
  display: "swap",
});

const notoEthiopic = Noto_Sans_Ethiopic({
  subsets: ["ethiopic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ethiopic",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

export function generateStaticParams() {
  return generateI18nStaticParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lng: string }>;
}): Promise<Metadata> {
  const { lng } = await params;
  if (!isAppLocale(lng)) {
    return {};
  }

  const { t } = await getT("common", { lng });
  const brandName = t("site.brandName");
  const tagline = t("site.tagline");
  const description = t("site.description");
  const keywords = t("site.keywords", { returnObjects: true }) as string[];

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: `${brandName}: ${tagline}`,
      template: `%s | ${brandName}`,
    },
    description,
    keywords: Array.isArray(keywords) ? keywords : [],
    authors: [{ name: SITE_CONFIG.companyName }],
    icons: {
      icon: "/icon.png",
      shortcut: "/icon.png",
      apple: "/icon.png",
    },
    openGraph: {
      type: "website",
      locale: LOCALE_META[lng].ogLocale,
      siteName: brandName,
      title: `${brandName}: ${tagline}`,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: `${brandName}: ${tagline}`,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

const SITE_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_CONFIG.companyName,
      url: SITE_CONFIG.companyUrl,
      logo: `${SITE_URL}/logo.png`,
      email: SITE_CONFIG.email,
      telephone: SITE_CONFIG.phone,
      sameAs: [SITE_CONFIG.linkedinUrl, SITE_CONFIG.telegramUrl],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_CONFIG.brandName,
      url: SITE_URL,
      inLanguage: [...SUPPORTED_LNGS],
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lng: string }>;
}>) {
  const { lng } = await params;
  if (!isAppLocale(lng)) {
    notFound();
  }

  const { t, i18n } = await getT("common", { lng });
  const resources = getResources(
    i18n,
    [...I18N_NAMESPACES],
    [lng, FALLBACK_LNG],
  );
  const meta = LOCALE_META[lng];

  return (
    <html
      lang={lng}
      dir={meta.dir}
      className={`${roboto.variable} ${notoEthiopic.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-dvh flex flex-col antialiased">
        <JsonLd data={SITE_SCHEMA} />
        <I18nProvider
          language={lng}
          resources={resources}
          supportedLngs={[...SUPPORTED_LNGS]}
          fallbackLng={FALLBACK_LNG}
          defaultNS={DEFAULT_NS}
        >
          <ThemeProvider>
            <ThemeColorSync />
            <MotionProvider>
              <DemoModalProvider>
                <a
                  href="#main-content"
                  className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground focus:shadow-[var(--elevation-3)]"
                >
                  {t("a11y.skipToContent")}
                </a>
                <SiteHeader />
                <main id="main-content" className="flex-1">
                  {children}
                </main>
                <SiteFooter />
                <BackToTop />
              </DemoModalProvider>
            </MotionProvider>
          </ThemeProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
