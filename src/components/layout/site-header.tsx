"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import {
  ArrowRightIcon,
  ChevronDownIcon,
  PhoneIcon,
  XIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { BrandMark } from "@/components/shared/brand-mark";
import { useDemoModal } from "@/components/shared/demo-modal-provider";
import { ModuleIcon } from "@/components/shared/module-icon";
import { EASE_ORGANIC } from "@/components/shared/motion";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Button } from "@/components/ui/button";

import { SITE_CONFIG, TOP_NAV_ITEMS } from "@/data/site";
import { cn } from "@/lib/utils";
import type { TopNavItem } from "@/types/hrims";

import { MobileNav } from "./mobile-nav";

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
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.16, ease: EASE_ORGANIC }}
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
                <div className="mb-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-primary">
                    {menu.leftTitle}
                  </p>
                  <div className="mt-1.5 h-0.5 w-8 bg-yellow-500" />
                </div>
              ) : null}

              <ul className="space-y-1.5">
                {(menu.leftItems ?? []).map((item) => (
                  <li key={item.label}>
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
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Panel: Structured 4-Col Modules or Compact Company List */}
            <div className={cn("p-6", isCompact ? "col-span-7" : "col-span-9")}>
              {isCompact ? (
                <div className="space-y-1">
                  <p className="mb-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    {columns[0]?.heading ?? "Company"}
                  </p>
                  <ul className="space-y-1">
                    {(columns[0]?.items ?? []).map((link) => (
                      <li key={link.label}>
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
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <div>
                  {/* Top Category Row */}
                  <div className="grid grid-cols-4 gap-5">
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
                        <div key={col.heading}>
                          {col.href ? (
                            <Link href={col.href} onClick={onClose}>
                              {content}
                            </Link>
                          ) : (
                            content
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Sub Modules Divider */}
                  {menu.subSectionLabel ? (
                    <div className="my-4 flex items-center gap-3 border-t border-border pt-3.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                        {menu.subSectionLabel}
                      </span>
                    </div>
                  ) : null}

                  {/* Aligned Sub-Module Link Columns */}
                  <div className="grid grid-cols-4 gap-5">
                    {columns.map((col) => (
                      <ul key={`${col.heading}-links`} className="space-y-1">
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
                      </ul>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function SiteHeader() {
  const pathname = usePathname() ?? "";
  const { openDemoModal } = useDemoModal();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [showPromo, setShowPromo] = useState(true);
  const headerRef = useRef<HTMLElement>(null);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const next = latest > 16;
    if (next !== scrolled) setScrolled(next);
  });

  useEffect(() => {
    const el = headerRef.current;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpenMenuId(null);
    }
    function handleClickOutside(e: MouseEvent) {
      if (el && !el.contains(e.target as Node)) {
        setOpenMenuId(null);
      }
    }
    function handleMouseLeave() {
      setOpenMenuId(null);
    }
    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    el?.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
      el?.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  const activeMenu = TOP_NAV_ITEMS.find((item) => item.id === openMenuId);

  return (
    <header ref={headerRef} className="sticky top-0 z-40">
      {/* Top Promo Eyelash Bar */}
      {showPromo ? (
        <div className="border-b border-yellow-500/40 bg-secondary-container px-4 py-2 text-xs text-on-secondary-container">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
            <p className="mx-auto flex flex-wrap items-center justify-center gap-1.5 text-center">
              <span className="font-bold">2026 Institutional Rollout:</span>
              <span>
                Guided data migration &amp; biometric device setup included for
                new deployments.
              </span>
              <button
                type="button"
                onClick={() => openDemoModal(["2026 Rollout Onboarding"])}
                className="font-bold text-primary underline underline-offset-2 hover:text-blue-700 dark:text-yellow-300"
              >
                See Details
              </button>
            </p>
            <button
              type="button"
              aria-label="Dismiss announcement"
              onClick={() => setShowPromo(false)}
              className="shrink-0 p-0.5 text-muted-foreground hover:text-foreground"
            >
              <XIcon className="size-3.5" />
            </button>
          </div>
        </div>
      ) : null}

      <div
        className={cn(
          "border-b transition-all duration-300 backdrop-blur-md",
          scrolled
            ? "border-border bg-card/98 shadow-[var(--elevation-2)]"
            : "border-border/80 bg-card/95",
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-7">
            <BrandMark showTagline />

            <nav
              aria-label="Main Navigation"
              className="hidden lg:flex items-center gap-1"
            >
              {TOP_NAV_ITEMS.map((item) => {
                if (item.href && !item.columns) {
                  const isActive = pathname.startsWith(item.href);
                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      onMouseEnter={() => setOpenMenuId(null)}
                      className={cn(
                        "border-b-2 px-3.5 py-2 text-sm font-medium transition-colors",
                        isActive
                          ? "border-primary text-primary bg-primary/5"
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
                    onMouseEnter={() => setOpenMenuId(item.id)}
                    onClick={() => setOpenMenuId(isOpen ? null : item.id)}
                    className={cn(
                      "inline-flex items-center gap-1 px-3.5 py-2 text-sm font-medium transition-colors",
                      isOpen
                        ? "bg-primary/10 text-primary"
                        : "text-foreground/85 hover:bg-accent hover:text-primary",
                    )}
                  >
                    <span>{item.label}</span>
                    <ChevronDownIcon
                      className={cn(
                        "size-3.5 transition-transform duration-200",
                        isOpen && "rotate-180 text-primary",
                      )}
                    />
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`}
              className="hidden xl:inline-flex items-center gap-1.5 px-2 text-xs font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              <PhoneIcon className="size-3.5 text-primary" />
              <span>{SITE_CONFIG.phone}</span>
            </a>

            <ThemeToggle />

            <Button
              type="button"
              size="sm"
              onClick={() => {
                setOpenMenuId(null);
                openDemoModal();
              }}
              className="hidden sm:inline-flex"
            >
              Get My Free Demo
              <ArrowRightIcon className="size-3.5" />
            </Button>

            <Button
              asChild
              variant="outline"
              size="sm"
              className="hidden md:inline-flex"
            >
              <Link href="/contact">Contact Sales</Link>
            </Button>

            <MobileNav />
          </div>
        </div>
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
