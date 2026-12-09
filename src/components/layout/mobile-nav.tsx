"use client";

import { ArrowRightIcon, ChevronDownIcon, MenuIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { useDemoModal } from "@/components/shared/demo-modal-provider";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";

import { TOP_NAV_ITEMS } from "@/data/site";
import { cn } from "@/lib/utils";

export function MobileNav({ inverted = false }: { inverted?: boolean }) {
  const pathname = usePathname() ?? "";
  const [open, setOpen] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>("company");
  const { openDemoModal } = useDemoModal();

  return (
    <div className="lg:hidden">
      <Button
        type="button"
        variant="outline"
        size="icon"
        aria-label="Open navigation menu"
        onClick={() => setOpen(true)}
        className={cn(
          "rounded-[6px] size-9 transition-colors duration-200",
          inverted
            ? "border-white/25 bg-white/10 text-white hover:border-white/50 hover:bg-white/20"
            : "border-border/60 bg-transparent hover:bg-surface-container-high",
        )}
      >
        <MenuIcon className="size-4" />
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[85vh] max-w-md overflow-y-auto">
          <DialogTitle className="flex items-center gap-2.5 text-lg font-bold">
            <Image
              src="/logo.png"
              alt="gCODE HRIMS"
              width={116}
              height={58}
              className="h-9 w-auto object-contain dark:hidden"
            />
            <Image
              src="/logo-light.png"
              alt="gCODE HRIMS"
              width={116}
              height={58}
              className="hidden h-9 w-auto object-contain dark:block"
            />
            <span className="sr-only">gCODE HRIMS</span>
          </DialogTitle>
          <DialogDescription className="sr-only">
            Site navigation menu for gCODE HRIMS.
          </DialogDescription>

          <nav
            aria-label="Mobile Navigation"
            className="mt-4 flex flex-col divide-y divide-border"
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
                    onClick={() => setOpen(false)}
                    className={cn(
                      "py-3 text-sm font-semibold transition-colors hover:text-primary",
                      isActive
                        ? "border-l-2 border-primary bg-primary/[0.07] pl-3 font-bold text-primary dark:border-secondary dark:bg-primary/20 dark:text-white"
                        : "text-foreground",
                    )}
                  >
                    {item.label}
                  </Link>
                );
              }

              const isExpanded = expandedId === item.id;
              return (
                <div key={item.id} className="py-2">
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => setExpandedId(isExpanded ? null : item.id)}
                    className="flex w-full items-center justify-between py-2 text-left text-sm font-semibold text-foreground"
                  >
                    <span>{item.label}</span>
                    <ChevronDownIcon
                      className={cn(
                        "size-4 text-muted-foreground transition-transform",
                        isExpanded && "rotate-180 text-primary",
                      )}
                    />
                  </button>

                  {isExpanded && item.columns ? (
                    <div className="mt-1 space-y-3 pb-2 pl-2">
                      {item.columns.map((col) => (
                        <div key={col.heading} className="space-y-1">
                          {col.heading !== item.label ? (
                            <p className="text-[10px] font-bold uppercase tracking-wider text-primary dark:text-blue-300">
                              {col.heading}
                            </p>
                          ) : null}
                          <ul className="space-y-1">
                            {col.items.map((link) => {
                              const isSubActive = pathname.startsWith(
                                link.href,
                              );
                              return (
                                <li key={link.label}>
                                  <Link
                                    href={link.href}
                                    onClick={() => setOpen(false)}
                                    className={cn(
                                      "block py-1 text-xs transition-colors hover:text-primary",
                                      isSubActive
                                        ? "border-l-2 border-primary bg-primary/[0.07] pl-2 font-semibold text-primary dark:border-secondary dark:text-white"
                                        : "text-muted-foreground",
                                    )}
                                  >
                                    {link.label}
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      ))}
                    </div>
                  ) : null}
                </div>
              );
            })}

            <div className="pt-4">
              <Button
                type="button"
                className="w-full"
                onClick={() => {
                  setOpen(false);
                  openDemoModal();
                }}
              >
                <span>Request a Demo</span>
                <ArrowRightIcon className="size-4" />
              </Button>
            </div>
          </nav>
        </DialogContent>
      </Dialog>
    </div>
  );
}
