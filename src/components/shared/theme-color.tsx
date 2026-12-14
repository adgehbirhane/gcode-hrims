"use client";

import { useTheme } from "next-themes";
import { useEffect } from "react";

/**
 * Matches the browser chrome to the header. The theme is a site setting, so an
 * OS-level `prefers-color-scheme` media query would not follow the toggle.
 */
export function ThemeColorSync() {
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const color = resolvedTheme === "dark" ? "#090920" : "#ffffff";
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", color);
  }, [resolvedTheme]);

  return null;
}
