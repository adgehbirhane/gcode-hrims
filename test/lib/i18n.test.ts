import { describe, expect, it } from "vitest";

import {
  type AppLocale,
  I18N_NAMESPACES,
  type I18nNamespace,
  LOCALE_META,
  SUPPORTED_LNGS,
} from "@/i18n/config";
import {
  isActiveLocalizedPath,
  localizeHref,
  stripLocaleFromPathname,
} from "@/i18n/routing";
import amBlogs from "@/locales/am/blogs.json";
import amCommon from "@/locales/am/common.json";
import amHome from "@/locales/am/home.json";
import amLifecycle from "@/locales/am/lifecycle.json";
import amPages from "@/locales/am/pages.json";
import enBlogs from "@/locales/en/blogs.json";
import enCommon from "@/locales/en/common.json";
import enHome from "@/locales/en/home.json";
import enLifecycle from "@/locales/en/lifecycle.json";
import enPages from "@/locales/en/pages.json";
import omBlogs from "@/locales/om/blogs.json";
import omCommon from "@/locales/om/common.json";
import omHome from "@/locales/om/home.json";
import omLifecycle from "@/locales/om/lifecycle.json";
import omPages from "@/locales/om/pages.json";
import tiBlogs from "@/locales/ti/blogs.json";
import tiCommon from "@/locales/ti/common.json";
import tiHome from "@/locales/ti/home.json";
import tiLifecycle from "@/locales/ti/lifecycle.json";
import tiPages from "@/locales/ti/pages.json";

const DICTIONARIES: Record<AppLocale, Record<I18nNamespace, unknown>> = {
  en: {
    common: enCommon,
    home: enHome,
    lifecycle: enLifecycle,
    pages: enPages,
    blogs: enBlogs,
  },
  am: {
    common: amCommon,
    home: amHome,
    lifecycle: amLifecycle,
    pages: amPages,
    blogs: amBlogs,
  },
  om: {
    common: omCommon,
    home: omHome,
    lifecycle: omLifecycle,
    pages: omPages,
    blogs: omBlogs,
  },
  ti: {
    common: tiCommon,
    home: tiHome,
    lifecycle: tiLifecycle,
    pages: tiPages,
    blogs: tiBlogs,
  },
};

function collectLeafPaths(value: unknown, prefix = ""): string[] {
  if (Array.isArray(value)) {
    return value.flatMap((item, idx) =>
      collectLeafPaths(item, `${prefix}[${idx}]`),
    );
  }
  if (value && typeof value === "object") {
    return Object.entries(value as Record<string, unknown>).flatMap(([k, v]) =>
      collectLeafPaths(v, prefix ? `${prefix}.${k}` : k),
    );
  }
  return [prefix];
}

function getByPath(root: unknown, path: string): unknown {
  const parts = path.replace(/\[(\d+)\]/g, ".$1").split(".");
  let curr: unknown = root;
  for (const part of parts) {
    if (curr === null || curr === undefined || typeof curr !== "object") {
      return undefined;
    }
    curr = (curr as Record<string, unknown>)[part];
  }
  return curr;
}

describe("i18n configuration, dictionaries & routing", () => {
  it("supports English, Amharic, Afaan Oromo, and Tigrigna with full metadata", () => {
    expect(SUPPORTED_LNGS).toEqual(["en", "am", "om", "ti"]);
    expect(LOCALE_META.am.nativeName).toBe("አማርኛ");
    expect(LOCALE_META.om.nativeName).toBe("Afaan Oromoo");
    expect(LOCALE_META.ti.nativeName).toBe("ትግርኛ");
  });

  it("maintains 100% key and array parity across all 4 languages and namespaces", () => {
    for (const ns of I18N_NAMESPACES) {
      const enPaths = collectLeafPaths(DICTIONARIES.en[ns]);
      expect(enPaths.length).toBeGreaterThan(0);

      for (const lng of SUPPORTED_LNGS) {
        const dict = DICTIONARIES[lng][ns];
        const lngPaths = collectLeafPaths(dict);
        expect(lngPaths).toEqual(enPaths);

        for (const path of enPaths) {
          const val = getByPath(dict, path);
          expect(typeof val, `${lng}/${ns}:${path}`).toBe("string");
          expect(
            (val as string).trim().length,
            `${lng}/${ns}:${path}`,
          ).toBeGreaterThan(0);
        }
      }
    }
  });

  it("localizes internal links while hiding default English prefix and preserving hashes/external URLs", () => {
    expect(localizeHref("/", "en")).toBe("/");
    expect(localizeHref("/pricing", "en")).toBe("/pricing");
    expect(localizeHref("/#lifecycle-workflow", "en")).toBe(
      "/#lifecycle-workflow",
    );

    expect(localizeHref("/", "am")).toBe("/am");
    expect(localizeHref("/pricing", "am")).toBe("/am/pricing");
    expect(localizeHref("/#lifecycle-workflow", "am")).toBe(
      "/am#lifecycle-workflow",
    );
    expect(
      localizeHref("/blogs/dual-calendar-and-localization-in-hrms", "om"),
    ).toBe("/om/blogs/dual-calendar-and-localization-in-hrms");
    expect(localizeHref("/contact", "ti")).toBe("/ti/contact");

    expect(localizeHref("https://gcode.com.et/", "am")).toBe(
      "https://gcode.com.et/",
    );
    expect(localizeHref("mailto:info@gcodetechnologies.com", "ti")).toBe(
      "mailto:info@gcodetechnologies.com",
    );
    expect(localizeHref("#faq", "om")).toBe("#faq");
  });

  it("extracts internal paths and matches active routes across all locales", () => {
    expect(stripLocaleFromPathname("/")).toEqual({
      lng: "en",
      internalPath: "/",
    });
    expect(stripLocaleFromPathname("/am")).toEqual({
      lng: "am",
      internalPath: "/",
    });
    expect(stripLocaleFromPathname("/om/pricing")).toEqual({
      lng: "om",
      internalPath: "/pricing",
    });
    expect(stripLocaleFromPathname("/ti/blogs/test-slug")).toEqual({
      lng: "ti",
      internalPath: "/blogs/test-slug",
    });

    expect(isActiveLocalizedPath("/am", "/")).toBe(true);
    expect(isActiveLocalizedPath("/am/pricing", "/")).toBe(false);
    expect(isActiveLocalizedPath("/om/pricing", "/pricing")).toBe(true);
    expect(isActiveLocalizedPath("/ti/blogs/post-1", "/blogs")).toBe(true);
  });
});
