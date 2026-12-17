import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold tracking-wide uppercase transition-colors",
  {
    variants: {
      variant: {
        default:
          "border-brand-secondary/25 bg-brand-secondary/10 text-brand-secondary dark:border-white/25 dark:bg-white/10 dark:text-white",
        gold: "border-brand-primary/40 bg-brand-primary/12 text-brand-secondary dark:border-brand-primary/35 dark:bg-brand-primary/18 dark:text-brand-primary",
        solid: "border-brand-secondary bg-brand-secondary text-white",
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
