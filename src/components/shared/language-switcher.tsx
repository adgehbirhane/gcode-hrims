"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckIcon, ChevronDownIcon, GlobeIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { EASE_ORGANIC } from "@/components/shared/motion";
import { Button } from "@/components/ui/button";
import { useCurrentLocale, useSwitchLocale, useT } from "@/i18n/client";
import { type AppLocale, LOCALE_META, SUPPORTED_LNGS } from "@/i18n/config";
import { cn } from "@/lib/utils";

interface LanguageSwitcherProps {
  inverted?: boolean;
  variant?: "header" | "mobile";
  onLocaleSelect?: () => void;
}

export function LanguageSwitcher({
  inverted = false,
  variant = "header",
  onLocaleSelect,
}: LanguageSwitcherProps) {
  const { t } = useT("common");
  const currentLocale = useCurrentLocale();
  const switchLocale = useSwitchLocale();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
      }
    }
    function handleClickOutside(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  async function handleSelect(locale: AppLocale) {
    setOpen(false);
    onLocaleSelect?.();
    if (locale !== currentLocale) {
      await switchLocale(locale);
    }
  }

  const activeMeta = LOCALE_META[currentLocale];

  if (variant === "mobile") {
    return (
      <div className="space-y-2 py-3">
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          <GlobeIcon className="size-3.5 text-[#f27c22]" />
          <span>{t("language.label")}</span>
        </p>
        <fieldset
          aria-label={t("a11y.languageSwitcher")}
          className="grid grid-cols-2 gap-2 border-0 p-0"
        >
          {SUPPORTED_LNGS.map((code) => {
            const meta = LOCALE_META[code];
            const isActive = code === currentLocale;
            return (
              <button
                key={code}
                type="button"
                aria-pressed={isActive}
                onClick={() => void handleSelect(code)}
                className={cn(
                  "flex items-center justify-between rounded-[6px] border px-3 py-2 text-left text-xs transition-colors",
                  isActive
                    ? "border-[#030359] border-b-2 border-b-[#f27c22] bg-[#030359]/[0.08] font-semibold text-[#030359] dark:border-[#f27c22] dark:bg-[#f27c22]/20 dark:text-white"
                    : "border-border bg-card text-foreground hover:border-primary/40",
                )}
              >
                <span className="truncate">{meta.nativeName}</span>
                <span className="ml-1.5 shrink-0 font-mono text-[10px] text-muted-foreground">
                  {meta.shortCode}
                </span>
              </button>
            );
          })}
        </fieldset>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative">
      <Button
        type="button"
        variant="outline"
        size="sm"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`${t("a11y.languageSwitcher")} (${activeMeta.nativeName})`}
        onClick={() => setOpen((prev) => !prev)}
        className={cn(
          "h-9 gap-1.5 rounded-[6px] px-2.5 text-xs font-semibold transition-colors duration-200",
          inverted
            ? "border-white/25 bg-white/10 text-white hover:border-white/50 hover:bg-white/20 hover:text-white"
            : "border-border/60 bg-transparent text-foreground hover:bg-surface-container-high",
        )}
      >
        <GlobeIcon
          aria-hidden="true"
          className={cn(
            "size-3.5 shrink-0",
            inverted ? "text-[#f27c22]" : "text-[#030359] dark:text-[#f27c22]",
          )}
        />
        <span>{activeMeta.shortCode}</span>
        <ChevronDownIcon
          aria-hidden="true"
          className={cn(
            "size-3 shrink-0 opacity-75 transition-transform duration-200",
            open && "rotate-180",
          )}
        />
      </Button>

      <AnimatePresence>
        {open ? (
          <motion.div
            role="menu"
            aria-label={t("language.select")}
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.18, ease: EASE_ORGANIC }}
            style={{ transformOrigin: "top right" }}
            className="absolute right-0 top-full z-50 mt-2 w-52 rounded-[8px] border border-border bg-card p-1.5 text-foreground shadow-[var(--elevation-4)]"
          >
            {SUPPORTED_LNGS.map((code) => {
              const meta = LOCALE_META[code];
              const isActive = code === currentLocale;
              return (
                <button
                  key={code}
                  type="button"
                  role="menuitemradio"
                  aria-checked={isActive}
                  onClick={() => void handleSelect(code)}
                  className={cn(
                    "flex w-full items-center justify-between gap-2 rounded-[6px] px-2.5 py-2 text-left text-xs transition-colors",
                    isActive
                      ? "bg-[#030359]/[0.08] font-semibold text-[#030359] dark:bg-[#f27c22]/20 dark:text-white"
                      : "text-foreground hover:bg-surface-container-low",
                  )}
                >
                  <div className="min-w-0">
                    <span className="block truncate text-[13px] font-medium">
                      {meta.nativeName}
                    </span>
                    {meta.englishName !== meta.nativeName ? (
                      <span className="block text-[10px] text-muted-foreground">
                        {meta.englishName}
                      </span>
                    ) : null}
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <span className="font-mono text-[10px] text-muted-foreground">
                      {meta.shortCode}
                    </span>
                    {isActive ? (
                      <CheckIcon className="size-3.5 text-[#f27c22]" />
                    ) : null}
                  </div>
                </button>
              );
            })}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
