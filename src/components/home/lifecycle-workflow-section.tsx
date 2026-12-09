"use client";

import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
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

import { useDemoModal } from "@/components/shared/demo-modal-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import { LIFECYCLE_STAGES } from "@/data/lifecycle";
import { cn } from "@/lib/utils";
import type { LifecycleIconName } from "@/types/hrims";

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

export function LifecycleWorkflowSection() {
  const { openDemoModal } = useDemoModal();
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const deckRef = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    const media = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    mass: 0.4,
  });

  const railWidth = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!isDesktop) return;
    const clamped = Math.min(0.9999, Math.max(0, latest));
    const nextIndex = Math.floor(clamped * LIFECYCLE_STAGES.length);
    setActiveIndex((prev) => (prev === nextIndex ? prev : nextIndex));
  });

  // Mouse-driven 3D micro-tilt for the active stage card
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const smoothTiltX = useSpring(tiltX, { stiffness: 150, damping: 20 });
  const smoothTiltY = useSpring(tiltY, { stiffness: 150, damping: 20 });

  useEffect(() => {
    const el = deckRef.current;
    if (!el || shouldReduceMotion) return;

    function handleMove(e: globalThis.MouseEvent) {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const normX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const normY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      tiltY.set(normX * 5.5);
      tiltX.set(-normY * 4);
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
      setActiveIndex(clamped);

      if (isDesktop && sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        const sectionTop = window.scrollY + rect.top;
        const scrollableSpan = Math.max(
          1,
          sectionRef.current.offsetHeight - window.innerHeight,
        );
        const fraction = (clamped + 0.35) / LIFECYCLE_STAGES.length;
        window.scrollTo({
          top: sectionTop + scrollableSpan * Math.min(1, fraction),
          behavior: shouldReduceMotion ? "auto" : "smooth",
        });
      }
    },
    [isDesktop, shouldReduceMotion],
  );

  const activeStage = LIFECYCLE_STAGES[activeIndex];
  const fallbackPercent = `${Math.round(((activeIndex + 1) / LIFECYCLE_STAGES.length) * 100)}%`;

  return (
    <section
      id="lifecycle-workflow"
      ref={sectionRef}
      aria-label="Employee Lifecycle Workflow from Recruitment to Exit"
      className="relative border-y border-border/70 bg-background lg:h-[520vh]"
    >
      <div className="relative flex flex-col justify-center overflow-hidden py-12 lg:sticky lg:top-0 lg:h-[100dvh] lg:py-0">
        {/* Subtle architectural grid + ambient depth glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-blueprint-grid opacity-40 dark:opacity-25"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 size-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f27c22]/8 blur-[140px] dark:bg-[#f27c22]/10"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 lg:pt-14">
          {/* Slim Professional Lifecycle Nav Strip */}
          <div className="mx-auto flex max-w-[920px] flex-col gap-2.5 border border-border/80 bg-card/85 px-4 py-2.5 backdrop-blur-md">
            <div className="flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <h2 className="truncate text-xs font-bold uppercase tracking-widest text-[#030359] dark:text-[#fdba74]">
                  Employee Lifecycle
                </h2>
                <span
                  aria-hidden="true"
                  className="hidden text-border sm:inline"
                >
                  /
                </span>
                <span className="hidden truncate text-xs font-medium text-muted-foreground sm:inline">
                  {activeStage.title}
                </span>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <span className="font-mono text-[11px] font-semibold text-muted-foreground">
                  <span className="text-[#030359] dark:text-[#fdba74]">
                    {String(activeStage.step).padStart(2, "0")}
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
                  className="size-7"
                >
                  <ArrowLeftIcon className="size-3.5" />
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label="Next lifecycle stage"
                  disabled={activeIndex === LIFECYCLE_STAGES.length - 1}
                  onClick={() => goToStage(activeIndex + 1)}
                  className="size-7"
                >
                  <ArrowRightIcon className="size-3.5" />
                </Button>
              </div>
            </div>

            {/* Slim Segmented Progress & Step Dots */}
            <div className="space-y-1.5">
              <div className="relative h-0.5 w-full overflow-hidden bg-border">
                {isDesktop && !shouldReduceMotion ? (
                  <motion.div
                    style={{ width: railWidth }}
                    className="h-full bg-[#f27c22]"
                  />
                ) : (
                  <div
                    style={{ width: fallbackPercent }}
                    className="h-full bg-[#f27c22] transition-all duration-300"
                  />
                )}
              </div>

              <div
                role="tablist"
                aria-label="Employee lifecycle stages"
                className="grid grid-cols-7 gap-1 sm:grid-cols-14"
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
                      title={`${String(stage.step).padStart(2, "0")} · ${stage.title}`}
                      onClick={() => goToStage(idx)}
                      className={cn(
                        "h-6 font-mono text-[10px] font-bold transition-colors",
                        isActive
                          ? "bg-[#f27c22] text-[#030359]"
                          : isPast
                            ? "bg-[#030359]/12 text-[#030359] hover:bg-[#f27c22]/25 dark:bg-blue-400/18 dark:text-blue-100"
                            : "bg-surface-container-low text-muted-foreground hover:bg-surface-container-high hover:text-foreground",
                      )}
                    >
                      {String(stage.step).padStart(2, "0")}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Spacious Full-Width 3D Perspective Stage Showcase */}
          <div
            ref={deckRef}
            style={{ perspective: "1600px" }}
            className="relative mt-6 flex min-h-[400px] items-center justify-center sm:min-h-[430px] md:h-[450px] lg:h-[480px]"
          >
            {LIFECYCLE_STAGES.map((stage, idx) => {
              const offset = idx - activeIndex;
              if (Math.abs(offset) > 1) return null;

              const isCenter = offset === 0;
              const translateX =
                offset === 0 ? "0%" : offset === -1 ? "-78%" : "78%";
              const translateZ = offset === 0 ? 0 : -200;
              const rotateY = offset === 0 ? 0 : offset === -1 ? 26 : -26;
              const scale = offset === 0 ? 1 : 0.76;
              const opacity = offset === 0 ? 1 : 0.42;
              const zIndex = isCenter ? 30 : 10;

              return (
                <motion.div
                  key={stage.id}
                  role={isCenter ? undefined : "button"}
                  tabIndex={isCenter ? undefined : 0}
                  aria-label={
                    isCenter
                      ? undefined
                      : `Inspect stage ${stage.step}: ${stage.title}`
                  }
                  onClick={!isCenter ? () => goToStage(idx) : undefined}
                  onKeyDown={
                    !isCenter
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
                    type: "spring",
                    stiffness: 210,
                    damping: 26,
                    mass: 0.85,
                  }}
                  style={{
                    zIndex,
                    transformStyle: "preserve-3d",
                    rotateX: isCenter && !shouldReduceMotion ? smoothTiltX : 0,
                  }}
                  className={cn(
                    "select-none md:absolute",
                    isCenter
                      ? "relative w-full max-w-[880px]"
                      : "hidden w-[62%] max-w-[700px] cursor-pointer md:block",
                  )}
                >
                  <motion.div
                    style={{
                      rotateY:
                        isCenter && !shouldReduceMotion ? smoothTiltY : 0,
                      transformStyle: "preserve-3d",
                    }}
                    className={cn(
                      "relative overflow-hidden border bg-card transition-shadow",
                      isCenter
                        ? "border-2 border-[#f27c22] p-6 shadow-[0_32px_70px_-18px_rgba(3,3,89,0.28)] sm:p-9 dark:shadow-[0_32px_70px_-18px_rgba(0,0,0,0.78)]"
                        : "border-border p-6 opacity-90 shadow-[var(--elevation-2)]",
                    )}
                  >
                    {/* Card Header Bar */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="flex size-9 items-center justify-center bg-[#030359] font-mono text-sm font-bold text-white dark:bg-[#f27c22] dark:text-[#030359]">
                          {String(stage.step).padStart(2, "0")}
                        </span>
                        <Badge variant="gold">
                          Stage {String(stage.step).padStart(2, "0")} ·{" "}
                          {stage.phase}
                        </Badge>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#030359] dark:text-blue-200">
                        <BarChart3Icon className="size-4 text-[#f27c22]" />
                        <span>{stage.analyticsFocus}</span>
                      </span>
                    </div>

                    {/* Card Main Content */}
                    <div
                      style={{
                        transform:
                          isCenter && !shouldReduceMotion
                            ? "translateZ(24px)"
                            : undefined,
                      }}
                      className="mt-6 grid gap-6 md:grid-cols-12 md:items-start"
                    >
                      {/* Stage Identity & Summary */}
                      <div className="space-y-3 md:col-span-6">
                        <div className="flex items-center gap-4">
                          <div className="flex size-14 shrink-0 items-center justify-center border border-[#f27c22]/40 bg-[#f27c22]/12 text-[#030359] dark:bg-[#f27c22]/20 dark:text-[#fdba74]">
                            <StageIcon
                              name={stage.iconName}
                              className="size-7"
                            />
                          </div>
                          <h3 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl lg:text-[1.75rem]">
                            {stage.title}
                          </h3>
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed sm:text-base">
                          {stage.summary}
                        </p>
                      </div>

                      {/* Stage Deliverables Checklist */}
                      <div className="border-t border-border pt-4 md:col-span-6 md:border-t-0 md:border-l md:pt-0 md:pl-7">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#030359] dark:text-[#fdba74]">
                          Core Stage Capabilities
                        </p>
                        <ul className="mt-3 grid gap-2.5 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
                          {stage.items.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-xs font-medium text-foreground sm:text-sm"
                            >
                              <CheckCircle2Icon className="mt-0.5 size-4 shrink-0 text-[#f27c22]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Card Footer Actions */}
                    <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                      <Button
                        type="button"
                        size="sm"
                        onClick={() => openDemoModal([stage.title])}
                      >
                        See Stage in Demo
                        <ArrowRightIcon className="size-3.5" />
                      </Button>
                      <span className="font-mono text-xs font-medium text-muted-foreground">
                        Scroll to advance ·{" "}
                        {String(stage.step).padStart(2, "0")} /{" "}
                        {LIFECYCLE_STAGES.length}
                      </span>
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
