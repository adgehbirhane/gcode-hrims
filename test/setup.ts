import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import i18next from "i18next";
import { initReactI18next } from "react-i18next";
import { afterEach, vi } from "vitest";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    refresh: vi.fn(),
  }),
  useParams: () => ({}),
}));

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

if (!i18next.isInitialized) {
  i18next.use(initReactI18next).init({
    lng: "en",
    fallbackLng: "en",
    defaultNS: "common",
    ns: ["common", "home", "lifecycle", "pages", "blogs"],
    initAsync: false,
    interpolation: { escapeValue: false },
    react: { useSuspense: false },
    resources: {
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
    },
  });
}

class MockIntersectionObserver implements IntersectionObserver {
  readonly root: Element | Document | null = null;
  readonly rootMargin = "0px";
  readonly scrollMargin = "0px";
  readonly thresholds: readonly number[] = [0];

  disconnect() {}
  observe() {}
  takeRecords(): IntersectionObserverEntry[] {
    return [];
  }
  unobserve() {}
}

if (typeof globalThis.IntersectionObserver === "undefined") {
  globalThis.IntersectionObserver = MockIntersectionObserver;
}

afterEach(async () => {
  cleanup();
  if (i18next.language !== "en") {
    await i18next.changeLanguage("en");
  }
});
