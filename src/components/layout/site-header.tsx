"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRightIcon,
  Building2Icon,
  CalendarCheckIcon,
  ChevronDownIcon,
  ShieldCheckIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

import { BrandMark } from "@/components/shared/brand-mark";
import { useDemoModal } from "@/components/shared/demo-modal-provider";
import { EASE_ORGANIC } from "@/components/shared/motion";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Button } from "@/components/ui/button";

import { TOP_NAV_ITEMS } from "@/data/site";
import { cn } from "@/lib/utils";

import { MobileNav } from "./mobile-nav";

export function SiteHeader() {
  const pathname = usePathname() ?? "";
  const { openDemoModal } = useDemoModal();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isWide, setIsWide] = useState(false);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const openedByHoverRef = useRef(false);
  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
      setOpenMenuId(null);
    };
    const handleResize = () => {
      setIsWide(window.innerWidth >= 1440);
    };

    handleScroll();
    handleResize();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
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
    <header ref={headerRef} className="hrms-header-wrapper">
      <motion.div
        layout
        initial={false}
        animate={{
          maxWidth: isScrolled ? (isWide ? 1120 : 980) : 1280,
          paddingLeft: isScrolled ? 18 : 0,
          paddingRight: isScrolled ? 12 : 0,
        }}
        transition={{
          type: "spring",
          stiffness: 180,
          damping: 28,
        }}
        className={cn(
          "hrms-header-bar w-full",
          isScrolled && "is-scrolled shadow-xs sm:shadow-sm",
        )}
      >
        {/* Left: Brand Logo */}
        <div className="relative z-20 shrink-0">
          <BrandMark
            className={cn(
              "origin-left transition-transform duration-300",
              isScrolled ? "scale-90 sm:scale-95" : "scale-100",
            )}
          />
        </div>

        {/* Center: Clean Inline Navigation */}
        <nav
          ref={navRef}
          aria-label="Main Navigation"
          className="relative z-20 hidden items-center gap-1 lg:flex"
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
                  onMouseEnter={() => handleMenuHover(null)}
                  className={cn(
                    "relative shrink-0 whitespace-nowrap rounded-[6px] px-4 py-1.5 text-sm font-medium transition-colors duration-200",
                    isActive
                      ? "font-semibold text-[#030359] dark:text-white"
                      : "text-foreground/80 hover:bg-surface-container-high/80 hover:text-[#030359] dark:text-white/85 dark:hover:bg-white/10 dark:hover:text-white",
                  )}
                >
                  {isActive ? (
                    <>
                      <motion.span
                        layoutId="header-nav-active-bg"
                        transition={{ duration: 0.25, ease: EASE_ORGANIC }}
                        className="absolute inset-0 rounded-[6px] bg-[#030359]/[0.08] dark:bg-blue-400/20"
                      />
                      <motion.span
                        layoutId="header-nav-active-line"
                        transition={{ duration: 0.25, ease: EASE_ORGANIC }}
                        className="absolute inset-x-2.5 bottom-0 h-[2px] bg-[#f27c22]"
                      />
                    </>
                  ) : null}
                  <span className="relative z-10">{item.label}</span>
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
                  onMouseEnter={() => handleMenuHover(item.id)}
                  onClick={() => handleMenuClick(item.id)}
                  className={cn(
                    "relative inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-[6px] px-4 py-1.5 text-sm font-medium transition-colors duration-200",
                    isGroupActive
                      ? "font-semibold text-[#030359] dark:text-white"
                      : isOpen
                        ? "bg-surface-container-high/80 text-[#030359] dark:bg-white/10 dark:text-white"
                        : "text-foreground/80 hover:bg-surface-container-high/80 hover:text-[#030359] dark:text-white/85 dark:hover:bg-white/10 dark:hover:text-white",
                  )}
                >
                  {isGroupActive ? (
                    <>
                      <motion.span
                        layoutId="header-nav-active-bg"
                        transition={{ duration: 0.25, ease: EASE_ORGANIC }}
                        className="absolute inset-0 rounded-[6px] bg-[#030359]/[0.08] dark:bg-blue-400/20"
                      />
                      <motion.span
                        layoutId="header-nav-active-line"
                        transition={{ duration: 0.25, ease: EASE_ORGANIC }}
                        className="absolute inset-x-2.5 bottom-0 h-[2px] bg-[#f27c22]"
                      />
                    </>
                  ) : null}
                  <span className="relative z-10">{item.label}</span>
                  <ChevronDownIcon
                    className={cn(
                      "relative z-10 size-3.5 shrink-0 transition-transform duration-300",
                      isOpen &&
                        (isGroupActive
                          ? "rotate-180 text-current"
                          : "rotate-180 text-[#f27c22]"),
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
                                : link.href === "/security"
                                  ? ShieldCheckIcon
                                  : Building2Icon;
                            const isSubActive = pathname.startsWith(link.href);
                            return (
                              <li key={link.label}>
                                <Link
                                  href={link.href}
                                  onClick={() => setOpenMenuId(null)}
                                  className={cn(
                                    "group flex items-start justify-between gap-3 border-l-2 px-3 py-2.5 transition-colors hover:border-l-[#f27c22] hover:bg-surface-container-low",
                                    isSubActive
                                      ? "border-l-[#f27c22] bg-surface-container-low"
                                      : "border-transparent",
                                  )}
                                >
                                  <div className="flex items-start gap-2.5">
                                    <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center bg-[#030359]/10 text-[#030359] dark:bg-[#f27c22]/15 dark:text-[#fdba74]">
                                      <Icon className="size-3.5" />
                                    </span>
                                    <div>
                                      <span className="block text-sm font-semibold text-foreground group-hover:text-[#030359] dark:group-hover:text-[#fdba74]">
                                        {link.label}
                                      </span>
                                      {link.description ? (
                                        <span className="mt-0.5 block text-[11px] leading-snug text-muted-foreground">
                                          {link.description}
                                        </span>
                                      ) : null}
                                    </div>
                                  </div>
                                  <ArrowRightIcon className="mt-1 size-3.5 shrink-0 text-muted-foreground opacity-0 transition-all group-hover:translate-x-0.5 group-hover:text-[#f27c22] group-hover:opacity-100" />
                                </Link>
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

        {/* Right: Primary Demo CTA + Theme Toggle (+ mobile menu trigger) */}
        <div className="relative z-20 flex shrink-0 items-center gap-2">
          <Button
            type="button"
            size="sm"
            onClick={() => openDemoModal()}
            className="hidden font-semibold lg:inline-flex"
          >
            <span>Request a Demo</span>
            <ArrowRightIcon aria-hidden="true" className="size-3.5" />
          </Button>
          <ThemeToggle />
          <MobileNav />
        </div>
      </motion.div>
    </header>
  );
}
