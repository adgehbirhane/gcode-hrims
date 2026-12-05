"use client";

import {
  MotionConfig,
  motion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import * as React from "react";

import { cn } from "@/lib/utils";

export const EASE_ORGANIC = [0.22, 1, 0.36, 1] as const;

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.14,
} as const;

const STAGGER_CONTAINER_VARIANTS: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.06,
    },
  },
};

const STAGGER_ITEM_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.54,
      ease: EASE_ORGANIC,
    },
  },
};

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

type RevealDirection = "up" | "down" | "left" | "right" | "none";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  y?: number;
  direction?: RevealDirection;
  distance?: number;
  immediate?: boolean;
}

function getRevealOffset(direction: RevealDirection, distance: number) {
  switch (direction) {
    case "up":
      return { x: 0, y: distance };
    case "down":
      return { x: 0, y: -distance };
    case "left":
      return { x: distance, y: 0 };
    case "right":
      return { x: -distance, y: 0 };
    case "none":
      return { x: 0, y: 0 };
  }
}

export function Reveal({
  children,
  className,
  delay = 0,
  duration = 0.56,
  y,
  direction = "up",
  distance = 22,
  immediate = false,
}: RevealProps) {
  const effectiveDistance = y ?? distance;
  const offset = getRevealOffset(direction, effectiveDistance);

  if (immediate) {
    return (
      <motion.div
        initial={{ opacity: 0, ...offset }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration, delay, ease: EASE_ORGANIC }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration, delay, ease: EASE_ORGANIC }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerGridProps {
  children: React.ReactNode;
  className?: string;
  immediate?: boolean;
}

export function StaggerGrid({
  children,
  className,
  immediate = false,
}: StaggerGridProps) {
  if (immediate) {
    return (
      <motion.div
        variants={STAGGER_CONTAINER_VARIANTS}
        initial="hidden"
        animate="visible"
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={STAGGER_CONTAINER_VARIANTS}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: React.ReactNode;
  className?: string;
  interactive?: boolean;
}

export function StaggerItem({
  children,
  className,
  interactive = false,
}: StaggerItemProps) {
  return (
    <motion.div
      variants={STAGGER_ITEM_VARIANTS}
      whileHover={
        interactive
          ? {
              y: -4,
              transition: { duration: 0.24, ease: EASE_ORGANIC },
            }
          : undefined
      }
      className={cn(interactive && "h-full", className)}
    >
      {children}
    </motion.div>
  );
}

interface ScrollSectionBandProps {
  children: React.ReactNode;
  className?: string;
  showDividerSweep?: boolean;
}

/**
 * Wraps page sections with a scroll-linked divider sweep and subtle
 * elevation transition so section boundaries are clearly felt on scroll.
 */
export function ScrollSectionBand({
  children,
  className,
  showDividerSweep = true,
}: ScrollSectionBandProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 92%", "start 48%"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0.06, 1]);
  const bandY = useTransform(scrollYProgress, [0, 1], [18, 0]);
  const bandOpacity = useTransform(scrollYProgress, [0, 0.7], [0.88, 1]);

  return (
    <div ref={ref} className={cn("relative", className)}>
      {showDividerSweep ? (
        <motion.div
          aria-hidden="true"
          style={{ scaleX: lineScale }}
          className="h-[2px] w-full origin-left bg-gradient-to-r from-primary via-secondary to-primary/20"
        />
      ) : null}
      <motion.div style={{ y: bandY, opacity: bandOpacity }}>
        {children}
      </motion.div>
    </div>
  );
}
