"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownIcon, ArrowRightIcon, CheckCircle2Icon } from "lucide-react";
import { type MouseEvent, useRef } from "react";

import { HeroDeviceShowcase } from "@/components/home/hero-device-showcase";
import { useDemoModal } from "@/components/shared/demo-modal-provider";
import { Eyebrow } from "@/components/shared/eyebrow";
import { LocalizedLink } from "@/components/shared/localized-link";
import { EASE_ORGANIC, Reveal } from "@/components/shared/motion";
import { Button } from "@/components/ui/button";
import { useCurrentLocale, useT } from "@/i18n/client";
import { localizeHref } from "@/i18n/routing";

export function HeroSection() {
  const { t } = useT("home");
  const locale = useCurrentLocale();
  const { openDemoModal } = useDemoModal();
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const leftColumnY = useTransform(scrollYProgress, [0, 1], [0, -24]);
  const showcaseY = useTransform(scrollYProgress, [0, 1], [0, 32]);

  const heroPoints = t("hero.points", { returnObjects: true }) as string[];

  function handleLifecycleJump(e: MouseEvent<HTMLAnchorElement>) {
    const target = document.getElementById("lifecycle-workflow");
    if (!target) return;
    e.preventDefault();
    const sectionTop = window.scrollY + target.getBoundingClientRect().top;
    window.scrollTo({ top: sectionTop + 2, behavior: "smooth" });
    window.history.replaceState(
      null,
      "",
      localizeHref("/#lifecycle-workflow", locale),
    );
  }

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-brand-secondary pt-[68px] text-white sm:pt-[76px]"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-1 items-center px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid w-full items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* LEFT COLUMN: Concise Value & CTA */}
          <motion.div style={{ y: leftColumnY }} className="lg:col-span-5">
            <Reveal immediate delay={0.04} y={14}>
              <Eyebrow onDark>
                <span className="normal-case">gCODE</span> HRMS
              </Eyebrow>
              <h1 className="mt-5 text-[2.3rem] font-bold leading-[1.08] tracking-tight text-balance text-white sm:text-5xl lg:text-[3.5rem]">
                {t("hero.titlePrefix")}{" "}
                <span className="text-brand-primary">
                  {t("hero.titleAccent")}
                </span>
              </h1>
            </Reveal>

            <Reveal immediate delay={0.1} y={12}>
              <p className="mt-6 max-w-md text-base leading-relaxed text-white/80 sm:text-lg">
                {t("hero.description")}
              </p>
            </Reveal>

            <Reveal immediate delay={0.15} y={10}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button type="button" size="lg" onClick={() => openDemoModal()}>
                  {t("hero.primaryCta")}
                  <ArrowRightIcon className="size-4" />
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-white/30 bg-transparent text-white hover:border-white hover:bg-white hover:text-brand-secondary dark:hover:bg-white dark:hover:text-brand-secondary"
                >
                  <LocalizedLink
                    href="/#lifecycle-workflow"
                    onClick={handleLifecycleJump}
                  >
                    {t("hero.secondaryCta")}
                    <ArrowDownIcon className="size-4" />
                  </LocalizedLink>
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
      </div>

      <div className="border-t border-white/15">
        <ul className="mx-auto grid max-w-7xl divide-y divide-white/15 px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6 lg:px-8">
          {(Array.isArray(heroPoints) ? heroPoints : []).map((point) => (
            <li
              key={point}
              className="flex items-center gap-3 py-5 text-sm font-medium sm:justify-center sm:px-4"
            >
              <CheckCircle2Icon className="size-4 shrink-0 text-brand-primary" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
