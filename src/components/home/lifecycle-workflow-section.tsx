"use client";

import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  ArchiveIcon,
  ArrowLeftIcon,
  ArrowLeftRightIcon,
  ArrowRightIcon,
  BanknoteIcon,
  BarChart3Icon,
  CalendarCheckIcon,
  CheckCircle2Icon,
  ClipboardCheckIcon,
  DoorOpenIcon,
  IdCardIcon,
  type LucideIcon,
  MessageSquareWarningIcon,
  ScaleIcon,
  ScanFaceIcon,
  TrendingUpIcon,
  UserPlusIcon,
  UsersRoundIcon,
  WalletIcon,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import { LIFECYCLE_STAGES } from "@/data/lifecycle";
import { cn } from "@/lib/utils";
import type { LifecycleIconName, LifecycleStage } from "@/types/hrims";

const LIFECYCLE_ICON_MAP: Record<LifecycleIconName, LucideIcon> = {
  UserPlus: UserPlusIcon,
  IdCard: IdCardIcon,
  ScanFace: ScanFaceIcon,
  CalendarCheck: CalendarCheckIcon,
  TrendingUp: TrendingUpIcon,
  ArrowLeftRight: ArrowLeftRightIcon,
  UsersRound: UsersRoundIcon,
  Banknote: BanknoteIcon,
  MessageSquareWarning: MessageSquareWarningIcon,
  Scale: ScaleIcon,
  Wallet: WalletIcon,
  ClipboardCheck: ClipboardCheckIcon,
  DoorOpen: DoorOpenIcon,
  Archive: ArchiveIcon,
};

function StageIcon({
  name,
  className,
}: {
  name: LifecycleIconName;
  className?: string;
}) {
  const Icon = LIFECYCLE_ICON_MAP[name];
  return <Icon aria-hidden="true" className={className} />;
}

function formatStep(step: number): string {
  return String(step).padStart(2, "0");
}

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return (
    tag === "INPUT" ||
    tag === "TEXTAREA" ||
    tag === "SELECT" ||
    target.isContentEditable ||
    Boolean(target.closest("[role='dialog']"))
  );
}

