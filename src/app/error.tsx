"use client";

import { ArrowLeftIcon, RotateCwIcon } from "lucide-react";
import Link from "next/link";

import { Eyebrow } from "@/components/shared/eyebrow";
import { Reveal } from "@/components/shared/motion";
import { Button } from "@/components/ui/button";

export default function GlobalError({
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <section className="relative flex min-h-[75dvh] items-center bg-institutional-hero pt-28 pb-20 text-white">
      <Reveal
        immediate
        className="relative mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8"
      >
        <Eyebrow onDark className="justify-center">
          Unexpected Error
        </Eyebrow>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
          Something went wrong while loading this view
        </h1>
        <p className="mt-3 text-base text-white/85 leading-relaxed">
          Please try reloading the page or return to the homepage to continue
          exploring gCODE HRMS.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button type="button" size="lg" onClick={() => retry()}>
            <RotateCwIcon className="size-4" />
            <span>Try Again</span>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-white/40 bg-transparent text-white hover:border-white hover:bg-white hover:text-[#030359] dark:hover:bg-white dark:hover:text-[#030359]"
          >
            <Link href="/">
              <ArrowLeftIcon className="size-4" />
              <span>Return to Homepage</span>
            </Link>
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
