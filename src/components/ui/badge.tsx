import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-none border px-2.5 py-0.5 text-xs font-semibold tracking-wide uppercase transition-colors",
  {
    variants: {
      variant: {
        default:
          "border-[#030359]/25 bg-[#030359]/10 text-[#030359] dark:border-blue-300/30 dark:bg-blue-400/15 dark:text-blue-200",
        gold: "border-[#f27c22]/40 bg-[#f27c22]/12 text-[#9a3412] dark:border-[#fb923c]/35 dark:bg-[#f27c22]/18 dark:text-[#fdba74]",
        solid: "border-[#030359] bg-[#030359] text-white",
        outline: "border-border bg-card text-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
