import { MailIcon, MapPinIcon, PhoneIcon } from "lucide-react";
import Link from "next/link";

import { BrandMark } from "@/components/shared/brand-mark";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/shared/motion";

import { FOOTER_COLUMNS, SITE_CONFIG } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card text-foreground">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <StaggerGrid className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <StaggerItem className="space-y-4 lg:col-span-4">
            <BrandMark showTagline />
            <p className="max-w-sm text-sm text-muted-foreground leading-relaxed">
              Unifying recruitment, biometric attendance, employee request
              desks, and statutory payroll for public institutions and
              multi-branch organizations.
            </p>

            <address className="not-italic space-y-2 pt-1 text-xs text-muted-foreground">
              <a
                href={`mailto:${SITE_CONFIG.salesEmail}`}
                className="flex items-center gap-2 transition-colors hover:text-[#030359] dark:hover:text-[#fdba74]"
              >
                <MailIcon className="size-3.5 shrink-0 text-[#d15f0c] dark:text-[#f27c22]" />
                <span>{SITE_CONFIG.salesEmail}</span>
              </a>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <a
                  href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#030359] dark:hover:text-[#fdba74]"
                >
                  <PhoneIcon className="size-3.5 shrink-0 text-[#d15f0c] dark:text-[#f27c22]" />
                  <span>{SITE_CONFIG.phone}</span>
                </a>
                <span aria-hidden="true" className="text-border">
                  ·
                </span>
                <a
                  href={`tel:${SITE_CONFIG.secondaryPhone.replace(/\s+/g, "")}`}
                  className="transition-colors hover:text-[#030359] dark:hover:text-[#fdba74]"
                >
                  {SITE_CONFIG.secondaryPhone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MapPinIcon className="size-3.5 shrink-0 text-[#d15f0c] dark:text-[#f27c22]" />
                <span>Addis Ababa &amp; Debre Birhan, Ethiopia</span>
              </div>
            </address>
          </StaggerItem>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {FOOTER_COLUMNS.map((col) => (
              <StaggerItem key={col.title} className="space-y-3.5">
                <h3 className="border-b border-border pb-2 text-[11px] font-bold tracking-widest uppercase text-[#030359] dark:text-[#fdba74]">
                  {col.title}
                </h3>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground transition-colors hover:text-[#030359] dark:hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </StaggerItem>
            ))}
          </div>
        </StaggerGrid>

        <Reveal
          delay={0.08}
          className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground lg:flex-row lg:items-center"
        >
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.companyName}. All rights
            reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>On-Premise &amp; Cloud</span>
            <span aria-hidden="true" className="text-border">
              ·
            </span>
            <span>EN · አማርኛ · Afaan Oromo · ትግርኛ</span>
            <span aria-hidden="true" className="text-border">
              ·
            </span>
            <span>Ethiopian &amp; Gregorian Calendars</span>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
