"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  Maximize2Icon,
  XIcon,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import type { LifecycleStageScreenshot } from "@/types/hrims";

interface LifecycleScreenShowcaseProps {
  stageTitle: string;
  screenshots: readonly LifecycleStageScreenshot[];
  labels: {
    galleryHeading: string;
    inspectFullscreen: string;
    closeFullscreen: string;
    prevScreen: string;
    nextScreen: string;
  };
}

const AUTO_SLIDE_MS = 4500;
// All captures are 1802x915; the frame uses the same ratio so UI edges are never cropped.
const SHOT_WIDTH = 1802;
const SHOT_HEIGHT = 915;

export function LifecycleScreenShowcase({
  stageTitle,
  screenshots,
  labels,
}: LifecycleScreenShowcaseProps) {
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const count = screenshots.length;

  useEffect(() => {
    if (shouldReduceMotion || isPaused || lightboxOpen || count <= 1) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, AUTO_SLIDE_MS);
    return () => window.clearInterval(timer);
  }, [shouldReduceMotion, isPaused, lightboxOpen, count]);

  if (count === 0) {
    return null;
  }

  const safeIndex = Math.min(activeIndex, count - 1);
  const activeShot = screenshots[safeIndex];

  function stepShot(delta: -1 | 1) {
    if (count <= 1) return;
    setActiveIndex((prev) => (prev + delta + count) % count);
  }

  return (
    <section
      aria-label={labels.galleryHeading}
      className="w-full"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      {/* Pure Auto-Sliding Image Showcase — No Footer Caption */}
      <div className="group relative aspect-[1802/915] w-full overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--elevation-2)]">
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label={`${labels.inspectFullscreen}: ${activeShot.title}`}
          className="block h-full w-full cursor-zoom-in text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-primary"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeShot.src}
              initial={shouldReduceMotion ? false : { opacity: 0.35 }}
              animate={{ opacity: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0.35 }}
              transition={{ duration: 0.25 }}
              className="h-full w-full"
            >
              <Image
                src={activeShot.src}
                alt={`${stageTitle} — ${activeShot.title}`}
                width={SHOT_WIDTH}
                height={SHOT_HEIGHT}
                sizes="(min-width: 896px) 832px, calc(100vw - 2rem)"
                priority
                className="h-full w-full object-contain"
              />
            </motion.div>
          </AnimatePresence>
        </button>

        {count > 1 ? (
          <>
            <button
              type="button"
              aria-label={labels.prevScreen}
              onClick={() => stepShot(-1)}
              className="absolute top-1/2 left-3 z-10 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-brand-secondary/85 text-white opacity-90 shadow-md backdrop-blur-sm transition-all hover:scale-105 hover:bg-brand-secondary sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100"
            >
              <ChevronLeftIcon className="size-4" />
            </button>
            <button
              type="button"
              aria-label={labels.nextScreen}
              onClick={() => stepShot(1)}
              className="absolute top-1/2 right-3 z-10 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-brand-secondary/85 text-white opacity-90 shadow-md backdrop-blur-sm transition-all hover:scale-105 hover:bg-brand-secondary sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100"
            >
              <ChevronRightIcon className="size-4" />
            </button>

            <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-brand-secondary/75 px-3 py-1.5 shadow backdrop-blur-sm">
              {screenshots.map((shot, idx) => {
                const isSelected = idx === safeIndex;
                return (
                  <button
                    key={shot.src}
                    type="button"
                    aria-label={shot.title}
                    aria-pressed={isSelected}
                    onClick={() => setActiveIndex(idx)}
                    className={cn(
                      "h-1.5 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary",
                      isSelected
                        ? "w-5 bg-brand-primary"
                        : "w-1.5 bg-white/50 hover:bg-white/85",
                    )}
                  />
                );
              })}
            </div>
          </>
        ) : null}

        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label={labels.inspectFullscreen}
          className="absolute right-3 bottom-3 z-10 inline-flex size-8 items-center justify-center rounded-lg border border-white/25 bg-brand-secondary/80 text-white shadow-md backdrop-blur-sm transition-colors hover:bg-brand-secondary sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100"
        >
          <Maximize2Icon className="size-3.5 text-brand-primary" />
        </button>
      </div>

      {/* Image-Only Fullscreen Lightbox */}
      <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
        <DialogContent
          hideClose
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") {
              e.preventDefault();
              stepShot(-1);
            } else if (e.key === "ArrowRight") {
              e.preventDefault();
              stepShot(1);
            }
          }}
          className="flex h-[94dvh] w-[96vw] max-w-[1440px] max-h-none items-center justify-center overflow-hidden rounded-2xl border-0 bg-brand-secondary/95 p-4 shadow-2xl backdrop-blur-md sm:p-8"
        >
          <DialogTitle className="sr-only">{activeShot.title}</DialogTitle>
          <DialogDescription className="sr-only">
            {stageTitle}
          </DialogDescription>

          <button
            type="button"
            aria-label={labels.closeFullscreen}
            onClick={() => setLightboxOpen(false)}
            className="absolute top-4 right-4 z-20 inline-flex size-9 items-center justify-center rounded-full border border-white/25 bg-brand-secondary/90 text-white shadow-lg transition-colors hover:border-white/50 hover:bg-brand-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
          >
            <XIcon className="size-4" />
          </button>

          {count > 1 ? (
            <button
              type="button"
              aria-label={labels.prevScreen}
              onClick={() => stepShot(-1)}
              className="absolute top-1/2 left-3 z-20 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-brand-secondary/90 text-white shadow-lg transition-colors hover:border-brand-primary hover:bg-brand-primary hover:text-brand-secondary sm:left-6"
            >
              <ChevronLeftIcon className="size-5" />
            </button>
          ) : null}

          <div className="flex h-full w-full items-center justify-center">
            <Image
              src={activeShot.src}
              alt={`${stageTitle} — ${activeShot.title}`}
              width={SHOT_WIDTH}
              height={SHOT_HEIGHT}
              sizes="96vw"
              className="max-h-full max-w-full rounded-xl object-contain shadow-2xl"
            />
          </div>

          {count > 1 ? (
            <button
              type="button"
              aria-label={labels.nextScreen}
              onClick={() => stepShot(1)}
              className="absolute top-1/2 right-3 z-20 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-brand-secondary/90 text-white shadow-lg transition-colors hover:border-brand-primary hover:bg-brand-primary hover:text-brand-secondary sm:right-6"
            >
              <ChevronRightIcon className="size-5" />
            </button>
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  );
}
