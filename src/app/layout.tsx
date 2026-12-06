import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import type * as React from "react";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { DemoModalProvider } from "@/components/shared/demo-modal-provider";
import { MotionProvider } from "@/components/shared/motion";
import { ThemeProvider } from "@/components/shared/theme-provider";

import { SITE_CONFIG } from "@/data/site";

import "./globals.css";

const roboto = Roboto({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE_CONFIG.brandName}: ${SITE_CONFIG.tagline}`,
    template: `%s | ${SITE_CONFIG.brandName}`,
  },
  description: SITE_CONFIG.description,
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
  openGraph: {
    images: [{ url: "/logo.png", alt: SITE_CONFIG.brandName }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={roboto.variable} suppressHydrationWarning>
      <body className="min-h-dvh flex flex-col antialiased">
        <ThemeProvider>
          <MotionProvider>
            <DemoModalProvider>
              <SiteHeader />
              <main className="flex-1">{children}</main>
              <SiteFooter />
            </DemoModalProvider>
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
