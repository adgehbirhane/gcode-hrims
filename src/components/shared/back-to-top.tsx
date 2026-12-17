"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { ArrowUpIcon } from "lucide-react";
import { useEffect, useState } from "react";

import { EASE_ORGANIC } from "@/components/shared/motion";
import { useT } from "@/i18n/client";

const PIE_RADIUS = 12;
const PIE_CIRCUMFERENCE = 2 * Math.PI * PIE_RADIUS;
const RING_RADIUS = 22.5;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export function BackToTop() {
  const { t } = useT("common");
  const { scrollY, scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(false);
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    if (scrollY.get() > 560) {
      setVisible(true);
    }
    const initial = Math.min(1, Math.max(0, scrollYProgress.get()));
    setPercent(Math.round(initial * 100));
  }, [scrollY, scrollYProgress]);

  const [fieldFocused, setFieldFocused] = useState(false);

  // Hide while typing so the button never covers (or sits above) a form field
  // or the on-screen keyboard.
  useEffect(() => {
    const isField = (el: EventTarget | null) =>
      el instanceof HTMLElement &&
      el.matches("input, textarea, select, [contenteditable='true']");
    const onIn = (e: FocusEvent) => setFieldFocused(isField(e.target));
    const onOut = () => setFieldFocused(false);
    document.addEventListener("focusin", onIn);
    document.addEventListener("focusout", onOut);
    return () => {
      document.removeEventListener("focusin", onIn);
      document.removeEventListener("focusout", onOut);
    };
  }, []);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const shouldShow = latest > 560;
    if (shouldShow !== visible) setVisible(shouldShow);
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const clamped = Math.min(1, Math.max(0, latest));
    const nextPercent = Math.round(clamped * 100);
    setPercent((prev) => (prev === nextPercent ? prev : nextPercent));
  });

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const progress = percent / 100;
  const pieOffset = PIE_CIRCUMFERENCE * (1 - progress);
  const ringOffset = RING_CIRCUMFERENCE * (1 - progress);

  return (
    <AnimatePresence>
      {visible && !fieldFocused ? (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label={t("a11y.backToTopLabel", { percent })}
          title={t("a11y.backToTopTitle", { percent })}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.2, ease: EASE_ORGANIC }}
          className="group fixed right-3 bottom-3 z-40 flex size-11 sm:right-5 sm:bottom-5 sm:size-13 items-center justify-center overflow-hidden rounded-full border border-border bg-card/95 text-brand-secondary shadow-[var(--elevation-3)] backdrop-blur-md transition-[border-color,box-shadow,transform] duration-200 hover:scale-105 hover:border-brand-primary hover:shadow-[var(--elevation-4)] dark:text-brand-primary"
        >
          <svg
            viewBox="0 0 48 48"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 size-full -rotate-90"
          >
            <circle
              cx="24"
              cy="24"
              r="24"
              className="fill-surface-container-high/55 dark:fill-surface-container/60"
            />
            <circle
              cx="24"
              cy="24"
              r={PIE_RADIUS}
              fill="none"
              stroke="currentColor"
              strokeWidth="24.5"
              strokeDasharray={PIE_CIRCUMFERENCE}
              strokeDashoffset={pieOffset}
              className="text-brand-primary/18 transition-[stroke-dashoffset] duration-150 ease-out dark:text-brand-primary/25"
            />
            <circle
              cx="24"
              cy="24"
              r={RING_RADIUS}
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeDasharray={RING_CIRCUMFERENCE}
              strokeDashoffset={ringOffset}
              className="text-brand-primary transition-[stroke-dashoffset] duration-150 ease-out"
            />
          </svg>

          <span className="relative z-10 flex flex-col items-center justify-center leading-none">
            <ArrowUpIcon className="size-3.5 text-brand-ink transition-transform duration-200 group-hover:-translate-y-0.5" />
            <span className="mt-0.5 text-[10px] font-bold tabular-nums text-foreground">
              {percent}%
            </span>
          </span>
        </motion.button>
      ) : null}
    </AnimatePresence>
  );
}
