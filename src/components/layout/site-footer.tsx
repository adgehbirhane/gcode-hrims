"use client";

import {
  MailIcon,
  MapPinIcon,
  MessageCircleIcon,
  PhoneIcon,
  SendIcon,
} from "lucide-react";

import { BrandMark } from "@/components/shared/brand-mark";
import { LocalizedLink } from "@/components/shared/localized-link";
import { Reveal } from "@/components/shared/motion";

import { FOOTER_COLUMNS, SITE_CONFIG } from "@/data/site";
import { Trans, useT } from "@/i18n/client";

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <title>LinkedIn</title>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const FOOTER_COLUMN_TITLE_KEYS: Record<string, string> = {
  Platform: "footer.platformTitle",
  Company: "footer.companyTitle",
};

const FOOTER_LINK_KEYS: Record<string, string> = {
  "/#lifecycle-workflow": "footer.links.lifecycle",
  "/#capabilities": "footer.links.capabilities",
  "/#methodology": "footer.links.methodology",
  "/pricing": "footer.links.pricing",
  "/blogs": "footer.links.blogs",
  "/security": "footer.links.security",
  "/about": "footer.links.about",
  "/about#principles": "footer.links.principles",
  "/#faq": "footer.links.faq",
  "/contact": "footer.links.contact",
  "/privacy": "footer.links.privacy",
  "/terms": "footer.links.terms",
};

export function SiteFooter() {
  const { t } = useT("common");

  const connectLinks = [
    {
      label: t("footer.connect.email"),
      href: `mailto:${SITE_CONFIG.email}`,
      external: false,
      icon: MailIcon,
    },
    {
      label: t("footer.connect.whatsapp"),
      href: `https://wa.me/${SITE_CONFIG.phone.replace(/\D/g, "")}`,
      external: true,
      icon: MessageCircleIcon,
    },
    {
      label: t("footer.connect.telegram"),
      href: SITE_CONFIG.telegramUrl,
      external: true,
      icon: SendIcon,
    },
    {
      label: t("footer.connect.linkedin"),
      href: SITE_CONFIG.linkedinUrl,
      external: true,
      icon: LinkedInIcon,
    },
  ] as const;

  return (
    <footer className="relative border-t-4 border-[#f27c22] bg-card text-foreground dark:bg-surface-container-lowest">
      <div className="relative z-20 mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20 lg:px-8">
        <Reveal className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Column 1: Company Logo + Subtitle Description */}
          <div className="max-w-sm space-y-5 lg:col-span-4">
            <BrandMark />
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t("footer.description")}
            </p>
          </div>

          {/* Columns 2 & 3: Platform & Company Navigation */}
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title} className="space-y-4 lg:col-span-2">
              <h2 className="text-xs font-bold tracking-wider uppercase text-[#030359] dark:text-white">
                {FOOTER_COLUMN_TITLE_KEYS[col.title]
                  ? t(FOOTER_COLUMN_TITLE_KEYS[col.title])
                  : col.title}
              </h2>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <LocalizedLink
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-[#030359] dark:hover:text-[#f27c22]"
                    >
                      {FOOTER_LINK_KEYS[link.href]
                        ? t(FOOTER_LINK_KEYS[link.href])
                        : link.label}
                    </LocalizedLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Column 4: Direct Contact Details + Connect Icons */}
          <div className="space-y-4 lg:col-span-4">
            <h2 className="text-xs font-bold tracking-wider uppercase text-[#030359] dark:text-white">
              {t("footer.contactTitle")}
            </h2>
            <address className="not-italic space-y-2.5 text-sm text-muted-foreground">
              <a
                href={`mailto:${SITE_CONFIG.salesEmail}`}
                className="flex items-center gap-2 break-words transition-colors hover:text-[#030359] dark:hover:text-[#f27c22]"
              >
                <MailIcon className="size-4 shrink-0 text-[#f27c22]" />
                <span>{SITE_CONFIG.salesEmail}</span>
              </a>
              <a
                href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`}
                className="flex items-center gap-2 transition-colors hover:text-[#030359] dark:hover:text-[#f27c22]"
              >
                <PhoneIcon className="size-4 shrink-0 text-[#f27c22]" />
                <span>{SITE_CONFIG.phone}</span>
              </a>
              <a
                href={`tel:${SITE_CONFIG.secondaryPhone.replace(/\s+/g, "")}`}
                className="flex items-center gap-2 transition-colors hover:text-[#030359] dark:hover:text-[#f27c22]"
              >
                <PhoneIcon className="size-4 shrink-0 text-[#f27c22]" />
                <span>{SITE_CONFIG.secondaryPhone}</span>
              </a>
              <div className="flex items-start gap-2">
                <MapPinIcon className="mt-0.5 size-4 shrink-0 text-[#f27c22]" />
                <span>{t("site.location")}</span>
              </div>
            </address>

            <div className="flex items-center gap-2 pt-2">
              {connectLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    aria-label={item.label}
                    {...(item.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="flex size-8 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-[#f27c22]/40 hover:bg-[#f27c22] hover:text-[#030359]"
                  >
                    <Icon aria-hidden="true" className="size-4" />
                    <span className="sr-only">{item.label}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Bottom Copyright & Minimal Motif */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 md:mt-16 md:flex-row md:pt-8">
          <p className="text-center text-sm text-muted-foreground md:text-left">
            <Trans
              t={t}
              i18nKey="footer.copyright"
              values={{
                year: new Date().getFullYear(),
                company: SITE_CONFIG.companyName,
              }}
              components={{
                company: (
                  <a
                    href={SITE_CONFIG.companyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-foreground transition-colors hover:text-[#030359] dark:hover:text-[#f27c22] hover:underline"
                  >
                    {SITE_CONFIG.companyName}
                  </a>
                ),
              }}
            />
          </p>
        </div>
      </div>
    </footer>
  );
}
