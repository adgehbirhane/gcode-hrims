"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownIcon, ArrowRightIcon, CheckCircle2Icon } from "lucide-react";
import Link from "next/link";
import { type MouseEvent, useRef } from "react";

import { HeroDeviceShowcase } from "@/components/home/hero-device-showcase";
import { useDemoModal } from "@/components/shared/demo-modal-provider";
import { EASE_ORGANIC, Reveal } from "@/components/shared/motion";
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

  function handleLifecycleJump(e: MouseEvent<HTMLAnchorElement>) {
    const target = document.getElementById("lifecycle-workflow");
    if (!target) return;
    e.preventDefault();
    const sectionTop = window.scrollY + target.getBoundingClientRect().top;
    window.scrollTo({ top: sectionTop + 2, behavior: "smooth" });
    window.history.replaceState(null, "", "/#lifecycle-workflow");
  }

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-institutional-hero text-foreground transition-colors duration-300 dark:text-white"
    >
      <motion.div
        aria-hidden="true"
        style={{ y: gridY }}
        className="pointer-events-none absolute inset-0 bg-blueprint-grid opacity-75 dark:opacity-45"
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
        className="pointer-events-none absolute top-12 right-[8%] size-[420px] rounded-full bg-secondary/14 blur-[110px] dark:bg-secondary/12"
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
        className="pointer-events-none absolute bottom-12 -left-24 size-[380px] rounded-full bg-primary/14 blur-[120px] dark:bg-blue-400/18"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-24 pb-16 sm:px-6 sm:pt-32 sm:pb-20 lg:px-8 lg:pt-24 lg:pb-24">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* LEFT COLUMN: Concise Value & CTA */}
          <motion.div
            style={{ y: leftColumnY }}
            className="space-y-5 lg:col-span-5"
          >
            <Reveal immediate delay={0.04} y={14} className="space-y-3">
              <p className="inline-flex items-center gap-2 border border-[#030359]/20 bg-[#030359]/8 px-3 py-1 text-xs font-bold tracking-widest text-[#030359] dark:border-blue-300/25 dark:bg-white/10 dark:text-blue-100">
                <span>gCODE</span>
                <span className="text-[#b44b00] dark:text-[#fdba74]">HRMS</span>
              </p>
              <h1 className="text-[2rem] leading-[1.15] font-bold tracking-tight text-[#030359] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12] text-balance dark:text-white">
                Unified Workforce, Attendance &amp;{" "}
                <span className="text-[#d15f0c] dark:text-[#f27c22]">
                  Payroll
                </span>
              </h1>
            </Reveal>

            <Reveal immediate delay={0.1} y={12}>
              <p className="max-w-md text-base text-muted-foreground leading-relaxed sm:text-lg dark:text-blue-100/90">
                From headquarters to branch and campus—manage people, biometric
                attendance, approvals, and payroll in one clear system.
              </p>
            </Reveal>

            <Reveal immediate delay={0.15} y={10}>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Button
                  type="button"
                  size="lg"
                  onClick={() => openDemoModal()}
                  className="font-bold"
                >
                  Request a Demo
                  <ArrowRightIcon className="size-4" />
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-border bg-card/85 text-foreground hover:border-[#030359]/50 hover:bg-card dark:border-white/25 dark:bg-white/5 dark:text-white dark:hover:border-white/50 dark:hover:bg-white/10"
                >
                  <Link
                    href="/#lifecycle-workflow"
                    onClick={handleLifecycleJump}
                  >
                    Explore Platform
                    <ArrowDownIcon className="size-4 text-[#d15f0c] dark:text-[#f27c22]" />
                  </Link>
                </Button>
              </div>
            </Reveal>

            <Reveal immediate delay={0.2} y={8}>
              <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border/80 pt-4 text-xs font-medium text-muted-foreground dark:border-white/15 dark:text-blue-100/85">
                <li className="inline-flex items-center gap-1.5">
                  <CheckCircle2Icon className="size-3.5 text-[#d15f0c] dark:text-[#f27c22]" />
                  <span>Built for Ethiopian Civil Service</span>
                </li>
                <li className="inline-flex items-center gap-1.5">
                  <CheckCircle2Icon className="size-3.5 text-[#d15f0c] dark:text-[#f27c22]" />
                  <span>Multi-Campus &amp; Multi-Branch</span>
                </li>
                <li className="inline-flex items-center gap-1.5">
                  <CheckCircle2Icon className="size-3.5 text-[#d15f0c] dark:text-[#f27c22]" />
                  <span>Desktop, Tablet &amp; Mobile</span>
                </li>
              </ul>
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
      </div>

      <Link
        href="/#lifecycle-workflow"
        onClick={handleLifecycleJump}
        aria-label="Scroll to employee lifecycle workflow"
        className="absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-2 border border-border bg-card/80 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-widest text-foreground/80 backdrop-blur-sm transition-colors hover:border-[#030359]/50 hover:text-[#030359] dark:border-white/15 dark:bg-white/5 dark:text-blue-100/80 dark:hover:border-white/35 dark:hover:text-white lg:inline-flex"
      >
        <span>Scroll to explore</span>
        <ArrowDownIcon className="size-3 text-[#f27c22]" />
      </Link>
    </section>
  );
}
