"use client";

import { AnimatePresence, motion, useScroll } from "framer-motion";
import {
  ArrowRightIcon,
  Building2Icon,
  CalendarCheckIcon,
  ChevronDownIcon,
} from "lucide-react";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

import { BrandMark } from "@/components/shared/brand-mark";
import { useDemoModal } from "@/components/shared/demo-modal-provider";
import { LanguageSwitcher } from "@/components/shared/language-switcher";
import { LocalizedLink } from "@/components/shared/localized-link";
import { EASE_ORGANIC } from "@/components/shared/motion";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Button } from "@/components/ui/button";

import { TOP_NAV_ITEMS } from "@/data/site";
import { useT } from "@/i18n/client";
import { isActiveLocalizedPath } from "@/i18n/routing";
import { cn } from "@/lib/utils";

import { MobileNav } from "./mobile-nav";

const NAV_LABEL_KEYS: Record<string, string> = {
  home: "nav.home",
  company: "nav.company",
  pricing: "nav.pricing",
  blogs: "nav.blogs",
};

const SUBNAV_KEYS: Record<string, { labelKey: string; descKey: string }> = {
  "/about": { labelKey: "nav.aboutUs", descKey: "nav.aboutDescription" },
  "/contact": {
    labelKey: "nav.contactUs",
    descKey: "nav.contactDescription",
  },
};

