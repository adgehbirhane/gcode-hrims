"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownIcon, ArrowRightIcon } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";

import { HeroDeviceShowcase } from "@/components/home/hero-device-showcase";
import { useDemoModal } from "@/components/shared/demo-modal-provider";
import { EASE_ORGANIC, Reveal } from "@/components/shared/motion";
import { SectionCurve } from "@/components/shared/section-curve";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  const { openDemoModal } = useDemoModal();
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const gridY = useTransform(scrollYProgress, [0, 1], [0, 72]);
  const orbOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.25]);
  const leftColumnY = useTransform(scrollYProgress, [0, 1], [0, -24]);
  const showcaseY = useTransform(scrollYProgress, [0, 1], [0, 32]);
  const scrollCueOpacity = useTransform(scrollYProgress, [0, 0.22], [1, 0]);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative overflow-hidden bg-institutional-hero text-white"
    >
      <motion.div
        aria-hidden="true"
        style={{ y: gridY }}
        className="pointer-events-none absolute inset-0 bg-blueprint-grid opacity-45"
      />

      {/* Ambient Royal Purple + Secondary Orange Motion Depth Orbs */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: orbOpacity }}
        animate={{ scale: [1, 1.07, 1], x: [0, 14, 0], y: [0, -10, 0] }}
        transition={{
          duration: 12,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute top-12 right-[8%] size-[420px] rounded-full bg-secondary/12 blur-[110px]"
      />
      <motion.div
        aria-hidden="true"
        style={{ opacity: orbOpacity }}
        animate={{ scale: [1, 1.05, 1], x: [0, -12, 0] }}
        transition={{
          duration: 15,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute bottom-12 -left-24 size-[380px] rounded-full bg-blue-400/18 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-10 pb-20 sm:px-6 sm:pt-14 sm:pb-24 lg:px-8 lg:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* LEFT COLUMN: Concise Value & CTA */}
          <motion.div
            style={{ y: leftColumnY }}
            className="space-y-5 lg:col-span-5"
          >
            <Reveal immediate delay={0.04} y={14}>
              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:leading-[1.12] text-balance">
                Unified{" "}
                <span className="underline decoration-secondary decoration-4 underline-offset-8">
                  HR, Biometrics &amp; Payroll
                </span>
              </h1>
            </Reveal>

            <Reveal immediate delay={0.1} y={12}>
              <p className="max-w-md text-base text-blue-100 leading-relaxed sm:text-lg">
                From headquarters to branch and campus—manage people,
                attendance, approvals, and payroll in one clear system.
              </p>
            </Reveal>

            <Reveal immediate delay={0.15} y={10}>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Button
                  type="button"
                  variant="secondary"
                  size="lg"
                  onClick={() => openDemoModal()}
                  className="font-bold"
                >
                  Get My Free Demo
                  <ArrowRightIcon className="size-4" />
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-white/35 bg-white/5 text-white hover:border-white hover:bg-white/15"
                >
                  <Link href="/#platform">
                    Explore Platform
                    <ArrowDownIcon className="size-4 text-secondary" />
                  </Link>
                </Button>
              </div>
            </Reveal>
          </motion.div>

          {/* RIGHT COLUMN: Synchronized Multi-Device Showcase */}
          <motion.div
            style={{ y: showcaseY }}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: EASE_ORGANIC }}
            className="lg:col-span-7"
          >
            <HeroDeviceShowcase />
          </motion.div>
        </div>

        {/* Scroll-to-explore indicator that fades smoothly once scrolling starts */}
        <motion.div
          style={{ opacity: scrollCueOpacity }}
          className="mt-10 hidden justify-center lg:flex"
        >
          <a
            href="#highlights"
            className="inline-flex items-center gap-2 border border-white/20 bg-white/5 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-widest text-blue-100 backdrop-blur-sm transition-colors hover:border-secondary/60 hover:text-white"
          >
            <span>Scroll to explore sections</span>
            <motion.span
              animate={{ y: [0, 3, 0] }}
              transition={{
                duration: 1.6,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            >
              <ArrowDownIcon className="size-3.5 text-secondary" />
            </motion.span>
          </a>
        </motion.div>
      </div>

      {/* Sweeping Organic Curve transitioning into TrustStripSection */}
      <SectionCurve
        fillClassName="fill-card"
        className="relative z-10 -mt-12 sm:-mt-16 lg:-mt-20"
      />
    </section>
  );
}
