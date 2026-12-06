"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { ArrowRightIcon, ChevronDownIcon, SparklesIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

import { BrandMark } from "@/components/shared/brand-mark";
import { EASE_ORGANIC } from "@/components/shared/motion";
import { ThemeToggle } from "@/components/shared/theme-toggle";

import { TOP_NAV_ITEMS } from "@/data/site";
import { cn } from "@/lib/utils";

import { MobileNav } from "./mobile-nav";

const HOME_SECTIONS = [
  { id: "hero", num: "01", label: "Overview" },
  { id: "highlights", num: "02", label: "Highlights" },
  { id: "spotlight", num: "03", label: "Command" },
  { id: "platform", num: "04", label: "Platform" },
  { id: "roi", num: "05", label: "Impact" },
  { id: "ecosystem", num: "06", label: "Ecosystem" },
  { id: "roles", num: "07", label: "Roles" },
  { id: "faq", num: "08", label: "FAQ" },
] as const;

export function SiteHeader() {
  const pathname = usePathname() ?? "";
  const isHomePage = pathname === "/";
  const startsWithDarkHero = pathname !== "/about";
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [activeSectionId, setActiveSectionId] = useState<string>("hero");
  const headerRef = useRef<HTMLElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const next = latest > 32;
    if (next !== scrolled) setScrolled(next);
  });

  useEffect(() => {
    if (!isHomePage || typeof IntersectionObserver === "undefined") return;
    const elements = HOME_SECTIONS.map((s) =>
      document.getElementById(s.id),
    ).filter((el): el is HTMLElement => Boolean(el));
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSectionId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-22% 0px -55% 0px",
        threshold: [0.08, 0.25, 0.5],
      },
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, [isHomePage]);

  const isHeroOverlay = startsWithDarkHero && !scrolled && !openMenuId;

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
    function handleMouseLeave() {
      cancelPendingClose();
      closeTimerRef.current = setTimeout(() => {
        setOpenMenuId(null);
      }, 130);
    }
    function handleMouseEnter() {
      cancelPendingClose();
    }
    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    el?.addEventListener("mouseleave", handleMouseLeave);
    el?.addEventListener("mouseenter", handleMouseEnter);
    return () => {
      cancelPendingClose();
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
      el?.removeEventListener("mouseleave", handleMouseLeave);
      el?.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [cancelPendingClose]);

  return (
    <header ref={headerRef} className="sticky top-0 z-40">
      <div
        className={cn(
          "relative transition-all duration-300",
          isHeroOverlay
            ? "bg-header-hero text-white"
            : scrolled
              ? "bg-card/94 text-foreground shadow-[var(--elevation-3)] backdrop-blur-xl"
              : "bg-card/95 text-foreground backdrop-blur-xl",
        )}
      >
        <div
          className={cn(
            "mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 transition-all duration-300 sm:px-6 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-8",
            scrolled ? "h-14" : "h-16",
          )}
        >
          {/* Left: Logo Only */}
          <div className="justify-self-start">
            <BrandMark inverted={isHeroOverlay} />
          </div>

          {/* Center: Minimal Navigation */}
          <nav
            aria-label="Main Navigation"
            className="hidden items-center justify-self-center gap-2 xl:gap-4 lg:flex"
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
                      "shrink-0 whitespace-nowrap border-b-2 px-3 py-2 text-sm font-medium transition-colors duration-200",
                      isHeroOverlay
                        ? isActive
                          ? "border-secondary bg-white/12 text-white"
                          : "border-transparent text-white/95 hover:bg-white/10 hover:text-white"
                        : isActive
                          ? "border-primary bg-primary/5 text-primary"
                          : "border-transparent text-foreground/85 hover:bg-accent hover:text-primary",
                    )}
                  >
                    {item.label}
                  </Link>
                );
              }

              const isOpen = openMenuId === item.id;
              return (
                <div key={item.id} className="relative">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onMouseEnter={() => handleMenuOpen(item.id)}
                    onClick={() => handleMenuOpen(isOpen ? null : item.id)}
                    className={cn(
                      "relative inline-flex shrink-0 items-center gap-1 whitespace-nowrap px-3 py-2 text-sm font-medium transition-colors duration-200",
                      isHeroOverlay
                        ? isOpen
                          ? "bg-white/15 text-white"
                          : "text-white/95 hover:bg-white/10 hover:text-white"
                        : isOpen
                          ? "bg-primary/10 text-primary"
                          : "text-foreground/85 hover:bg-accent hover:text-primary",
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
                    {isOpen ? (
                      <motion.span
                        layoutId="header-nav-indicator"
                        transition={{ duration: 0.32, ease: EASE_ORGANIC }}
                        className={cn(
                          "absolute inset-x-0 bottom-0 h-0.5",
                          isHeroOverlay ? "bg-secondary" : "bg-primary",
                        )}
                      />
                    ) : null}
                  </button>

                  <AnimatePresence>
                    {isOpen && item.columns?.[0] ? (
                      <motion.div
                        key={`${item.id}-dropdown`}
                        initial={{ opacity: 0, y: -8, scaleY: 0.96 }}
                        animate={{ opacity: 1, y: 0, scaleY: 1 }}
                        exit={{ opacity: 0, y: -6, scaleY: 0.96 }}
                        transition={{ duration: 0.22, ease: EASE_ORGANIC }}
                        style={{ transformOrigin: "top left" }}
                        className="absolute left-0 top-full z-50 w-76 pt-2"
                      >
                        <div className="border border-border bg-card p-2 shadow-[var(--elevation-4)]">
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

          {/* Right: Theme Icon Only (plus mobile drawer trigger below lg) */}
          <div className="flex items-center justify-self-end gap-2">
            <ThemeToggle inverted={isHeroOverlay} />
            <MobileNav inverted={isHeroOverlay} />
          </div>
        </div>

        {/* Section-Change Scroll-Spy Bar (visible on Home once scrolled past top) */}
        <AnimatePresence>
          {isHomePage && scrolled && !openMenuId ? (
            <motion.div
              key="section-spy-bar"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: EASE_ORGANIC }}
              className="hidden overflow-hidden bg-surface-container-low/85 backdrop-blur-md md:block"
            >
              <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-1.5 sm:px-6 lg:px-8">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                  <SparklesIcon className="size-3 text-secondary" />
                  <span>Section</span>
                </span>
                <div className="flex items-center gap-1 overflow-x-auto [scrollbar-width:none]">
                  {HOME_SECTIONS.map((sec) => {
                    const isActive = activeSectionId === sec.id;
                    return (
                      <a
                        key={sec.id}
                        href={`#${sec.id}`}
                        className={cn(
                          "relative shrink-0 px-2.5 py-1 text-[11px] font-medium transition-colors",
                          isActive
                            ? "font-semibold text-primary-foreground"
                            : "text-muted-foreground hover:text-foreground",
                        )}
                      >
                        {isActive ? (
                          <motion.span
                            layoutId="header-section-pill"
                            transition={{ duration: 0.28, ease: EASE_ORGANIC }}
                            className="absolute inset-0 bg-primary"
                          />
                        ) : null}
                        <span className="relative z-10 flex items-center gap-1">
                          <span
                            className={cn(
                              "font-mono text-[10px]",
                              isActive ? "text-secondary" : "opacity-60",
                            )}
                          >
                            {sec.num}
                          </span>
                          <span>{sec.label}</span>
                        </span>
                      </a>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}
