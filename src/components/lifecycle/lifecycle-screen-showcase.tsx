"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  Loader2Icon,
  Maximize2Icon,
  XIcon,
} from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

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

// Neutral glass controls that read on both the light and dark blurred page.
const LIGHTBOX_BUTTON =
  "absolute z-20 inline-flex items-center justify-center rounded-full border border-border bg-card/85 text-foreground shadow-lg backdrop-blur-md transition-colors hover:border-brand-primary hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary";
// All captures are 1802x915; the frame uses the same ratio so UI edges are never cropped.
const SHOT_WIDTH = 1802;
const SHOT_HEIGHT = 915;

function ImageLoadingOverlay({
  label,
  surfaceClassName,
}: {
  label: string;
  surfaceClassName?: string;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "pointer-events-none absolute inset-0 z-10 flex items-center justify-center overflow-hidden bg-surface-container-low/95 backdrop-blur-sm dark:bg-brand-secondary/90",
        surfaceClassName,
      )}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 animate-pulse bg-gradient-to-br from-brand-primary/[0.06] via-transparent to-brand-secondary/[0.06] dark:to-white/[0.06]"
      />
      <div className="relative flex size-12 items-center justify-center rounded-full border border-border/80 bg-card/90 shadow-md backdrop-blur-md">
        <Loader2Icon
          aria-hidden="true"
          className="size-5 animate-spin text-brand-primary"
        />
      </div>
      <span className="sr-only">{label}</span>
    </div>
  );
}

