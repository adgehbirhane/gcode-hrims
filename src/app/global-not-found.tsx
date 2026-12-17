import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "Page Not Found | gCODE HRMS",
  description: "The page you are looking for does not exist.",
};

/**
 * Rendered for URLs that match no route at all (the localized `not-found.tsx`
 * only covers paths inside a valid `[lng]` segment). It bypasses the root
 * layout, so it is deliberately static and English-only.
 */
export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body className="flex min-h-dvh flex-col antialiased">
        <main className="bg-institutional-hero flex min-h-dvh flex-1 items-center justify-center px-4 text-center text-white">
          <div className="flex max-w-xl flex-col items-center">
            <p className="text-sm font-semibold tracking-widest text-[#f27c22] uppercase">
              Error 404
            </p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
              Page not found
            </h1>
            <p className="mt-4 text-base leading-relaxed text-white/85">
              The page you are looking for doesn&apos;t exist or has moved.
            </p>
            <a
              href="/"
              className="mt-8 inline-flex items-center rounded-md bg-[#f27c22] px-6 py-3 font-semibold text-white hover:opacity-90"
            >
              Return to home
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
