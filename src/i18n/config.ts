import { defineConfig } from "next-i18next";

export const SUPPORTED_LNGS = ["en", "am", "om", "ti"] as const;
export type AppLocale = (typeof SUPPORTED_LNGS)[number];

export const FALLBACK_LNG: AppLocale = "en";
export const DEFAULT_NS = "common";
export const I18N_NAMESPACES = [
  "common",
  "home",
  "lifecycle",
  "pages",
  "blogs",
] as const;
export type I18nNamespace = (typeof I18N_NAMESPACES)[number];

export const I18N_COOKIE_NAME = "i18next";

export interface LocaleMeta {
  code: AppLocale;
  englishName: string;
  nativeName: string;
  shortCode: string;
  hreflang: string;
  ogLocale: string;
  dir: "ltr";
  isEthiopic: boolean;
}

export const LOCALE_META: Record<AppLocale, LocaleMeta> = {
  en: {
    code: "en",
    englishName: "English",
    nativeName: "English",
    shortCode: "EN",
    hreflang: "en",
    ogLocale: "en_US",
    dir: "ltr",
    isEthiopic: false,
  },
  am: {
    code: "am",
    englishName: "Amharic",
    nativeName: "አማርኛ",
    shortCode: "አማ",
    hreflang: "am",
    ogLocale: "am_ET",
    dir: "ltr",
    isEthiopic: true,
  },
  om: {
    code: "om",
    englishName: "Afaan Oromo",
    nativeName: "Afaan Oromoo",
    shortCode: "OM",
    hreflang: "om",
    ogLocale: "om_ET",
    dir: "ltr",
    isEthiopic: false,
  },
  ti: {
    code: "ti",
    englishName: "Tigrigna",
    nativeName: "ትግርኛ",
    shortCode: "ትግ",
    hreflang: "ti",
    ogLocale: "ti_ET",
    dir: "ltr",
    isEthiopic: true,
  },
};

export function isAppLocale(
  value: string | undefined | null,
): value is AppLocale {
  return Boolean(
    value && (SUPPORTED_LNGS as readonly string[]).includes(value),
  );
}

export function resolveLocale(value: string | undefined | null): AppLocale {
  return isAppLocale(value) ? value : FALLBACK_LNG;
}

export const i18nConfig = defineConfig({
  supportedLngs: [...SUPPORTED_LNGS],
  fallbackLng: FALLBACK_LNG,
  defaultNS: DEFAULT_NS,
  ns: [...I18N_NAMESPACES],
  localeInPath: true,
  hideDefaultLocale: true,
  localeParamName: "lng",
  cookieName: I18N_COOKIE_NAME,
  ignoredPaths: [
    "/api",
    "/_next",
    "/static",
    "/images",
    "/locales",
    "/sitemap.xml",
    "/robots.txt",
    "/manifest.webmanifest",
    "/icon.png",
    "/og-image.png",
    "/logo.png",
    "/logo-light.png",
  ],
  resourceLoader: (language: string, namespace: string) =>
    import(`@/locales/${language}/${namespace}.json`).then(
      (mod) => mod.default,
    ),
});
