"use client";

import { ChevronDownIcon, MenuIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { useDemoModal } from "@/components/shared/demo-modal-provider";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

import { TOP_NAV_ITEMS } from "@/data/site";
import { cn } from "@/lib/utils";

export function MobileNav({ inverted = false }: { inverted?: boolean }) {
  const [open, setOpen] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);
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
          "rounded-sm size-9 transition-colors duration-200",
          inverted
            ? "border-white/25 bg-white/10 text-white hover:border-white/50 hover:bg-white/20"
            : "border-border/60 bg-card/55 backdrop-blur-md",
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

          <nav
            aria-label="Mobile Navigation"
            className="mt-4 flex flex-col divide-y divide-border"
          >
            {TOP_NAV_ITEMS.map((item) => {
              if (item.href && !item.columns) {
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="py-3 text-sm font-semibold text-foreground hover:text-primary"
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
                      {item.leftItems && item.leftItems.length > 0 ? (
                        <div className="space-y-1 border-b border-border pb-2">
                          {item.leftTitle ? (
                            <p className="text-[10px] font-bold uppercase tracking-wider text-primary">
                              {item.leftTitle}
                            </p>
                          ) : null}
                          <ul className="space-y-1">
                            {item.leftItems.map((link) => (
                              <li key={link.label}>
                                <Link
                                  href={link.href}
                                  onClick={() => setOpen(false)}
                                  className="flex items-center gap-1.5 py-1 text-xs font-medium text-foreground/85 hover:text-primary"
                                >
                                  <span>{link.label}</span>
                                  {link.badge ? (
                                    <span className="bg-secondary px-1 py-0.5 text-[9px] font-bold uppercase text-secondary-foreground">
                                      {link.badge}
                                    </span>
                                  ) : null}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : null}

                      {item.columns.map((col) => (
                        <div key={col.heading} className="space-y-1">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-primary">
                            {col.heading}
                          </p>
                          <ul className="space-y-1">
                            {col.items.map((link) => (
                              <li key={link.label}>
                                <Link
                                  href={link.href}
                                  onClick={() => setOpen(false)}
                                  className="block py-1 text-xs text-muted-foreground hover:text-primary"
                                >
                                  {link.label}
                                </Link>
                              </li>
                            ))}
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
                Get My Free Demo
              </Button>
            </div>
          </nav>
        </DialogContent>
      </Dialog>
    </div>
  );
}
