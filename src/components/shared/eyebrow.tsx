import type * as React from "react";

import { cn } from "@/lib/utils";

interface EyebrowProps {
  children: React.ReactNode;
  className?: string;
  /** Use on navy surfaces, where the label is orange in both themes. */
  onDark?: boolean;
}

/** Small ruled label above a heading, shared by every section and banner. */
export function Eyebrow({ children, className, onDark }: EyebrowProps) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em]",
        onDark ? "text-brand-primary" : "text-brand-ink",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="h-0.5 w-8 shrink-0 bg-brand-primary"
      />
      <span>{children}</span>
    </p>
  );
}
