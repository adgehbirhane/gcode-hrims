import { cn } from "@/lib/utils";

/**
 * Shared look for the small utility controls on the right of the header
 * (language, theme, mobile menu): same 36px height, hairline border, and a
 * subtle hover. Pair with <Button variant="ghost">.
 */
export function headerControlClass(inverted: boolean, className?: string) {
  return cn(
    "h-9 min-w-9 rounded-md border px-0 transition-colors duration-200",
    inverted
      ? "border-white/15 bg-transparent text-white hover:border-white/25 hover:bg-white/10 hover:text-white"
      : "border-border/40 bg-transparent text-foreground hover:border-border/70 hover:bg-surface-container-high hover:text-foreground",
    className,
  );
}
