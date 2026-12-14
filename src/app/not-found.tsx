import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { Eyebrow } from "@/components/shared/eyebrow";
import { Reveal } from "@/components/shared/motion";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page Not Found",
};

export default function NotFound() {
  return (
    <section className="relative flex min-h-[72dvh] items-center overflow-hidden bg-institutional-hero pt-32 pb-20 text-white">
      <Reveal
        immediate
        className="relative z-10 mx-auto flex max-w-2xl flex-col items-center px-4 text-center sm:px-6"
      >
        <Eyebrow onDark>Error 404</Eyebrow>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Page Not Found
        </h1>
        <p className="mt-4 max-w-lg text-base text-white/85 leading-relaxed">
          The requested gCODE HRMS page does not exist or may have moved.
          Explore our platform overview, pricing plans, or schedule a live demo.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button asChild size="lg">
            <Link href="/">
              <ArrowLeftIcon className="size-4" />
              <span>Return Home</span>
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-white/40 bg-transparent text-white hover:border-white hover:bg-white hover:text-[#030359] dark:hover:bg-white dark:hover:text-[#030359]"
          >
            <Link href="/contact">
              <span>Request a Demo</span>
              <ArrowRightIcon className="size-4 text-[#f27c22]" />
            </Link>
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
