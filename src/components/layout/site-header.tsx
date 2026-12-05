"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  type Variants,
} from "framer-motion";
import { ArrowRightIcon, ChevronDownIcon, SparklesIcon, XIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

import { BrandMark } from "@/components/shared/brand-mark";
import { useDemoModal } from "@/components/shared/demo-modal-provider";
import { ModuleIcon } from "@/components/shared/module-icon";
import { EASE_ORGANIC } from "@/components/shared/motion";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Button } from "@/components/ui/button";

import { TOP_NAV_ITEMS } from "@/data/site";
import { cn } from "@/lib/utils";
import type { TopNavItem } from "@/types/hrims";

import { MobileNav } from "./mobile-nav";

const MENU_CONTAINER_VARIANTS: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.04,
      delayChildren: 0.09,
    },
  },
};

const MENU_ITEM_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.34,
      ease: EASE_ORGANIC,
    },
  },
};

function MegaMenuPanel({
  menu,
  onClose,
}: {
  menu: TopNavItem;
  onClose: () => void;
}) {
  const isCompact = menu.layout === "compact";
  const columns = menu.columns ?? [];

  return (
    <motion.div
      key={menu.id}
      initial={{ opacity: 0, y: -16, scaleY: 0.96 }}
      animate={{ opacity: 1, y: 0, scaleY: 1 }}
      exit={{ opacity: 0, y: -10, scaleY: 0.97 }}
      transition={{ duration: 0.38, ease: EASE_ORGANIC }}
      style={{ transformOrigin: "top center" }}
      className="pointer-events-none absolute inset-x-0 top-full hidden pt-0 lg:block"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={cn(
            "pointer-events-auto border border-t-0 border-border bg-card shadow-[var(--elevation-4)]",
            isCompact && "mx-auto max-w-3xl",
          )}
        >
          <div className="grid grid-cols-12">
            {/* Left Sidebar: OrangeHRM-style Overview Panel */}
            <div
              className={cn(
                "border-r border-border bg-surface-container-low p-6 dark:bg-slate-900/70",
                isCompact ? "col-span-5" : "col-span-3",
              )}
            >
              {menu.leftTitle ? (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.32,
                    delay: 0.06,
                    ease: EASE_ORGANIC,
                  }}
                  className="mb-4"
                >
                  <p className="text-xs font-bold uppercase tracking-wider text-primary">
                    {menu.leftTitle}
                  </p>
                  <div className="mt-1.5 h-0.5 w-8 bg-yellow-500" />
                </motion.div>
              ) : null}

              <motion.ul
                variants={MENU_CONTAINER_VARIANTS}
                initial="hidden"
                animate="visible"
                className="space-y-1.5"
              >
                {(menu.leftItems ?? []).map((item) => (
                  <motion.li key={item.label} variants={MENU_ITEM_VARIANTS}>
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className="group flex items-start gap-2.5 border-l-2 border-transparent px-2 py-2 transition-colors hover:border-l-primary hover:bg-card"
                    >
                      {item.icon ? (
                        <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center border border-border bg-card text-primary group-hover:border-primary/40 group-hover:bg-primary/10">
                          <ModuleIcon name={item.icon} className="size-3.5" />
                        </span>
                      ) : null}
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-1.5">
                          <span className="text-[13px] font-semibold leading-tight text-foreground group-hover:text-primary">
                            {item.label}
                          </span>
                          {item.badge ? (
                            <span className="bg-yellow-500 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-brand-gold-foreground">
                              {item.badge}
                            </span>
                          ) : null}
                        </span>
                        {item.description ? (
                          <span className="mt-0.5 block text-[11px] leading-snug text-muted-foreground">
                            {item.description}
                          </span>
                        ) : null}
                      </span>
                    </Link>
                  </motion.li>
                ))}
              </motion.ul>
            </div>

            {/* Right Panel: Structured 4-Col Modules or Compact Company List */}
            <div className={cn("p-6", isCompact ? "col-span-7" : "col-span-9")}>
              {isCompact ? (
                <div className="space-y-1">
                  <p className="mb-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    {columns[0]?.heading ?? "Company"}
                  </p>
                  <motion.ul
                    variants={MENU_CONTAINER_VARIANTS}
                    initial="hidden"
                    animate="visible"
                    className="space-y-1"
                  >
                    {(columns[0]?.items ?? []).map((link) => (
                      <motion.li key={link.label} variants={MENU_ITEM_VARIANTS}>
                        <Link
                          href={link.href}
                          onClick={onClose}
                          className="group flex items-center justify-between gap-4 border border-transparent px-3 py-2.5 transition-colors hover:border-border hover:bg-surface-container-low"
                        >
                          <div>
                            <span className="block text-sm font-semibold text-foreground group-hover:text-primary">
                              {link.label}
                            </span>
                            {link.description ? (
                              <span className="mt-0.5 block text-xs text-muted-foreground">
                                {link.description}
                              </span>
                            ) : null}
                          </div>
                          <ArrowRightIcon className="size-3.5 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:text-primary group-hover:opacity-100" />
                        </Link>
                      </motion.li>
                    ))}
                  </motion.ul>
                </div>
              ) : (
                <div>
                  {/* Top Category Row */}
                  <motion.div
                    variants={MENU_CONTAINER_VARIANTS}
                    initial="hidden"
                    animate="visible"
                    className="grid grid-cols-4 gap-5"
                  >
                    {columns.map((col) => {
                      const content = (
                        <div className="group flex items-start gap-2.5 p-2 transition-colors hover:bg-surface-container-low">
                          {col.icon ? (
                            <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center bg-primary/10 text-primary">
                              <ModuleIcon name={col.icon} className="size-4" />
                            </span>
                          ) : null}
                          <div className="min-w-0">
                            <span className="block text-[13px] font-bold text-foreground group-hover:text-primary">
                              {col.heading}
                            </span>
                            {col.description ? (
                              <span className="mt-0.5 block text-[11px] leading-snug text-muted-foreground">
                                {col.description}
                              </span>
                            ) : null}
                          </div>
                        </div>
                      );

                      return (
                        <motion.div
                          key={col.heading}
                          variants={MENU_ITEM_VARIANTS}
                        >
                          {col.href ? (
                            <Link href={col.href} onClick={onClose}>
                              {content}
                            </Link>
                          ) : (
                            content
                          )}
                        </motion.div>
                      );
                    })}
                  </motion.div>

                  {/* Sub Modules Divider */}
                  {menu.subSectionLabel ? (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3, delay: 0.14 }}
                      className="my-4 flex items-center gap-3 border-t border-border pt-3.5"
                    >
                      <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                        {menu.subSectionLabel}
                      </span>
                    </motion.div>
                  ) : null}

                  {/* Aligned Sub-Module Link Columns */}
                  <motion.div
                    variants={MENU_CONTAINER_VARIANTS}
                    initial="hidden"
                    animate="visible"
                    className="grid grid-cols-4 gap-5"
                  >
                    {columns.map((col) => (
                      <motion.ul
                        key={`${col.heading}-links`}
                        variants={MENU_ITEM_VARIANTS}
                        className="space-y-1"
                      >
                        {col.items.map((link) => (
                          <li key={link.label}>
                            <Link
                              href={link.href}
                              onClick={onClose}
                              className="group block border-l-2 border-transparent px-2 py-1.5 transition-colors hover:border-l-primary hover:bg-surface-container-low"
                            >
                              <span className="block text-[13px] font-semibold leading-tight text-foreground group-hover:text-primary">
                                {link.label}
                              </span>
                              {link.description ? (
                                <span className="mt-0.5 block text-[11px] leading-snug text-muted-foreground">
                                  {link.description}
                                </span>
                              ) : null}
                            </Link>
                          </li>
                        ))}
                      </motion.ul>
                    ))}
                  </motion.div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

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
  const { openDemoModal } = useDemoModal();
  const { scrollY, scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });
  const [scrolled, setScrolled] = useState(false);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [showPromo, setShowPromo] = useState(true);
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

  const activeMenu = TOP_NAV_ITEMS.find((item) => item.id === openMenuId);

  return (
    <header ref={headerRef} className="sticky top-0 z-40">
      {/* Top Institutional Announcement Strip — shares hero navy atmosphere and collapses cleanly on scroll */}
      <AnimatePresence initial={false}>
        {showPromo && !scrolled ? (
          <motion.div
            key="promo-eyelash"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: EASE_ORGANIC }}
            className="overflow-hidden border-b border-white/10 bg-[#020229]/95 text-xs text-blue-100"
          >
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 sm:px-6 lg:px-8">
              <div className="mx-auto flex flex-wrap items-center justify-center gap-2 text-center">
                <span className="inline-flex items-center gap-1.5 bg-secondary px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-secondary-foreground">
                  <span className="relative flex size-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-secondary-foreground/60" />
                    <span className="relative inline-flex size-1.5 rounded-full bg-secondary-foreground" />
                  </span>
                  2026 Rollout
                </span>
                <span className="text-blue-100/95">
                  Guided data migration &amp; biometric device setup included
                  for new institutional deployments.
                </span>
                <button
                  type="button"
                  onClick={() => openDemoModal(["2026 Rollout Onboarding"])}
                  className="group inline-flex items-center gap-1 font-semibold text-secondary underline decoration-secondary/50 underline-offset-4 transition-colors hover:text-white"
                >
                  <span>See Details</span>
                  <ArrowRightIcon className="size-3 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
              </div>
              <button
                type="button"
                aria-label="Dismiss announcement"
                onClick={() => setShowPromo(false)}
                className="shrink-0 p-1 text-blue-200/80 transition-colors hover:bg-white/10 hover:text-white"
              >
                <XIcon className="size-3.5" />
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Main Header Bar — matches Hero background at top, morphs into elevated frosted surface on scroll */}
      <div
        className={cn(
          "relative border-b transition-all duration-300 backdrop-blur-xl",
          isHeroOverlay
            ? "bg-header-hero border-white/10 text-white"
            : scrolled
              ? "border-border bg-card/94 text-foreground shadow-[var(--elevation-3)]"
              : "border-border/80 bg-card/95 text-foreground",
        )}
      >
        <div
          className={cn(
            "mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 transition-all duration-300 sm:px-6 lg:px-8",
            scrolled ? "h-14" : "h-16",
          )}
        >
          <div className="flex min-w-0 items-center gap-6 xl:gap-8">
            <BrandMark inverted={isHeroOverlay} />

            <nav
              aria-label="Main Navigation"
              className="hidden lg:flex items-center gap-1 xl:gap-2"
            >
              {TOP_NAV_ITEMS.map((item) => {
                if (item.href && !item.columns) {
                  const isActive = pathname.startsWith(item.href);
                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      onMouseEnter={() => handleMenuOpen(null)}
                      className={cn(
                        "shrink-0 whitespace-nowrap border-b-2 px-3 py-2 text-sm font-medium transition-colors duration-200",
                        isHeroOverlay
                          ? isActive
                            ? "border-secondary bg-white/10 text-white"
                            : "border-transparent text-blue-100/90 hover:bg-white/10 hover:text-white"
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
                  <button
                    key={item.id}
                    type="button"
                    aria-expanded={isOpen}
                    onMouseEnter={() => handleMenuOpen(item.id)}
                    onClick={() => handleMenuOpen(isOpen ? null : item.id)}
                    className={cn(
                      "relative inline-flex shrink-0 items-center gap-1 whitespace-nowrap px-3 py-2 text-sm font-medium transition-colors duration-200",
                      isHeroOverlay
                        ? isOpen
                          ? "bg-white/15 text-white"
                          : "text-blue-100/90 hover:bg-white/10 hover:text-white"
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
                );
              })}
            </nav>
          </div>

          <div className="flex shrink-0 items-center gap-2.5">
            <ThemeToggle inverted={isHeroOverlay} />

            <Button
              type="button"
              size="sm"
              variant={isHeroOverlay ? "secondary" : "default"}
              onClick={() => {
                setOpenMenuId(null);
                openDemoModal();
              }}
              className="hidden whitespace-nowrap sm:inline-flex"
            >
              Book a Demo
              <ArrowRightIcon className="size-3.5" />
            </Button>

            <Button
              asChild
              variant="outline"
              size="sm"
              className={cn(
                "hidden whitespace-nowrap md:inline-flex transition-colors duration-200",
                isHeroOverlay &&
                  "border-white/30 bg-white/10 text-white hover:border-white hover:bg-white/20",
              )}
            >
              <Link href="/contact">Contact Sales</Link>
            </Button>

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
              className="hidden overflow-hidden border-t border-border/60 bg-surface-container-low/85 backdrop-blur-md md:block"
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

        {/* Continuous Scroll Progress Hairline */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: smoothProgress }}
          className="h-[2px] w-full origin-left bg-gradient-to-r from-primary via-secondary to-primary"
        />
      </div>

      {/* OrangeHRM-style Two-Zone Split Mega-Menu Dropdown */}
      <AnimatePresence>
        {activeMenu?.columns ? (
          <MegaMenuPanel
            menu={activeMenu}
            onClose={() => setOpenMenuId(null)}
          />
        ) : null}
      </AnimatePresence>
    </header>
  );
}
