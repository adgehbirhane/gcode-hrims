"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import Image from "next/image";
import { useEffect, useRef } from "react";

import { EASE_ORGANIC } from "@/components/shared/motion";

export function HeroDeviceShowcase() {
  const shouldReduceMotion = useReducedMotion();

  const stageRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { stiffness: 120, damping: 20, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const laptopX = useTransform(smoothX, [-1, 1], [-5, 5]);
  const laptopY = useTransform(smoothY, [-1, 1], [-3, 3]);
  const tabletX = useTransform(smoothX, [-1, 1], [-11, 11]);
  const tabletY = useTransform(smoothY, [-1, 1], [-6, 6]);
  const phoneX = useTransform(smoothX, [-1, 1], [12, -12]);
  const phoneY = useTransform(smoothY, [-1, 1], [-7, 7]);

  useEffect(() => {
    const el = stageRef.current;
    if (!el || shouldReduceMotion) return;

    function handleMove(e: globalThis.MouseEvent) {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const normX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const normY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      mouseX.set(normX);
      mouseY.set(normY);
    }

    function handleLeave() {
      mouseX.set(0);
      mouseY.set(0);
    }

    el.addEventListener("mousemove", handleMove);
    el.addEventListener("mouseleave", handleLeave);
    return () => {
      el.removeEventListener("mousemove", handleMove);
      el.removeEventListener("mouseleave", handleLeave);
    };
  }, [mouseX, mouseY, shouldReduceMotion]);

  return (
    <div
      ref={stageRef}
      className="relative mx-auto w-full max-w-[780px] select-none pt-1 pb-6 sm:pb-16 lg:pb-16"
    >
      {/* Flowing SVG technical contour lines behind multi-device composition */}
      <svg
        aria-hidden="true"
        viewBox="0 0 680 460"
        fill="none"
        className="pointer-events-none absolute -top-8 -right-8 -left-12 h-[118%] w-[118%] opacity-45 dark:opacity-35"
      >
        <motion.path
          d="M-40 310C80 260 150 380 290 340C430 300 500 120 710 150"
          stroke="currentColor"
          strokeWidth="1.2"
          className="text-secondary"
          initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease: EASE_ORGANIC }}
        />
        <motion.path
          d="M-30 345C110 295 190 405 335 355C480 305 530 150 720 185"
          stroke="currentColor"
          strokeWidth="1"
          className="text-primary/45 dark:text-blue-200"
          initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.75 }}
          transition={{ duration: 1.6, delay: 0.15, ease: EASE_ORGANIC }}
        />
        <motion.path
          d="M-20 380C140 330 230 430 380 370C530 310 560 180 730 220"
          stroke="currentColor"
          strokeWidth="0.9"
          className="text-primary/30 dark:text-blue-300"
          initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.55 }}
          transition={{ duration: 1.8, delay: 0.25, ease: EASE_ORGANIC }}
        />
      </svg>

      {/* Center-back laptop displaying Desktop Dashboard */}
      <motion.div
        initial={
          shouldReduceMotion ? false : { opacity: 0, y: 26, scale: 0.96 }
        }
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55, delay: 0.08, ease: EASE_ORGANIC }}
        style={shouldReduceMotion ? undefined : { x: laptopX, y: laptopY }}
        className="relative z-10 w-full sm:ml-[7%] sm:w-[86%]"
      >
        <div className="border-[6px] border-slate-900 bg-slate-900 shadow-[0_28px_70px_-18px_rgba(45,5,107,0.28)] dark:border-slate-800 dark:shadow-[0_28px_70px_-15px_rgba(17,1,43,0.72)] sm:border-[10px]">
          <div className="mx-auto mb-1 flex h-2 w-14 items-center justify-center bg-slate-950">
            <span className="size-1 bg-blue-400/70" />
          </div>

          <div className="relative aspect-[19/9] w-full overflow-hidden bg-white">
            <Image
              src="/images/hero-desktop-dashboard.png"
              alt="gCODE HRIMS unified human resource, attendance, and payroll dashboard"
              fill
              priority
              className="object-cover object-top"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.02] to-white/[0.08]"
            />
          </div>
        </div>

        {/* Aluminum Laptop Lower Deck Lip */}
        <div className="mx-auto h-3 w-[104%] -ml-[2%] border-t border-slate-500/40 bg-gradient-to-b from-slate-300 via-slate-400 to-slate-500 shadow-lg dark:from-slate-600 dark:via-slate-700 dark:to-slate-800">
          <div className="mx-auto h-1.5 w-16 bg-slate-500/70" />
        </div>
      </motion.div>

      {/* Left-foreground tablet displaying Tablet Dashboard */}
      <motion.div
        initial={
          shouldReduceMotion ? false : { opacity: 0, x: -34, y: 28, rotate: -3 }
        }
        animate={{ opacity: 1, x: 0, y: 0, rotate: -1.5 }}
        whileHover={shouldReduceMotion ? undefined : { y: -6, rotate: 0 }}
        transition={{ duration: 0.65, delay: 0.22, ease: EASE_ORGANIC }}
        style={
          shouldReduceMotion
            ? undefined
            : {
                x: tabletX,
                y: tabletY,
                transformPerspective: 1100,
                rotateY: 8,
              }
        }
        className="relative z-20 mt-4 hidden sm:mt-0 sm:block sm:absolute sm:-bottom-4 sm:left-0 sm:w-[35%] lg:w-[34%]"
      >
        <div className="relative flex items-end">
          <div className="-mr-2 mb-3 h-28 w-4 -skew-x-12 bg-slate-900/90 shadow-md" />

          <div className="w-full border-[5px] border-slate-900 bg-slate-900 shadow-[0_24px_50px_-12px_rgba(45,5,107,0.3)] dark:border-slate-800 dark:shadow-[0_24px_50px_-10px_rgba(17,1,43,0.78)]">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-white">
              <Image
                src="/images/hero-tablet-dashboard.png"
                alt="gCODE HRIMS tablet dashboard workspace view"
                fill
                priority
                className="object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.02] to-white/[0.08]"
              />
            </div>
          </div>
        </div>

        <div className="mt-1.5 ml-10 h-1.5 w-[55%] bg-gradient-to-r from-slate-800 via-slate-600 to-slate-900 shadow-md" />
      </motion.div>

      {/* Right-foreground smartphone displaying Mobile Employee Profile */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, x: 32, y: 36 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        whileHover={shouldReduceMotion ? undefined : { y: -8, scale: 1.02 }}
        transition={{ duration: 0.65, delay: 0.34, ease: EASE_ORGANIC }}
        style={shouldReduceMotion ? undefined : { x: phoneX, y: phoneY }}
        className="relative z-30 ml-auto -mt-12 mr-2 w-[36%] sm:mr-0 sm:mt-0 sm:absolute sm:-bottom-4 sm:right-0 sm:w-[19%]"
      >
        <motion.div
          animate={shouldReduceMotion ? undefined : { y: [0, -5, 0] }}
          transition={
            shouldReduceMotion
              ? undefined
              : {
                  duration: 5.2,
                  repeat: Number.POSITIVE_INFINITY,
                  repeatType: "mirror",
                  ease: "easeInOut",
                }
          }
          className="border-[5px] border-slate-950 bg-slate-950 shadow-[0_28px_60px_-14px_rgba(45,5,107,0.34)] dark:border-slate-800 dark:shadow-[0_28px_60px_-10px_rgba(17,1,43,0.85)]"
        >
          <div className="mx-auto mb-0.5 flex h-2 w-10 items-center justify-center bg-slate-950">
            <span className="h-0.5 w-5 bg-slate-700" />
          </div>

          <div className="relative aspect-[9/20] w-full overflow-hidden bg-white">
            <Image
              src="/images/hero-mobile-employee-profile.png"
              alt="gCODE HRIMS mobile employee profile view"
              fill
              priority
              className="object-cover object-top"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.02] to-white/[0.08]"
            />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
