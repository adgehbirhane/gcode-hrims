import type { Metadata, Viewport } from "next";
import { Roboto } from "next/font/google";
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
import { OG_IMAGE } from "@/lib/metadata";

import "./globals.css";

const roboto = Roboto({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_CONFIG.brandName}: ${SITE_CONFIG.tagline}`,
    template: `%s | ${SITE_CONFIG.brandName}`,
  },
  description: SITE_CONFIG.description,
  keywords: [
    "gCODE HRMS",
    "gCODE Technologies",
    "Civil Service HRM",
    "Enterprise HRMS Ethiopia",
    "Biometric Attendance Payroll",
    "Dual Calendar HR System",
    "Multilayer HR Management",
  ],
  authors: [{ name: SITE_CONFIG.companyName }],
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
  openGraph: {
    type: "website",
    siteName: SITE_CONFIG.brandName,
    title: `${SITE_CONFIG.brandName}: ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.description,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.brandName}: ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.description,
    images: [OG_IMAGE.url],
  },
};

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
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={roboto.variable} suppressHydrationWarning>
      <body className="min-h-dvh flex flex-col antialiased">
        <JsonLd data={SITE_SCHEMA} />
        <ThemeProvider>
          <ThemeColorSync />
          <MotionProvider>
            <DemoModalProvider>
              <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground focus:shadow-[var(--elevation-3)]"
              >
                Skip to main content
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
      </body>
    </html>
  );
}
