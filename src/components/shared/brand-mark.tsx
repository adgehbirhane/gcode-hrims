import Image from "next/image";
import Link from "next/link";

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
  return (
    <Link
      href="/"
      className={cn(
        "inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap group",
        className,
      )}
    >
      <div className="relative flex shrink-0 items-center justify-center border border-border/70 bg-white px-1.5 py-1 shadow-[var(--elevation-1)] transition-transform duration-200 group-hover:scale-[1.02]">
        <Image
          src="/logo.png"
          alt="GCode Technologies"
          width={108}
          height={32}
          className="h-7 w-auto object-contain sm:h-8"
          priority
        />
        <span
          aria-hidden="true"
          className="absolute -right-1 -bottom-1 size-2 border border-card bg-secondary"
        />
      </div>

      <div className="flex flex-col leading-none">
        <span
          className={cn(
            "text-sm font-bold tracking-wider uppercase transition-colors duration-200 sm:text-base",
            inverted ? "text-white" : "text-foreground",
          )}
        >
          GCode{" "}
          <span className={inverted ? "text-secondary" : "text-primary"}>
            HRIMS
          </span>
        </span>
        {showTagline ? (
          <span
            className={cn(
              "mt-1 text-[10px] font-medium tracking-widest uppercase transition-colors duration-200",
              inverted ? "text-blue-200" : "text-muted-foreground",
            )}
          >
            GCode Technologies
          </span>
        ) : null}
      </div>
    </Link>
  );
}
