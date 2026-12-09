"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRightIcon } from "lucide-react";
import Image from "next/image";
import {
  type CSSProperties,
  Fragment,
  type RefObject,
  useEffect,
  useRef,
  useState,
} from "react";

import { useDemoModal } from "@/components/shared/demo-modal-provider";
import { ModuleIcon } from "@/components/shared/module-icon";
import {
  EASE_ORGANIC,
  Reveal,
  VIEWPORT_ONCE,
} from "@/components/shared/motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import { PLATFORM_MODULES } from "@/data/modules";
import { cn } from "@/lib/utils";
import type { PlatformStackPillar } from "@/types/hrims";

function StackingPillarCard({
  pillar,
  index,
  total,
  cardRef,
  nextCardRef,
}: {
  pillar: PlatformStackPillar;
  index: number;
  total: number;
  cardRef: RefObject<HTMLDivElement | null>;
  nextCardRef?: RefObject<HTMLDivElement | null>;
}) {
  const { openDemoModal } = useDemoModal();
  const shouldReduceMotion = useReducedMotion();
  const [activeSubId, setActiveSubId] = useState(pillar.subFeatures[0].id);
  const [highlighted, setHighlighted] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    const media = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const isLast = index === total - 1;
  const { scrollYProgress } = useScroll({
    target: nextCardRef ?? cardRef,
    offset: ["start 85%", "start 84px"],
  });
  const cardOpacity = useTransform(
    scrollYProgress,
    [0, 0.9, 1],
    [1, 1, isLast || !isDesktop ? 1 : 0],
  );
  const cardScale = useTransform(
    scrollYProgress,
    [0, 1],
    [1, isLast || !isDesktop || shouldReduceMotion ? 1 : 0.98],
  );

  useEffect(() => {
    const validIds = new Set(pillar.subFeatures.map((s) => s.id));
    const currentHash = window.location.hash.replace(/^#/, "");
    const params = new URLSearchParams(window.location.search);
    const initialFeature = params.get("feature");
    let timer: ReturnType<typeof setTimeout> | undefined;

    if (currentHash === pillar.id) {
      if (initialFeature && validIds.has(initialFeature)) {
        setActiveSubId(initialFeature);
      }
      setHighlighted(true);
      timer = setTimeout(() => setHighlighted(false), 1400);
    }

    function handleSelectFeature(event: Event) {
      const customEvent = event as CustomEvent<{
        pillarId?: string;
        featureId?: string | null;
      }>;
      if (customEvent.detail?.pillarId !== pillar.id) return;
      if (
        customEvent.detail.featureId &&
        validIds.has(customEvent.detail.featureId)
      ) {
        setActiveSubId(customEvent.detail.featureId);
      }
      setHighlighted(true);
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => setHighlighted(false), 1400);
    }

    window.addEventListener("hrims:select-feature", handleSelectFeature);
    return () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener("hrims:select-feature", handleSelectFeature);
    };
  }, [pillar.id, pillar.subFeatures]);

  const activeSub =
    pillar.subFeatures.find((item) => item.id === activeSubId) ??
    pillar.subFeatures[0];
  const previewImageSrc = activeSub.imageSrc ?? pillar.imageSrc;
  const previewImageAlt = activeSub.imageAlt ?? pillar.imageAlt;

  const stackStyle = {
    zIndex: index + 1,
  } as CSSProperties;

  return (
    <div ref={cardRef} style={stackStyle} className="lg:sticky lg:top-[5rem]">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.56, ease: EASE_ORGANIC }}
        style={{ scale: cardScale, opacity: cardOpacity }}
        className={cn(
          "origin-top border border-t-2 bg-card transition-shadow duration-300",
          highlighted
            ? "border-[#f27c22] border-t-[#f27c22] ring-2 ring-[#f27c22]/40 shadow-[var(--elevation-5)]"
            : "border-border border-t-[#030359]/75 shadow-[0_18px_45px_-18px_rgba(3,3,89,0.22)] dark:border-t-[#f27c22]/70 dark:shadow-[0_18px_45px_-18px_rgba(0,0,0,0.65)]",
        )}
      >
        <div className="grid gap-6 p-5 sm:p-6 lg:grid-cols-12 lg:items-center lg:p-7">
          <div className="space-y-3.5 lg:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center bg-[#030359] text-white dark:bg-[#f27c22] dark:text-[#030359]">
                <ModuleIcon name={pillar.iconName} className="size-5" />
              </div>
              <div>
                <span className="block text-[10px] font-bold uppercase tracking-widest text-[#030359] dark:text-[#fdba74]">
                  Pillar 0{index + 1}
                </span>
                <h3 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                  {pillar.title}
                </h3>
              </div>
            </div>

            <div
              role="tablist"
              aria-label={`${pillar.title} capabilities`}
              className="flex flex-col items-stretch gap-1"
            >
              {pillar.subFeatures.map((sub, subIdx) => {
                const active = sub.id === activeSub.id;
                return (
                  <button
                    key={sub.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveSubId(sub.id)}
                    className={cn(
                      "relative flex items-center justify-between gap-2 border border-transparent py-1.5 pr-3 pl-3.5 text-left text-sm font-bold transition-colors active:scale-[0.99] sm:text-base",
                      active
                        ? "text-[#030359] dark:text-white"
                        : "text-foreground/75 hover:bg-surface-container-low hover:text-foreground",
                    )}
                  >
                    {active ? (
                      <>
                        <motion.span
                          layoutId={`pillar-tab-bg-${pillar.id}`}
                          transition={{ duration: 0.22, ease: EASE_ORGANIC }}
                          className="absolute inset-0 bg-[#030359]/[0.08] dark:bg-blue-400/18"
                        />
                        <motion.span
                          layoutId={`pillar-tab-line-${pillar.id}`}
                          transition={{ duration: 0.22, ease: EASE_ORGANIC }}
                          className="absolute inset-y-0 left-0 w-[3px] bg-[#f27c22]"
                        />
                      </>
                    ) : null}
                    <span className="relative z-10">{sub.title}</span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "relative z-10 font-mono text-[11px]",
                        active
                          ? "text-[#b44b00] dark:text-[#fdba74]"
                          : "text-muted-foreground/60",
                      )}
                    >
                      0{subIdx + 1}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed">
              {pillar.summary}
            </p>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeSub.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: EASE_ORGANIC }}
                className="border border-border bg-surface-container-low p-3.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="gold">{activeSub.previewBadge}</Badge>
                  <span className="text-xs font-bold text-[#030359] dark:text-blue-200">
                    {activeSub.previewMetric}
                  </span>
                </div>
                <p className="mt-2 text-xs text-foreground leading-relaxed sm:text-sm">
                  {activeSub.description}
                </p>
              </motion.div>
            </AnimatePresence>

            <Button
              type="button"
              size="sm"
              onClick={() => openDemoModal([pillar.title, activeSub.title])}
            >
              Request a Demo
              <ArrowRightIcon className="size-4" />
            </Button>
          </div>

          <div className="lg:col-span-7">
            <div className="border border-border bg-surface-container-low shadow-brand-edge">
              <div className="flex items-center justify-between border-b border-border bg-card px-4 py-2 text-[11px]">
                <span className="font-mono font-semibold text-muted-foreground">
                  0{index + 1} · {pillar.title}
                </span>
                <div className="flex items-center gap-1.5">
                  {pillar.subFeatures.map((sub) => (
                    <span
                      key={sub.id}
                      className={cn(
                        "h-1.5 transition-all",
                        sub.id === activeSub.id
                          ? "w-5 bg-[#f27c22]"
                          : "w-1.5 bg-border",
                      )}
                    />
                  ))}
                </div>
              </div>
              <div
                className={cn(
                  "relative aspect-[16/10] w-full overflow-hidden",
                  previewImageSrc.includes("announcement-")
                    ? "bg-[#030359]"
                    : "bg-white dark:bg-[#090920]",
                )}
              >
                <Image
                  src={previewImageSrc}
                  alt={previewImageAlt}
                  fill
                  className="object-contain p-2"
                />
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-border bg-card px-4 py-2 text-xs">
                <span className="font-semibold text-foreground">
                  {activeSub.title}
                </span>
                <span className="font-semibold text-[#030359] dark:text-blue-200">
                  {activeSub.previewBadge}
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function PlatformStackSection() {
  const cardRefs = useRef<Array<RefObject<HTMLDivElement | null>>>(
    PLATFORM_MODULES.map(() => ({ current: null })),
  );

  return (
    <section id="platform" className="bg-surface-container py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl space-y-2 text-center">
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#030359] dark:text-[#fdba74]">
            Complete Institutional Suite
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            A single platform where everything works together
          </h2>
          <p className="pt-2 text-base text-muted-foreground leading-relaxed sm:text-lg">
            gCODE HRIMS saves you time and effort so you can focus on what
            matters most—growing your people, improving transparency, and moving
            your institution forward.
          </p>
        </Reveal>

        <Reveal delay={0.05} className="mt-7">
          <nav
            aria-label="Platform pillars quick navigation"
            className="flex flex-wrap items-center justify-center gap-2"
          >
            {PLATFORM_MODULES.map((pillar, index) => (
              <a
                key={pillar.id}
                href={`#${pillar.id}`}
                onClick={() => {
                  window.dispatchEvent(
                    new CustomEvent("hrims:select-feature", {
                      detail: { pillarId: pillar.id },
                    }),
                  );
                }}
                className="inline-flex items-center gap-2 border border-border bg-card px-3.5 py-2 text-xs font-semibold text-foreground transition-colors hover:border-[#f27c22]/60 hover:text-[#030359] dark:hover:text-[#fdba74]"
              >
                <span className="font-mono text-[11px] font-bold text-[#b44b00] dark:text-[#fdba74]">
                  0{index + 1}
                </span>
                <span>{pillar.title}</span>
              </a>
            ))}
          </nav>
        </Reveal>

        <div className="relative mt-8 pb-2">
          {PLATFORM_MODULES.map((pillar, index) => (
            <Fragment key={pillar.id}>
              <span
                id={pillar.id}
                aria-hidden="true"
                className={cn(
                  "pointer-events-none block h-0 scroll-mt-[5rem]",
                  index > 0 && "mt-8 lg:mt-10",
                )}
              />
              <StackingPillarCard
                pillar={pillar}
                index={index}
                total={PLATFORM_MODULES.length}
                cardRef={cardRefs.current[index]}
                nextCardRef={cardRefs.current[index + 1]}
              />
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
