import Link from "next/link";

import { cn } from "@/lib/utils";

interface BrandMarkProps {
  className?: string;
  showTagline?: boolean;
}

export function BrandMark({ className, showTagline = false }: BrandMarkProps) {
  return (
    <Link
      href="/"
      className={cn(
        "inline-flex shrink-0 items-center gap-3 whitespace-nowrap group",
        className,
      )}
    >
      <div className="relative flex size-9 shrink-0 items-center justify-center border border-primary/30 bg-primary text-primary-foreground shadow-[var(--elevation-1)]">
        <svg
          viewBox="0 0 32 32"
          className="size-6"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M16 4L27 10.5V21.5L16 28L5 21.5V10.5L16 4Z"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="M16 10V16H22"
            stroke="#FDC800"
            strokeWidth="2.4"
            strokeLinecap="square"
          />
          <rect x="10" y="19" width="12" height="2.2" fill="currentColor" />
        </svg>
        <span
          aria-hidden="true"
          className="absolute -right-1 -bottom-1 size-2.5 border border-card bg-secondary"
        />
      </div>

      <div className="flex flex-col leading-none">
        <span className="text-base font-bold tracking-wider uppercase text-foreground sm:text-lg">
          GCode <span className="text-primary">HRIMS</span>
        </span>
        {showTagline ? (
          <span className="mt-1 text-[10px] font-medium tracking-widest uppercase text-muted-foreground">
            GCode Technologies
          </span>
        ) : null}
      </div>
    </Link>
  );
}
