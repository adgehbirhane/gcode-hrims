"use client";

import Image from "next/image";

import { LocalizedLink } from "@/components/shared/localized-link";
import { useT } from "@/i18n/client";
import { cn } from "@/lib/utils";

interface BrandMarkProps {
  className?: string;
  showTagline?: boolean;
  inverted?: boolean;
}

export function BrandMark({
  className,
  showTagline = false,
  inverted = false,
}: BrandMarkProps) {
  const { t } = useT("common");

  return (
    <LocalizedLink
      href="/"
      className={cn(
        "inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap group",
        className,
      )}
    >
      <div className="relative flex shrink-0 items-center transition-transform duration-200 group-hover:scale-[1.02]">
        {/* Both logos stay mounted so the swap can cross-fade */}
        <Image
          src="/logo.png"
          alt={t("site.brandName")}
          width={136}
          height={68}
          className={cn(
            "h-9 w-auto object-contain transition-opacity duration-300 sm:h-10",
            inverted ? "opacity-0" : "dark:opacity-0",
          )}
          priority
        />
        <Image
          src="/logo-light.png"
          alt=""
          aria-hidden="true"
          width={136}
          height={68}
          className={cn(
            "absolute inset-0 h-9 w-auto object-contain transition-opacity duration-300 sm:h-10",
            inverted ? "opacity-100" : "opacity-0 dark:opacity-100",
          )}
          priority
        />
      </div>

      {showTagline ? (
        <div className="flex flex-col leading-none">
          <span
            className={cn(
              "text-xs font-semibold tracking-widest transition-colors duration-200",
              inverted ? "text-white" : "text-foreground",
            )}
          >
            gCODE{" "}
            <span
              className={inverted ? "text-brand-primary" : "text-brand-accent"}
            >
              HRMS
            </span>
          </span>
          <span
            className={cn(
              "mt-1 text-[10px] font-medium tracking-wider uppercase transition-colors duration-200",
              inverted ? "text-white/75" : "text-muted-foreground",
            )}
          >
            {t("site.subtitle")}
          </span>
        </div>
      ) : null}
    </LocalizedLink>
  );
}
