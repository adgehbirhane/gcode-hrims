"use client";

import { usePathname, useRouter } from "next/navigation";
import { I18nProvider, Trans, useT } from "next-i18next/client";
import { useCallback } from "react";

import { type AppLocale, I18N_COOKIE_NAME, resolveLocale } from "./config";
import { localizeHref, stripLocaleFromPathname } from "./routing";

export { I18nProvider, Trans, useT };

const COOKIE_MAX_AGE_SECONDS = 365 * 24 * 60 * 60;

/**
 * Returns the active AppLocale from the hydrated i18next context.
 */
export function useCurrentLocale(): AppLocale {
  const { i18n } = useT();
  return resolveLocale(i18n.resolvedLanguage ?? i18n.language);
}

/**
 * Returns a memoized helper that prefixes internal paths with the active locale.
 */
export function useLocalizedHref() {
  const lng = useCurrentLocale();
  return useCallback((href: string) => localizeHref(href, lng), [lng]);
}

/**
 * Returns a callback to switch languages while preserving the current route,
 * query string, and hash fragment, and persisting the selection cookie.
 */
export function useSwitchLocale() {
  const { i18n } = useT();
  const pathname = usePathname() ?? "/";
  const router = useRouter();

  return useCallback(
    async (targetLng: AppLocale) => {
      // biome-ignore lint/suspicious/noDocumentCookie: universal cookie persistence across browsers and jsdom for next-i18next
      document.cookie = `${I18N_COOKIE_NAME}=${targetLng};path=/;max-age=${COOKIE_MAX_AGE_SECONDS};SameSite=Lax`;

      const { internalPath } = stripLocaleFromPathname(pathname);
      const nextPath = localizeHref(internalPath, targetLng);
      const search =
        typeof window !== "undefined" ? window.location.search : "";
      const hash = typeof window !== "undefined" ? window.location.hash : "";

      if (i18n.hasResourceBundle(targetLng, "common")) {
        await i18n.changeLanguage(targetLng);
      }

      router.push(`${nextPath}${search}${hash}`);
    },
    [i18n, pathname, router],
  );
}