export function SiteHeader() {
  const { t } = useT("common");
  const pathname = usePathname() ?? "/";
  const { openDemoModal } = useDemoModal();
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const openedByHoverRef = useRef(false);
  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  // Every page opens on a navy hero, so the header starts in its on-navy style.
  const onHero = !isScrolled;
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 8);
      setOpenMenuId(null);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const cancelPendingClose = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  function handleMenuHover(id: string | null) {
    cancelPendingClose();
    openedByHoverRef.current = id !== null;
    setOpenMenuId(id);
  }

  function handleMenuClick(id: string) {
    cancelPendingClose();
    if (openMenuId === id && !openedByHoverRef.current) {
      setOpenMenuId(null);
      return;
    }
    openedByHoverRef.current = false;
    setOpenMenuId(id);
  }

  useEffect(() => {
    const el = headerRef.current;
    const navEl = navRef.current;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        cancelPendingClose();
        setOpenMenuId(null);
      }
    }
    function handleClickOutside(e: MouseEvent) {
      if (el && !el.contains(e.target as Node)) {
        cancelPendingClose();
        setOpenMenuId(null);
      }
    }
    function handleNavMouseLeave() {
      cancelPendingClose();
      closeTimerRef.current = setTimeout(() => {
        setOpenMenuId(null);
      }, 140);
    }
    function handleNavMouseEnter() {
      cancelPendingClose();
    }
    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    navEl?.addEventListener("mouseleave", handleNavMouseLeave);
    navEl?.addEventListener("mouseenter", handleNavMouseEnter);
    return () => {
      cancelPendingClose();
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
      navEl?.removeEventListener("mouseleave", handleNavMouseLeave);
      navEl?.removeEventListener("mouseenter", handleNavMouseEnter);
    };
  }, [cancelPendingClose]);

  return (
    <header
      ref={headerRef}
      className={cn("hrms-header-wrapper", isScrolled && "is-scrolled")}
    >
      {/* Solid surface that fades in over the navy once the page scrolls */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{ opacity: isScrolled ? 1 : 0 }}
        transition={{ duration: 0.35, ease: EASE_ORGANIC }}
        className="hrms-header-surface"
      />

      <div className="hrms-header-bar">
        {/* Left: Brand Logo */}
        <div className="relative z-20 shrink-0">
          <BrandMark inverted={onHero} />
        </div>

        {/* Center: Clean Inline Navigation */}
        <nav
          ref={navRef}
          aria-label={t("a11y.mainNav")}
          className="relative z-20 hidden items-center gap-1 lg:flex"
        >
          {TOP_NAV_ITEMS.map((item) => {
            const navLabel = NAV_LABEL_KEYS[item.id]
              ? t(NAV_LABEL_KEYS[item.id])
              : item.label;

            if (item.href && !item.columns) {
              const isActive = isActiveLocalizedPath(pathname, item.href);
              return (
                <LocalizedLink
                  key={item.id}
                  href={item.href}
                  onMouseEnter={() => handleMenuHover(null)}
                  className={cn(
                    "relative shrink-0 whitespace-nowrap rounded-[6px] px-4 py-1.5 text-sm font-medium transition-colors duration-200",
                    isActive
                      ? "font-semibold text-brand-secondary dark:text-white"
                      : "text-foreground/80 hover:bg-surface-container-high/80 hover:text-brand-secondary dark:text-white/85 dark:hover:bg-white/10 dark:hover:text-white",
                    onHero &&
                      (isActive
                        ? "text-white"
                        : "text-white/85 hover:bg-white/10 hover:text-white"),
                  )}
                >
                  {isActive ? (
                    <>
                      <motion.span
                        layoutId="header-nav-active-bg"
                        transition={{ duration: 0.25, ease: EASE_ORGANIC }}
                        className={cn(
                          "absolute inset-0 rounded-[6px]",
                          onHero
                            ? "bg-white/10"
                            : "bg-brand-secondary/[0.08] dark:bg-white/10",
                        )}
                      />
                      <motion.span
                        layoutId="header-nav-active-line"
                        transition={{ duration: 0.25, ease: EASE_ORGANIC }}
                        className="absolute inset-x-2.5 bottom-0 h-[2px] bg-brand-primary"
                      />
                    </>
                  ) : null}
                  <span className="relative z-10">{navLabel}</span>
                </LocalizedLink>
              );
            }

            const isOpen = openMenuId === item.id;
            const isGroupActive =
              item.columns?.[0]?.items.some((sub) =>
                isActiveLocalizedPath(pathname, sub.href),
              ) ?? false;

            return (
              <div key={item.id} className="relative">
                <button
                  type="button"
                  aria-haspopup="menu"
                  aria-expanded={isOpen}
                  onMouseEnter={() => handleMenuHover(item.id)}
                  onClick={() => handleMenuClick(item.id)}
                  className={cn(
                    "relative inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-[6px] px-4 py-1.5 text-sm font-medium transition-colors duration-200",
                    isGroupActive
                      ? "font-semibold text-brand-secondary dark:text-white"
                      : isOpen
                        ? "bg-surface-container-high/80 text-brand-secondary dark:bg-white/10 dark:text-white"
                        : "text-foreground/80 hover:bg-surface-container-high/80 hover:text-brand-secondary dark:text-white/85 dark:hover:bg-white/10 dark:hover:text-white",
                    onHero &&
                      (isGroupActive
                        ? "text-white"
                        : isOpen
                          ? "bg-white/10 text-white"
                          : "text-white/85 hover:bg-white/10 hover:text-white"),
                  )}
                >
                  {isGroupActive ? (
                    <>
                      <motion.span
                        layoutId="header-nav-active-bg"
                        transition={{ duration: 0.25, ease: EASE_ORGANIC }}
                        className={cn(
                          "absolute inset-0 rounded-[6px]",
                          onHero
                            ? "bg-white/10"
                            : "bg-brand-secondary/[0.08] dark:bg-white/10",
                        )}
                      />
                      <motion.span
                        layoutId="header-nav-active-line"
                        transition={{ duration: 0.25, ease: EASE_ORGANIC }}
                        className="absolute inset-x-2.5 bottom-0 h-[2px] bg-brand-primary"
                      />
                    </>
                  ) : null}
                  <span className="relative z-10">{navLabel}</span>
                  <ChevronDownIcon
                    className={cn(
                      "relative z-10 size-3.5 shrink-0 transition-transform duration-300",
                      isOpen &&
                        (isGroupActive
                          ? "rotate-180 text-current"
                          : "rotate-180 text-brand-primary"),
                    )}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && item.columns?.[0] ? (
                    <motion.div
                      key={`${item.id}-dropdown`}
                      initial={{ opacity: 0, y: -8, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6, scale: 0.97 }}
                      transition={{ duration: 0.22, ease: EASE_ORGANIC }}
                      style={{ transformOrigin: "top left" }}
                      className="absolute left-0 top-full z-50 w-76 max-w-[calc(100vw-2rem)] pt-3"
                    >
                      <div className="rounded-[8px] border border-border bg-card p-2 text-foreground shadow-[var(--elevation-4)]">
                        <ul className="space-y-1">
                          {item.columns[0].items.map((link) => {
                            const Icon =
                              link.href === "/contact"
                                ? CalendarCheckIcon
                                : Building2Icon;
                            const isSubActive = isActiveLocalizedPath(
                              pathname,
                              link.href,
                            );
                            const subKeys = SUBNAV_KEYS[link.href];
                            const linkLabel = subKeys
                              ? t(subKeys.labelKey)
                              : link.label;
                            const linkDescription = subKeys
                              ? t(subKeys.descKey)
                              : link.description;

                            return (
                              <li key={link.href}>
                                <LocalizedLink
                                  href={link.href}
                                  onClick={() => setOpenMenuId(null)}
                                  className={cn(
                                    "group flex items-start justify-between gap-3 rounded-[6px] border-l-2 px-3 py-2.5 transition-colors hover:border-l-brand-primary hover:bg-surface-container-low",
                                    isSubActive
                                      ? "border-l-brand-primary bg-surface-container-low"
                                      : "border-transparent",
                                  )}
                                >
                                  <div className="flex items-start gap-2.5">
                                    <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-[6px] bg-brand-secondary/10 text-brand-secondary dark:bg-brand-primary/15 dark:text-brand-primary">
                                      <Icon className="size-3.5" />
                                    </span>
                                    <div>
                                      <span className="block text-sm font-semibold text-foreground group-hover:text-brand-ink">
                                        {linkLabel}
                                      </span>
                                      {linkDescription ? (
                                        <span className="mt-0.5 block text-[11px] leading-snug text-muted-foreground">
                                          {linkDescription}
                                        </span>
                                      ) : null}
                                    </div>
                                  </div>
                                  <ArrowRightIcon className="mt-1 size-3.5 shrink-0 text-muted-foreground opacity-0 transition-all group-hover:translate-x-0.5 group-hover:text-brand-primary group-hover:opacity-100" />
                                </LocalizedLink>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        {/* Right: Primary Demo CTA + Language Switcher + Theme Toggle (+ mobile menu trigger) */}
        <div className="relative z-20 flex shrink-0 items-center gap-2">
          <Button
            type="button"
            size="sm"
            onClick={() => openDemoModal()}
            className="hidden font-semibold lg:inline-flex"
          >
            <span>{t("nav.requestDemo")}</span>
            <ArrowRightIcon aria-hidden="true" className="size-3.5" />
          </Button>
          <LanguageSwitcher inverted={onHero} />
          <ThemeToggle inverted={onHero} />
          <MobileNav inverted={onHero} />
        </div>
      </div>
      <motion.div
        aria-hidden="true"
        style={{ scaleX: scrollYProgress }}
        className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-brand-primary"
      />
    </header>
  );
}
