"use client";

import { ArrowLeftIcon, RotateCwIcon } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="relative flex min-h-[75dvh] items-center bg-institutional-hero pt-28 pb-20 text-foreground dark:text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-blueprint-grid opacity-75 dark:opacity-50"
      />
      <div className="relative mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-widest text-[#d15f0c] dark:text-[#f27c22]">
          Unexpected Error
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
          Something went wrong while loading this view
        </h1>
        <p className="mt-3 text-base text-muted-foreground leading-relaxed dark:text-blue-100">
          Please try reloading the page or return to the homepage to continue
          exploring gCODE HRIMS.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button type="button" size="lg" onClick={reset}>
            <RotateCwIcon className="size-4" />
            <span>Try Again</span>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-border bg-card/85 text-foreground hover:border-[#030359]/50 hover:bg-card dark:border-white/30 dark:bg-white/5 dark:text-white dark:hover:border-white/60 dark:hover:bg-white/10 dark:hover:text-white"
          >
            <Link href="/">
              <ArrowLeftIcon className="size-4" />
              <span>Return to Homepage</span>
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
