import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { HeroSection } from "@/components/home/hero-section";
import { DemoModalProvider } from "@/components/shared/demo-modal-provider";
import { LanguageSwitcher } from "@/components/shared/language-switcher";
import { I18nProvider } from "@/i18n/client";
import { DEFAULT_NS, FALLBACK_LNG, SUPPORTED_LNGS } from "@/i18n/config";

import amCommon from "@/locales/am/common.json";
import amHome from "@/locales/am/home.json";
import enCommon from "@/locales/en/common.json";
import enHome from "@/locales/en/home.json";
import omCommon from "@/locales/om/common.json";
import omHome from "@/locales/om/home.json";
import tiCommon from "@/locales/ti/common.json";
import tiHome from "@/locales/ti/home.json";

const pushMock = vi.fn();
let mockedPathname = "/pricing";

vi.mock("next/navigation", () => ({
  usePathname: () => mockedPathname,
  useRouter: () => ({
    push: pushMock,
    replace: vi.fn(),
    refresh: vi.fn(),
  }),
  useParams: () => ({}),
}));

const TEST_RESOURCES = {
  en: { common: enCommon, home: enHome },
  am: { common: amCommon, home: amHome },
  om: { common: omCommon, home: omHome },
  ti: { common: tiCommon, home: tiHome },
};

describe("LanguageSwitcher & localized rendering", () => {
  beforeEach(() => {
    pushMock.mockClear();
    mockedPathname = "/pricing";
  });

  it("opens language menu, shows all 4 languages, and navigates to localized path on selection", async () => {
    render(
      <I18nProvider
        language="en"
        resources={TEST_RESOURCES}
        supportedLngs={[...SUPPORTED_LNGS]}
        fallbackLng={FALLBACK_LNG}
        defaultNS={DEFAULT_NS}
      >
        <LanguageSwitcher />
      </I18nProvider>,
    );

    fireEvent.click(screen.getByRole("button", { name: /Change language/i }));

    expect(
      await screen.findByRole("menuitemradio", { name: /አማርኛ/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("menuitemradio", { name: /Afaan Oromoo/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("menuitemradio", { name: /ትግርኛ/i }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("menuitemradio", { name: /አማርኛ/i }));

    await waitFor(() => {
      expect(pushMock).toHaveBeenCalledWith("/am/pricing");
    });
    expect(document.cookie).toContain("i18next=am");
  });

  it("strips existing locale prefix when switching to another language or back to English", async () => {
    mockedPathname = "/am/about";

    render(
      <I18nProvider
        language="am"
        resources={TEST_RESOURCES}
        supportedLngs={[...SUPPORTED_LNGS]}
        fallbackLng={FALLBACK_LNG}
        defaultNS={DEFAULT_NS}
      >
        <LanguageSwitcher />
      </I18nProvider>,
    );

    fireEvent.click(screen.getByRole("button", { name: /ቋንቋ ይቀይሩ/i }));
    fireEvent.click(
      await screen.findByRole("menuitemradio", { name: /English/i }),
    );

    await waitFor(() => {
      expect(pushMock).toHaveBeenCalledWith("/about");
    });
  });

  it("renders HeroSection natively in Amharic, Afaan Oromo, and Tigrigna", () => {
    const { rerender } = render(
      <I18nProvider
        language="am"
        resources={TEST_RESOURCES}
        supportedLngs={[...SUPPORTED_LNGS]}
        fallbackLng={FALLBACK_LNG}
        defaultNS={DEFAULT_NS}
      >
        <DemoModalProvider>
          <HeroSection />
        </DemoModalProvider>
      </I18nProvider>,
    );

    expect(screen.getByText(/ለኢትዮጵያ ሲቪል ሰርቪስ የተገነባ/)).toBeInTheDocument();

    rerender(
      <I18nProvider
        language="om"
        resources={TEST_RESOURCES}
        supportedLngs={[...SUPPORTED_LNGS]}
        fallbackLng={FALLBACK_LNG}
        defaultNS={DEFAULT_NS}
      >
        <DemoModalProvider>
          <HeroSection />
        </DemoModalProvider>
      </I18nProvider>,
    );

    expect(
      screen.getByText(/Tajaajila Siiviilii Itoophiyaatiif kan Ijaarame/),
    ).toBeInTheDocument();

    rerender(
      <I18nProvider
        language="ti"
        resources={TEST_RESOURCES}
        supportedLngs={[...SUPPORTED_LNGS]}
        fallbackLng={FALLBACK_LNG}
        defaultNS={DEFAULT_NS}
      >
        <DemoModalProvider>
          <HeroSection />
        </DemoModalProvider>
      </I18nProvider>,
    );

    expect(screen.getByText(/ንሲቪል ሰርቪስ ኢትዮጵያ ዝተሃንጸ/)).toBeInTheDocument();
  });
});
