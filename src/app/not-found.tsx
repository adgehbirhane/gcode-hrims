import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[72dvh] items-center overflow-hidden bg-institutional-hero pt-32 pb-20 text-foreground transition-colors duration-300 dark:text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-blueprint-grid opacity-75 dark:opacity-45"
      />
      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center px-4 text-center sm:px-6">
        <Badge variant="gold">Error 404</Badge>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-foreground dark:text-white sm:text-5xl">
          Page Not Found
        </h1>
        <p className="mt-4 max-w-lg text-base text-muted-foreground leading-relaxed dark:text-blue-100">
          The requested gCODE HRIMS page does not exist or may have moved.
          Explore our platform overview, pricing plans, or schedule a live demo.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button asChild variant="secondary" size="lg">
            <Link href="/">
              <ArrowLeftIcon className="size-4" />
              <span>Return Home</span>
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-border bg-card/85 text-foreground hover:border-primary/50 hover:bg-card dark:border-white/30 dark:bg-white/5 dark:text-white dark:hover:border-white/60 dark:hover:bg-white/10"
          >
            <Link href="/contact">
              <span>Get a Free Demo</span>
              <ArrowRightIcon className="size-4 text-secondary" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
