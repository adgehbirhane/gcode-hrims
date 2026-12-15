"use client";

import { MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { useT } from "@/i18n/client";
import { cn } from "@/lib/utils";

export function ThemeToggle({ inverted = false }: { inverted?: boolean }) {
  const { t } = useT("common");
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      aria-label={t("a11y.toggleTheme")}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={cn(
        "rounded-[6px] size-9 transition-colors duration-200",
        inverted
          ? "border-white/25 bg-white/10 text-white hover:border-white/50 hover:bg-white/20"
          : "border-border/60 bg-transparent hover:bg-surface-container-high",
      )}
    >
      <SunIcon className="hidden size-4 text-[#f27c22] dark:block" />
      <MoonIcon
        className={cn(
          "size-4 dark:hidden",
          inverted ? "text-white" : "text-[#030359]",
        )}
      />
    </Button>
  );
}
