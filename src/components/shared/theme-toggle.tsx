"use client";

import { MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

import { headerControlClass } from "@/components/shared/header-control";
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
      variant="ghost"
      size="icon"
      aria-label={t("a11y.toggleTheme")}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={headerControlClass(inverted)}
    >
      <SunIcon className="hidden size-4 text-brand-primary dark:block" />
      <MoonIcon
        className={cn(
          "size-4 dark:hidden",
          inverted ? "text-white" : "text-brand-secondary",
        )}
      />
    </Button>
  );
}
