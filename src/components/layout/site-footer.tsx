import { MailIcon, MapPinIcon, PhoneIcon } from "lucide-react";
import Link from "next/link";

import { BrandMark } from "@/components/shared/brand-mark";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/shared/motion";

import { FOOTER_COLUMNS, SITE_CONFIG } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface-container-lowest text-foreground">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <StaggerGrid className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <StaggerItem className="space-y-4 lg:col-span-2">
            <BrandMark showTagline />
            <p className="max-w-sm text-sm text-muted-foreground leading-relaxed">
              {SITE_CONFIG.description}
            </p>
            <address className="not-italic space-y-2 text-xs text-muted-foreground">
              <a
                href={`mailto:${SITE_CONFIG.salesEmail}`}
                className="flex items-center gap-2 transition-colors hover:text-[#030359] dark:hover:text-[#fdba74]"
              >
                <MailIcon className="size-3.5 shrink-0 text-[#d15f0c] dark:text-[#f27c22]" />
                <span>{SITE_CONFIG.salesEmail}</span>
              </a>
              <a
                href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`}
                className="flex items-center gap-2 transition-colors hover:text-[#030359] dark:hover:text-[#fdba74]"
              >
                <PhoneIcon className="size-3.5 shrink-0 text-[#d15f0c] dark:text-[#f27c22]" />
                <span>{SITE_CONFIG.phone}</span>
              </a>
              <a
                href={`tel:${SITE_CONFIG.secondaryPhone.replace(/\s+/g, "")}`}
                className="flex items-center gap-2 transition-colors hover:text-[#030359] dark:hover:text-[#fdba74]"
              >
                <PhoneIcon className="size-3.5 shrink-0 text-[#d15f0c] dark:text-[#f27c22]" />
                <span>{SITE_CONFIG.secondaryPhone}</span>
              </a>
              <div className="flex items-center gap-2">
                <MapPinIcon className="size-3.5 shrink-0 text-[#d15f0c] dark:text-[#f27c22]" />
                <span>{SITE_CONFIG.location}</span>
              </div>
            </address>
          </StaggerItem>

          {FOOTER_COLUMNS.map((col) => (
            <StaggerItem key={col.title} className="space-y-3">
              <h3 className="text-xs font-bold tracking-widest uppercase text-foreground">
                {col.title}
              </h3>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-[#030359] dark:hover:text-[#fdba74]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </StaggerItem>
          ))}
        </StaggerGrid>

        <Reveal
          delay={0.12}
          className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center"
        >
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.companyName}. All rights
            reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>EN · አማርኛ · Afaan Oromo · ትግርኛ</span>
            <span aria-hidden="true" className="hidden text-border sm:inline">
              |
            </span>
            <span>
              gCODE HRIMS · Human Resource Information Management System
            </span>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
