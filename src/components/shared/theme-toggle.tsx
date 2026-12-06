"use client";

import { MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";

import { cn } from "@/lib/utils";

export function ThemeToggle({ inverted = false }: { inverted?: boolean }) {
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
      aria-label="Toggle color theme"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={cn(
        "rounded-[6px] size-9 transition-colors duration-200",
        inverted
          ? "border-white/25 bg-white/10 text-white hover:border-white/50 hover:bg-white/20"
          : "border-border/60 bg-transparent hover:bg-surface-container-high",
      )}
    >
      {isDark ? (
        <SunIcon className="size-4 text-secondary" />
      ) : (
        <MoonIcon
          className={cn("size-4", inverted ? "text-white" : "text-primary")}
        />
      )}
    </Button>
  );
}
