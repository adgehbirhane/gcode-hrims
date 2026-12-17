import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold tracking-wide transition-all duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  {
    variants: {
      variant: {
        default:
          "bg-brand-primary text-brand-secondary hover:bg-brand-primary/90 shadow-[var(--elevation-1)]",
        secondary:
          "bg-brand-secondary text-white hover:bg-brand-secondary/90 dark:bg-white dark:text-brand-secondary dark:hover:bg-white/90 shadow-[var(--elevation-1)]",
        outline:
          "border border-border bg-card text-foreground hover:border-brand-secondary/50 hover:bg-brand-secondary/[0.05] hover:text-brand-secondary dark:hover:border-blue-300/50 dark:hover:bg-white/10 dark:hover:text-white",
        ghost:
          "text-foreground hover:bg-brand-secondary/[0.06] hover:text-brand-secondary dark:hover:bg-white/10 dark:hover:text-white",
        link: "text-brand-ink underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-6 py-2",
        sm: "h-9 px-4 text-xs",
        lg: "h-12 px-8 text-base",
        icon: "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}
