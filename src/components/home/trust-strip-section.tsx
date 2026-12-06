import { Building2Icon } from "lucide-react";

import { Reveal } from "@/components/shared/motion";

import { TRUST_SECTORS } from "@/data/site";

export function TrustStripSection() {
  return (
    <section className="border-y border-border/70 bg-card py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="space-y-2 text-center">
          <p className="text-[11px] font-bold uppercase tracking-widest text-primary">
            Public &amp; Institutional Adoption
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
            <div className="flex shrink-0 items-center gap-4 pr-4">
              {TRUST_SECTORS.map((sector) => (
                <div
                  key={`pass-a-${sector}`}
                  className="flex shrink-0 items-center gap-3 border border-border bg-surface-container-low px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary/50 hover:bg-card"
                >
                  <span className="flex size-7 items-center justify-center bg-primary/10 text-primary">
                    <Building2Icon className="size-4" aria-hidden="true" />
                  </span>
                  <span>{sector}</span>
                </div>
              ))}
            </div>
            <div
              aria-hidden="true"
              className="flex shrink-0 items-center gap-4 pr-4"
            >
              {TRUST_SECTORS.map((sector) => (
                <div
                  key={`pass-b-${sector}`}
                  className="flex shrink-0 items-center gap-3 border border-border bg-surface-container-low px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary/50 hover:bg-card"
                >
                  <span className="flex size-7 items-center justify-center bg-primary/10 text-primary">
                    <Building2Icon className="size-4" aria-hidden="true" />
                  </span>
                  <span>{sector}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