export function LifecycleScreenShowcase({
  stageTitle,
  screenshots,
  labels,
}: LifecycleScreenShowcaseProps) {
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [loadedKeys, setLoadedKeys] = useState<Record<string, true>>({});

  const inlineImgRef = useRef<HTMLImageElement | null>(null);
  const lightboxImgRef = useRef<HTMLImageElement | null>(null);

  const count = screenshots.length;
  const safeIndex = count > 0 ? Math.min(activeIndex, count - 1) : 0;
  const activeShot = count > 0 ? screenshots[safeIndex] : null;
  const activeSrc = activeShot?.src ?? "";
  const inlineKey = `inline:${activeSrc}`;
  const lightboxKey = `lightbox:${activeSrc}`;

  const inlineLoaded = Boolean(loadedKeys[inlineKey]);
  const lightboxLoaded = Boolean(loadedKeys[lightboxKey]);

  const markLoaded = useCallback((key: string) => {
    setLoadedKeys((prev) => (prev[key] ? prev : { ...prev, [key]: true }));
  }, []);

  useEffect(() => {
    if (shouldReduceMotion || isPaused || lightboxOpen || count <= 1) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, AUTO_SLIDE_MS);
    return () => window.clearInterval(timer);
  }, [shouldReduceMotion, isPaused, lightboxOpen, count]);

  useEffect(() => {
    if (!activeSrc) return;
    if (
      inlineImgRef.current?.complete &&
      inlineImgRef.current.naturalWidth > 0
    ) {
      markLoaded(`inline:${activeSrc}`);
    }
    if (
      lightboxOpen &&
      lightboxImgRef.current?.complete &&
      lightboxImgRef.current.naturalWidth > 0
    ) {
      markLoaded(`lightbox:${activeSrc}`);
    }
  }, [activeSrc, lightboxOpen, markLoaded]);

  if (!activeShot) {
    return null;
  }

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
      <div className="group relative aspect-[1802/915] w-full overflow-hidden rounded-[4px] border border-border bg-card shadow-[var(--elevation-3)] ring-1 ring-brand-secondary/10 dark:ring-white/15">
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label={`${labels.inspectFullscreen}: ${activeShot.title}`}
          className="relative block h-full w-full cursor-zoom-in text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-primary"
        >
          {!inlineLoaded ? (
            <ImageLoadingOverlay
              label={`${stageTitle} — ${activeShot.title}`}
            />
          ) : null}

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
                ref={inlineImgRef}
                src={activeShot.src}
                alt={`${stageTitle} — ${activeShot.title}`}
                width={SHOT_WIDTH}
                height={SHOT_HEIGHT}
                sizes="(min-width: 896px) 832px, calc(100vw - 2rem)"
                priority
                onLoad={() => markLoaded(inlineKey)}
                onError={() => markLoaded(inlineKey)}
                className={cn(
                  "h-full w-full object-contain transition-opacity duration-200",
                  inlineLoaded ? "opacity-100" : "opacity-0",
                )}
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
              className="absolute top-1/2 left-2 z-10 inline-flex size-8 sm:left-3 sm:size-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-brand-secondary/85 text-white opacity-90 shadow-md backdrop-blur-sm transition-all hover:scale-105 hover:bg-brand-secondary sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100"
            >
              <ChevronLeftIcon className="size-4" />
            </button>
            <button
              type="button"
              aria-label={labels.nextScreen}
              onClick={() => stepShot(1)}
              className="absolute top-1/2 right-2 z-10 inline-flex size-8 sm:right-3 sm:size-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-brand-secondary/85 text-white opacity-90 shadow-md backdrop-blur-sm transition-all hover:scale-105 hover:bg-brand-secondary sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100"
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

      {/* Image-only lightbox: no panel, just the screen over a softly blurred page */}
      <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
        <DialogContent
          hideClose
          overlayClassName="bg-transparent backdrop-blur-[3px] duration-300 ease-out data-[state=closed]:duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0 motion-reduce:animate-none"
          onClick={(e) => {
            // Click on the empty area around the image closes the viewer.
            if (e.target === e.currentTarget) setLightboxOpen(false);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") {
              e.preventDefault();
              stepShot(-1);
            } else if (e.key === "ArrowRight") {
              e.preventDefault();
              stepShot(1);
            }
          }}
          className="inset-0 flex h-dvh w-screen max-h-none max-w-none translate-x-0 translate-y-0 items-center justify-center overflow-hidden rounded-none border-0 bg-transparent p-4 shadow-none duration-300 ease-out data-[state=closed]:duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0 data-[state=open]:zoom-in-[0.97] data-[state=closed]:zoom-out-[0.98] motion-reduce:animate-none sm:p-10"
        >
          <DialogTitle className="sr-only">{activeShot.title}</DialogTitle>
          <DialogDescription className="sr-only">
            {stageTitle}
          </DialogDescription>

          <button
            type="button"
            aria-label={labels.closeFullscreen}
            onClick={() => setLightboxOpen(false)}
            className={cn(
              LIGHTBOX_BUTTON,
              "top-4 right-4 size-10 sm:top-6 sm:right-6",
            )}
          >
            <XIcon className="size-4" />
          </button>

          {count > 1 ? (
            <button
              type="button"
              aria-label={labels.prevScreen}
              onClick={() => stepShot(-1)}
              className={cn(
                LIGHTBOX_BUTTON,
                "top-1/2 left-3 size-11 -translate-y-1/2 sm:left-6",
              )}
            >
              <ChevronLeftIcon className="size-5" />
            </button>
          ) : null}

          <div
            className={cn(
              "relative flex items-center justify-center",
              !lightboxLoaded &&
                "aspect-[1802/915] w-[min(92vw,calc(86dvh*1802/915))]",
            )}
          >
            {!lightboxLoaded ? (
              <ImageLoadingOverlay
                label={`${stageTitle} — ${activeShot.title}`}
                surfaceClassName="rounded-[4px] border border-border/70 shadow-[0_24px_80px_-20px_rgba(3,3,89,0.45)]"
              />
            ) : null}

            <Image
              ref={lightboxImgRef}
              key={activeShot.src}
              src={activeShot.src}
              alt={`${stageTitle} — ${activeShot.title}`}
              width={SHOT_WIDTH}
              height={SHOT_HEIGHT}
              sizes="92vw"
              onLoad={() => markLoaded(lightboxKey)}
              onError={() => markLoaded(lightboxKey)}
              className={cn(
                "h-auto max-h-[86dvh] w-auto max-w-[92vw] rounded-[4px] object-contain shadow-[0_24px_80px_-20px_rgba(3,3,89,0.45)] ring-1 ring-black/10 transition-opacity duration-200",
                lightboxLoaded ? "opacity-100" : "opacity-0",
              )}
            />
          </div>

          {count > 1 ? (
            <button
              type="button"
              aria-label={labels.nextScreen}
              onClick={() => stepShot(1)}
              className={cn(
                LIGHTBOX_BUTTON,
                "top-1/2 right-3 size-11 -translate-y-1/2 sm:right-6",
              )}
            >
              <ChevronRightIcon className="size-5" />
            </button>
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  );
}
