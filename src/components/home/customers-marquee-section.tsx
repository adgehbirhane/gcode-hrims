"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { EASE_ORGANIC, Reveal } from "@/components/shared/motion";
import { SectionCurve } from "@/components/shared/section-curve";
import { Button } from "@/components/ui/button";
import { TRUSTED_CUSTOMERS } from "@/data/site";
import { useT } from "@/i18n/client";
import { cn } from "@/lib/utils";

const AUTO_ADVANCE_MS = 5500;
const CUSTOMER_COUNT = TRUSTED_CUSTOMERS.length;

function formatSlideNumber(index: number): string {
  return String(index + 1).padStart(2, "0");
}

export function CustomersMarqueeSection() {
  const { t } = useT("home");
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartXRef = useRef<number | null>(null);

  const selectIndex = useCallback((next: number) => {
    setActiveIndex(((next % CUSTOMER_COUNT) + CUSTOMER_COUNT) % CUSTOMER_COUNT);
  }, []);

  useEffect(() => {
    if (shouldReduceMotion || isPaused || CUSTOMER_COUNT <= 1) {
      return;
    }

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % CUSTOMER_COUNT);
    }, AUTO_ADVANCE_MS);

    return () => clearInterval(timer);
  }, [isPaused, shouldReduceMotion]);

  const activeCustomer = TRUSTED_CUSTOMERS[activeIndex];
  const activeName = t(`testimonials.items.${activeCustomer.id}.name`);
  const activeLogoAlt = t(`testimonials.items.${activeCustomer.id}.logoAlt`);
  const activeQuote = t(`testimonials.items.${activeCustomer.id}.quote`);

  return (
    <section
      id="testimonials"
      aria-label={t("testimonials.ariaLabel")}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setIsPaused(false);
        }
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
          e.preventDefault();
          selectIndex(activeIndex - 1);
        } else if (e.key === "ArrowRight" || e.key === "ArrowDown") {
          e.preventDefault();
          selectIndex(activeIndex + 1);
        }
      }}
      className="relative overflow-hidden bg-brand-secondary text-white"
    >
      {/* Diagonal top section curve consistent with A Structured 4-Phase Onboarding Path */}
      <SectionCurve fillClassName="fill-surface-container" flip />

      {/* Subtle organic wave shapes across full-width brand-secondary backdrop */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 360"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <path
          d="M0,120 C320,40 620,240 980,150 C1210,92 1340,145 1440,115 L1440,360 L0,360 Z"
          className="fill-white/[0.035]"
        />
        <path
          d="M0,220 C380,290 760,90 1160,210 C1310,255 1390,225 1440,210 L1440,360 L0,360 Z"
          className="fill-brand-primary/[0.06]"
        />
      </svg>

      <Reveal>
        <div className="relative z-10 mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          {/* Centered Header */}
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-[2.6rem] sm:leading-[1.12]">
              {t("testimonials.title")}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-white/75">
              {t("testimonials.subtitle")}
            </p>
          </div>

          {/* 3-Zone Carousel: Left Vertical Rail | Center Logo | Right Copy */}
          <div
            onTouchStart={(e) => {
              touchStartXRef.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              const startX = touchStartXRef.current;
              const endX = e.changedTouches[0]?.clientX ?? null;
              touchStartXRef.current = null;
              if (startX === null || endX === null) return;
              const deltaX = endX - startX;
              if (Math.abs(deltaX) < 40) return;
              selectIndex(activeIndex + (deltaX < 0 ? 1 : -1));
            }}
            className="relative mx-auto mt-10 flex max-w-[970px] flex-col lg:mt-16 lg:block lg:pl-[120px]"
          >
            {/* Left Vertical Numbered Pagination on Desktop / Centered Horizontal Row on Mobile */}
            <div
              role="tablist"
              aria-label={t("testimonials.selectLabel")}
              className="order-2 mt-7 flex items-center justify-center gap-6 sm:gap-8 lg:absolute lg:top-1/2 lg:left-0 lg:z-10 lg:mt-0 lg:-translate-y-1/2 lg:flex-col lg:items-start lg:gap-[32px]"
            >
              {TRUSTED_CUSTOMERS.map((customer, idx) => {
                const isActive = idx === activeIndex;
                const numLabel = `${formatSlideNumber(idx)}.`;
                const customerName = t(
                  `testimonials.items.${customer.id}.name`,
                );
                return (
                  <button
                    key={customer.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`${numLabel} ${customerName}`}
                    onClick={() => selectIndex(idx)}
                    className={cn(
                      "border-b pb-1.5 font-sans font-bold leading-none transition-all duration-300 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary lg:origin-left",
                      isActive
                        ? "border-brand-primary text-xl text-brand-primary lg:scale-[2.45] lg:text-[15px]"
                        : "border-white/25 text-sm text-blue-200/75 hover:border-brand-primary hover:text-white lg:text-[15px] lg:hover:scale-[1.25]",
                    )}
                  >
                    {numLabel}
                  </button>
                );
              })}
            </div>

            {/* Center-Left Transparent Client Logo + Right Quote & Website Link */}
            <div aria-live="polite" className="order-1">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCustomer.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, x: 36 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, x: -36 }}
                  transition={{ duration: 0.35, ease: EASE_ORGANIC }}
                  className="grid grid-cols-1 items-center gap-6 sm:gap-8 md:grid-cols-12 md:gap-10"
                >
                  {/* Center-Left Zone: Fully Transparent Client Logo linked to Organization Website */}
                  <div className="flex justify-center md:col-span-5">
                    <a
                      href={activeCustomer.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t("testimonials.visitWebsiteLabel", {
                        name: activeName,
                      })}
                      className="relative block h-28 w-52 transition-transform duration-300 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary sm:h-36 sm:w-64 lg:h-40 lg:w-72"
                    >
                      <Image
                        src={activeCustomer.logoSrc}
                        alt={activeLogoAlt}
                        fill
                        sizes="(max-width: 640px) 208px, (max-width: 1024px) 256px, 288px"
                        className="object-contain drop-shadow-[0_10px_24px_rgba(0,0,0,0.35)]"
                      />
                    </a>
                  </div>

                  {/* Right Zone: Organization Name Hover Link + Testimonial Quote */}
                  <div className="mx-auto w-full max-w-[455px] text-center md:col-span-7 md:mx-0 md:text-left">
                    <h3 className="text-xl leading-tight font-semibold text-white sm:text-2xl">
                      <a
                        href={activeCustomer.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-block transition-colors duration-300 hover:text-orange-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
                      >
                        <span>{activeName}</span>
                        <span
                          aria-hidden="true"
                          className="mt-1 block h-[2px] w-0 bg-brand-primary transition-all duration-300 group-hover:w-full"
                        />
                      </a>
                    </h3>

                    <p className="mt-3 text-sm font-light leading-[1.8] text-blue-100/90 sm:text-[15px] sm:leading-[1.87]">
                      “{activeQuote}”
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom-Right Navigation Arrows */}
            <div className="order-3 mt-7 flex items-center justify-end gap-2 lg:mt-8">
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label={t("testimonials.prevLabel")}
                onClick={() => selectIndex(activeIndex - 1)}
                className="border-white/30 bg-white/10 text-white hover:border-white/50 hover:bg-white/20 hover:text-white"
              >
                <ArrowLeftIcon aria-hidden="true" className="size-4" />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label={t("testimonials.nextLabel")}
                onClick={() => selectIndex(activeIndex + 1)}
                className="border-white/30 bg-white/10 text-white hover:border-white/50 hover:bg-white/20 hover:text-white"
              >
                <ArrowRightIcon aria-hidden="true" className="size-4" />
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