function StageCardBody({
  stage,
  prevStage,
  nextStage,
  isCenter,
  shouldReduceMotion,
}: {
  stage: LifecycleStage;
  prevStage: LifecycleStage | null;
  nextStage: LifecycleStage | null;
  isCenter: boolean;
  shouldReduceMotion: boolean | null;
}) {
  return (
    <div className="relative p-4 sm:p-7 lg:p-8">
      {/* Subtle Architectural Background Numeral (opacity transition keeps DOM stable) */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute right-6 bottom-16 hidden select-none font-mono text-[6.5rem] font-black leading-none tracking-tighter text-[#030359]/[0.04] transition-opacity duration-300 lg:block dark:text-white/[0.035]",
          isCenter ? "opacity-100" : "opacity-0",
        )}
      >
        {formatStep(stage.step)}
      </span>

      {/* Card Header Metadata */}
      <div className="relative flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="flex size-9 items-center justify-center bg-[#030359] font-mono text-sm font-bold text-[#f27c22] dark:bg-[#f27c22] dark:text-[#030359]">
            {formatStep(stage.step)}
          </span>
          <Badge variant="gold">
            Stage {formatStep(stage.step)} · {stage.phase}
          </Badge>
        </div>
        <span className="inline-flex items-center gap-1.5 bg-surface-container-low px-2.5 py-1 text-xs font-semibold text-[#030359] dark:bg-blue-400/10 dark:text-blue-200">
          <BarChart3Icon
            aria-hidden="true"
            className="size-3.5 text-[#f27c22]"
          />
          <span>{stage.analyticsFocus}</span>
        </span>
      </div>

      {/* Main 3D Elevated Stage Content */}
      <div
        style={{
          transform: shouldReduceMotion
            ? "none"
            : isCenter
              ? "translateZ(20px)"
              : "translateZ(0px)",
          transition: "transform 360ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        className="relative mt-5 grid gap-5 md:min-h-[212px] md:grid-cols-12 md:items-start lg:gap-7"
      >
        {/* Left: Stage Identity & Narrative */}
        <div className="space-y-4 md:col-span-5">
          <div className="flex items-start gap-3.5">
            <div className="flex size-12 shrink-0 items-center justify-center border border-[#f27c22]/35 bg-transparent text-[#030359] dark:border-[#f27c22]/45 dark:text-[#f27c22]">
              <StageIcon name={stage.iconName} className="size-6" />
            </div>
            <div className="space-y-1">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#d15f0c] dark:text-[#fdba74]">
                Step {formatStep(stage.step)} of {LIFECYCLE_STAGES.length}
              </p>
              <h3 className="text-xl font-bold leading-tight tracking-tight text-foreground sm:text-2xl">
                {stage.title}
              </h3>
            </div>
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed sm:text-[15px]">
            {stage.summary}
          </p>
        </div>

        {/* Right: Structured Workflow Modules Grid */}
        <div className="border-t border-border pt-4 md:col-span-7 md:border-t-0 md:border-l md:pt-0 md:pl-7">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#030359] dark:text-[#fdba74]">
            Core Stage Capabilities
          </p>
          <ul className="mt-2.5 grid gap-1.5 sm:mt-3 sm:grid-cols-2 sm:gap-2">
            {stage.items.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 border border-border/80 bg-surface-container-low/75 px-2.5 py-1.5 text-xs font-medium text-foreground sm:gap-2.5 sm:px-3 sm:py-2 sm:text-[13px]"
              >
                <CheckCircle2Icon
                  aria-hidden="true"
                  className="size-4 shrink-0 text-[#f27c22]"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Footer: Connected Flow Progression */}
      <div className="relative mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          {prevStage ? (
            <span className="hidden items-center gap-1.5 sm:inline-flex">
              <span className="opacity-70">{prevStage.title}</span>
              <ArrowRightIcon
                aria-hidden="true"
                className="size-3 text-[#f27c22]"
              />
            </span>
          ) : null}
          <span className="font-semibold text-[#030359] dark:text-[#fdba74]">
            {stage.title}
          </span>
          {nextStage ? (
            <span className="inline-flex items-center gap-1.5">
              <ArrowRightIcon
                aria-hidden="true"
                className="size-3 text-[#f27c22]"
              />
              <span>{nextStage.title}</span>
            </span>
          ) : null}
        </div>

        <span className="font-mono text-[11px] font-semibold text-muted-foreground">
          {formatStep(stage.step)} / {LIFECYCLE_STAGES.length}
        </span>
      </div>
    </div>
  );
}

export function LifecycleWorkflowSection() {
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const deckRef = useRef<HTMLDivElement>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const programmaticScrollUntilRef = useRef<number>(0);

  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);
  activeIndexRef.current = activeIndex;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (Date.now() < programmaticScrollUntilRef.current) return;

    const clamped = Math.min(0.9999, Math.max(0, latest));
    const nextIndex = Math.floor(clamped * LIFECYCLE_STAGES.length);
    setActiveIndex((prev) => (prev === nextIndex ? prev : nextIndex));
  });

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const smoothTiltX = useSpring(tiltX, { stiffness: 150, damping: 24 });
  const smoothTiltY = useSpring(tiltY, { stiffness: 150, damping: 24 });

  useEffect(() => {
    const el = deckRef.current;
    if (!el || shouldReduceMotion) return;

    function handleMove(e: globalThis.MouseEvent) {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const normX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const normY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      tiltY.set(normX * 4);
      tiltX.set(-normY * 3);
    }

    function handleLeave() {
      tiltX.set(0);
      tiltY.set(0);
    }

    el.addEventListener("mousemove", handleMove);
    el.addEventListener("mouseleave", handleLeave);
    return () => {
      el.removeEventListener("mousemove", handleMove);
      el.removeEventListener("mouseleave", handleLeave);
    };
  }, [shouldReduceMotion, tiltX, tiltY]);

  const goToStage = useCallback(
    (targetIdx: number) => {
      const clamped = Math.min(
        LIFECYCLE_STAGES.length - 1,
        Math.max(0, targetIdx),
      );
      activeIndexRef.current = clamped;
      setActiveIndex(clamped);

      if (sectionRef.current) {
        const scrollableSpan =
          sectionRef.current.offsetHeight - window.innerHeight;
        if (scrollableSpan > 0) {
          programmaticScrollUntilRef.current = Date.now() + 700;
          const rect = sectionRef.current.getBoundingClientRect();
          const sectionTop = window.scrollY + rect.top;
          const fraction = (clamped + 0.35) / LIFECYCLE_STAGES.length;
          window.scrollTo({
            top: sectionTop + scrollableSpan * Math.min(1, fraction),
            behavior: shouldReduceMotion ? "auto" : "smooth",
          });
        }
      }
    },
    [shouldReduceMotion],
  );

  useEffect(() => {
    function handleWindowKeyDown(e: KeyboardEvent) {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      if (isEditableTarget(e.target)) return;

      const sectionEl = sectionRef.current;
      if (!sectionEl) return;

      const hasFocusWithin = sectionEl.contains(document.activeElement);
      const rect = sectionEl.getBoundingClientRect();
      const inView =
        rect.height > 0 &&
        rect.top < window.innerHeight * 0.68 &&
        rect.bottom > window.innerHeight * 0.32;

      if (!hasFocusWithin && !inView) return;

      e.preventDefault();
      goToStage(activeIndexRef.current + (e.key === "ArrowRight" ? 1 : -1));
    }

    window.addEventListener("keydown", handleWindowKeyDown);
    return () => window.removeEventListener("keydown", handleWindowKeyDown);
  }, [goToStage]);

  useEffect(() => {
    function alignToHashStart() {
      if (window.location.hash !== "#lifecycle-workflow") return;
      const sectionEl = sectionRef.current;
      if (!sectionEl || sectionEl.offsetHeight <= window.innerHeight) return;
      const sectionTop = window.scrollY + sectionEl.getBoundingClientRect().top;
      setActiveIndex(0);
      activeIndexRef.current = 0;
      programmaticScrollUntilRef.current = Date.now() + 700;
      window.scrollTo({
        top: sectionTop + 2,
        behavior: shouldReduceMotion ? "auto" : "smooth",
      });
    }

    alignToHashStart();
    window.addEventListener("hashchange", alignToHashStart);
    return () => window.removeEventListener("hashchange", alignToHashStart);
  }, [shouldReduceMotion]);

  const activeStage = LIFECYCLE_STAGES[activeIndex];

  return (
    <section
      id="lifecycle-workflow"
      ref={sectionRef}
      aria-label="Employee Lifecycle Workflow from Recruitment to Exit"
      className="relative h-[420vh] border-y border-border/70 bg-background sm:h-[460vh] lg:h-[520vh]"
    >
      <div className="sticky top-0 flex min-h-[100dvh] flex-col overflow-x-clip pt-16 pb-3 sm:pt-20 sm:pb-5">
        {/* Subtle architectural grid + ambient depth */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-blueprint-grid opacity-40 dark:opacity-25"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 size-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f27c22]/8 blur-[150px] dark:bg-[#f27c22]/10"
        />

        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col px-4 sm:px-6 lg:px-8">
          {/* Spacious Interactive 3D Perspective Stage Showcase */}
          <div
            ref={deckRef}
            onTouchStart={(e) => {
              const touch = e.touches[0];
              touchStartRef.current = touch
                ? { x: touch.clientX, y: touch.clientY }
                : null;
            }}
            onTouchEnd={(e) => {
              const start = touchStartRef.current;
              const endTouch = e.changedTouches[0];
              touchStartRef.current = null;
              if (!start || !endTouch) return;
              const deltaX = endTouch.clientX - start.x;
              const deltaY = endTouch.clientY - start.y;
              if (Math.abs(deltaX) < 42 || Math.abs(deltaX) <= Math.abs(deltaY))
                return;
              goToStage(activeIndex + (deltaX < 0 ? 1 : -1));
            }}
            style={{ perspective: "1700px" }}
            className="relative my-auto flex w-full items-center justify-center py-2 sm:py-4 lg:py-6"
          >
            {LIFECYCLE_STAGES.map((stage, idx) => {
              const offset = idx - activeIndex;
              if (Math.abs(offset) > 2) return null;

              const isCenter = offset === 0;
              const isImmediateNeighbor = Math.abs(offset) === 1;
              const translateX =
                offset === 0
                  ? "0%"
                  : offset < 0
                    ? offset === -1
                      ? "-74%"
                      : "-108%"
                    : offset === 1
                      ? "74%"
                      : "108%";
              const translateZ = isCenter
                ? 0
                : isImmediateNeighbor
                  ? -210
                  : -380;
              const rotateY = isCenter
                ? 0
                : offset < 0
                  ? isImmediateNeighbor
                    ? 24
                    : 34
                  : isImmediateNeighbor
                    ? -24
                    : -34;
              const scale = isCenter ? 1 : isImmediateNeighbor ? 0.74 : 0.58;
              const opacity = isCenter ? 1 : isImmediateNeighbor ? 0.42 : 0;
              const zIndex = isCenter ? 30 : isImmediateNeighbor ? 15 : 5;

              const prevStage = idx > 0 ? LIFECYCLE_STAGES[idx - 1] : null;
              const nextStage =
                idx < LIFECYCLE_STAGES.length - 1
                  ? LIFECYCLE_STAGES[idx + 1]
                  : null;

              return (
                <motion.div
                  key={stage.id}
                  role={isImmediateNeighbor ? "button" : undefined}
                  tabIndex={isImmediateNeighbor ? 0 : undefined}
                  aria-hidden={!isCenter && !isImmediateNeighbor}
                  aria-label={
                    isImmediateNeighbor
                      ? `Inspect stage ${stage.step}: ${stage.title}`
                      : undefined
                  }
                  onClick={
                    isImmediateNeighbor ? () => goToStage(idx) : undefined
                  }
                  onKeyDown={
                    isImmediateNeighbor
                      ? (e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            goToStage(idx);
                          }
                        }
                      : undefined
                  }
                  initial={false}
                  animate={{
                    x: translateX,
                    z: shouldReduceMotion ? 0 : translateZ,
                    rotateY: shouldReduceMotion ? 0 : rotateY,
                    scale,
                    opacity,
                  }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.46,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{
                    zIndex,
                    transformStyle: "preserve-3d",
                    rotateX: isCenter && !shouldReduceMotion ? smoothTiltX : 0,
                  }}
                  className={cn(
                    "select-none",
                    isCenter
                      ? "relative mx-auto w-full max-w-[980px] xl:max-w-[1060px]"
                      : isImmediateNeighbor
                        ? "hidden w-full max-w-[940px] cursor-pointer md:absolute md:inset-x-0 md:mx-auto md:block"
                        : "pointer-events-none hidden w-full max-w-[940px] md:absolute md:inset-x-0 md:mx-auto md:block",
                  )}
                >
                  <motion.div
                    style={{
                      rotateY:
                        isCenter && !shouldReduceMotion ? smoothTiltY : 0,
                      transformStyle: "preserve-3d",
                    }}
                    className={cn(
                      "relative overflow-hidden border bg-card transition-[border-color,box-shadow] duration-300",
                      isCenter
                        ? "border-[#f27c22] shadow-[0_32px_70px_-20px_rgba(3,3,89,0.24)] dark:shadow-[0_32px_70px_-20px_rgba(0,0,0,0.78)]"
                        : "border-border shadow-[var(--elevation-2)] hover:border-[#f27c22]/60",
                    )}
                  >
                    <StageCardBody
                      stage={stage}
                      prevStage={prevStage}
                      nextStage={nextStage}
                      isCenter={isCenter}
                      shouldReduceMotion={shouldReduceMotion}
                    />
                  </motion.div>
                </motion.div>
              );
            })}
          </div>

          {/* Ultra-Slim Silent Bottom Dock Navigation */}
          <div className="mx-auto mt-4 flex w-full max-w-[860px] flex-wrap items-center justify-between gap-x-4 gap-y-2 border border-border/80 bg-card/90 px-4 py-2.5 backdrop-blur-md sm:flex-nowrap sm:py-2">
            <h2 className="shrink-0 text-[11px] font-bold uppercase tracking-widest text-[#030359] dark:text-[#fdba74]">
              Employee Lifecycle
            </h2>

            <div
              role="tablist"
              aria-label="Employee lifecycle stages"
              className="order-3 flex w-full min-w-0 items-center justify-between gap-1 sm:order-2 sm:w-auto sm:flex-1 sm:justify-center"
            >
              {LIFECYCLE_STAGES.map((stage, idx) => {
                const isActive = idx === activeIndex;
                const isPast = idx < activeIndex;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Stage ${stage.step}: ${stage.title}`}
                    title={`${formatStep(stage.step)} · ${stage.title}`}
                    onClick={() => goToStage(idx)}
                    className="group flex h-5 items-center px-0.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#f27c22]"
                  >
                    <span
                      className={cn(
                        "block h-1.5 transition-all duration-300",
                        isActive
                          ? "w-6 bg-[#f27c22] sm:w-8"
                          : isPast
                            ? "w-2 bg-[#030359]/35 group-hover:bg-[#f27c22]/70 sm:w-3 dark:bg-blue-400/40"
                            : "w-2 bg-border group-hover:bg-[#f27c22]/60 sm:w-3",
                      )}
                    />
                  </button>
                );
              })}
            </div>

            <div className="order-2 flex shrink-0 items-center gap-2 sm:order-3">
              <span className="hidden font-mono text-[11px] font-semibold text-muted-foreground sm:inline">
                <span className="text-[#030359] dark:text-[#fdba74]">
                  {formatStep(activeStage.step)}
                </span>
                {` / ${LIFECYCLE_STAGES.length}`}
              </span>
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label="Previous lifecycle stage"
                disabled={activeIndex === 0}
                onClick={() => goToStage(activeIndex - 1)}
                className="size-6 border-border/80"
              >
                <ArrowLeftIcon aria-hidden="true" className="size-3" />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label="Next lifecycle stage"
                disabled={activeIndex === LIFECYCLE_STAGES.length - 1}
                onClick={() => goToStage(activeIndex + 1)}
                className="size-6 border-border/80"
              >
                <ArrowRightIcon aria-hidden="true" className="size-3" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
