"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { ArrowRightIcon, ChevronDownIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

import { BrandMark } from "@/components/shared/brand-mark";
import { EASE_ORGANIC } from "@/components/shared/motion";
import { ThemeToggle } from "@/components/shared/theme-toggle";

import { TOP_NAV_ITEMS } from "@/data/site";
import { cn } from "@/lib/utils";

import { MobileNav } from "./mobile-nav";

export function SiteHeader() {
  const pathname = usePathname() ?? "";
  const startsWithDarkHero = pathname !== "/about";
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const next = latest > 24;
    if (next !== scrolled) setScrolled(next);
  });

  const isHeroOverlay = startsWithDarkHero && !scrolled;

  const cancelPendingClose = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  function handleMenuOpen(id: string | null) {
    cancelPendingClose();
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
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-border/60 bg-background/88 py-2.5 shadow-[var(--elevation-1)] backdrop-blur-lg dark:border-white/10 dark:bg-[#11012b]/88"
          : "bg-transparent py-4",
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-8">
        {/* Left: Always-Transparent Brand Logo Only */}
        <div className="justify-self-start">
          <BrandMark inverted={isHeroOverlay} />
        </div>

        {/* Center: Rectangular Crisp Floating Glass Navigation */}
        <nav
          ref={navRef}
          aria-label="Main Navigation"
          className={cn(
            "hidden items-center justify-self-center gap-1 rounded-sm px-2 py-1.5 transition-all duration-300 lg:flex",
            isHeroOverlay
              ? "border border-white/15 bg-[#1b0542]/50 text-white backdrop-blur-md shadow-[0_10px_28px_rgba(10,1,30,0.35)]"
              : "border border-border/55 bg-card/55 text-foreground backdrop-blur-md shadow-[0_8px_24px_rgba(45,5,107,0.08)] dark:border-white/15 dark:bg-card/45",
          )}
        >
          {TOP_NAV_ITEMS.map((item) => {
            if (item.href && !item.columns) {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onMouseEnter={() => handleMenuOpen(null)}
                  className={cn(
                    "shrink-0 whitespace-nowrap rounded-sm px-4 py-1.5 text-sm font-medium transition-all duration-200",
                    isHeroOverlay
                      ? isActive
                        ? "bg-white/15 font-semibold text-white"
                        : "text-white/90 hover:bg-white/10 hover:text-white"
                      : isActive
                        ? "bg-primary/10 font-semibold text-primary dark:bg-primary/20 dark:text-white"
                        : "text-foreground/80 hover:bg-surface-container-high hover:text-primary",
                  )}
                >
                  {item.label}
                </Link>
              );
            }

            const isOpen = openMenuId === item.id;
            const isGroupActive =
              item.columns?.[0]?.items.some((sub) =>
                pathname.startsWith(sub.href),
              ) ?? false;

            return (
              <div key={item.id} className="relative">
                <button
                  type="button"
                  aria-haspopup="menu"
                  aria-expanded={isOpen}
                  onMouseEnter={() => handleMenuOpen(item.id)}
                  onClick={() => handleMenuOpen(isOpen ? null : item.id)}
                  className={cn(
                    "inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-sm px-4 py-1.5 text-sm font-medium transition-all duration-200",
                    isHeroOverlay
                      ? isOpen || isGroupActive
                        ? "bg-white/15 font-semibold text-white"
                        : "text-white/90 hover:bg-white/10 hover:text-white"
                      : isOpen || isGroupActive
                        ? "bg-primary/10 font-semibold text-primary dark:bg-primary/20 dark:text-white"
                        : "text-foreground/80 hover:bg-surface-container-high hover:text-primary",
                  )}
                >
                  <span>{item.label}</span>
                  <ChevronDownIcon
                    className={cn(
                      "size-3.5 shrink-0 transition-transform duration-300",
                      isOpen &&
                        (isHeroOverlay
                          ? "rotate-180 text-secondary"
                          : "rotate-180 text-primary"),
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
                      className="absolute left-0 top-full z-50 w-76 pt-3"
                    >
                      <div className="border border-border bg-card p-2 text-foreground shadow-[var(--elevation-4)]">
                        <ul className="space-y-1">
                          {item.columns[0].items.map((link) => (
                            <li key={link.label}>
                              <Link
                                href={link.href}
                                onClick={() => setOpenMenuId(null)}
                                className="group flex items-center justify-between gap-3 border-l-2 border-transparent px-3 py-2.5 transition-colors hover:border-l-primary hover:bg-surface-container-low"
                              >
                                <div>
                                  <span className="block text-sm font-semibold text-foreground group-hover:text-primary">
                                    {link.label}
                                  </span>
                                  {link.description ? (
                                    <span className="mt-0.5 block text-[11px] leading-snug text-muted-foreground">
                                      {link.description}
                                    </span>
                                  ) : null}
                                </div>
                                <ArrowRightIcon className="size-3.5 shrink-0 text-muted-foreground opacity-0 transition-all group-hover:translate-x-0.5 group-hover:text-primary group-hover:opacity-100" />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        {/* Right: Theme Icon Only (+ mobile menu trigger on small screens) */}
        <div className="flex items-center justify-self-end gap-2">
          <ThemeToggle inverted={isHeroOverlay} />
          <MobileNav inverted={isHeroOverlay} />
        </div>
      </div>
    </header>
  );
}
