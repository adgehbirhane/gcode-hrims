import Image from "next/image";

import { Reveal } from "@/components/shared/motion";

import { TRUSTED_CUSTOMERS } from "@/data/site";

const MARQUEE_CYCLES = ["c1", "c2", "c3", "c4"] as const;

function MarqueePass({
  passKey,
  ariaHidden = false,
}: {
  passKey: string;
  ariaHidden?: boolean;
}) {
  return (
    <div
      aria-hidden={ariaHidden || undefined}
      className="flex shrink-0 items-center gap-4 pr-4"
    >
      {MARQUEE_CYCLES.flatMap((cycle) =>
        TRUSTED_CUSTOMERS.map((customer) => (
          <div
            key={`${passKey}-${cycle}-${customer.id}`}
            className="flex shrink-0 items-center gap-3.5 border border-border bg-surface-container-low px-4 py-3 shadow-[var(--elevation-1)] transition-colors hover:border-primary/50 hover:bg-card"
          >
            <span className="relative flex size-11 shrink-0 items-center justify-center overflow-hidden border border-border/70 bg-white">
              <Image
                src={customer.logoSrc}
                alt={ariaHidden ? "" : customer.logoAlt}
                fill
                sizes="44px"
                className="object-contain p-1"
              />
            </span>
            <div className="min-w-0">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-primary">
                {customer.category}
              </span>
              <span className="block text-sm font-bold whitespace-nowrap text-foreground">
                {customer.name}
              </span>
            </div>
          </div>
        )),
      )}
    </div>
  );
}

export function TrustStripSection() {
  return (
    <section className="border-y border-border/70 bg-card py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="space-y-2 text-center">
          <p className="text-[11px] font-bold uppercase tracking-widest text-primary">
            Trusted Institutions
          </p>
          <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
            See why institutions trust gCODE Technologies&apos; HRIMS
          </h2>
        </Reveal>

        <Reveal delay={0.12} className="group relative mt-8 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-card to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-card to-transparent"
          />

          <div className="flex w-max items-center animate-hrims-marquee group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]">
            <MarqueePass passKey="pass-a" />
            <MarqueePass passKey="pass-b" ariaHidden />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
