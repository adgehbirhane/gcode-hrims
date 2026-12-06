import { ArrowRightIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Reveal, StaggerGrid, StaggerItem } from "@/components/shared/motion";
import { Badge } from "@/components/ui/badge";

import { PLATFORM_HIGHLIGHTS } from "@/data/modules";

export function HighlightsSection() {
  return (
    <section id="highlights" className="bg-background py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl space-y-2 text-center">
          <p className="text-[11px] font-bold uppercase tracking-widest text-primary">
            Core Capabilities
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            gCODE HRIMS highlights
          </h2>
          <p className="text-sm text-muted-foreground sm:text-base">
            Engineered for civil service commissions, universities, and
            multi-branch institutions.
          </p>
        </Reveal>

        <StaggerGrid className="mt-10 grid gap-8 md:grid-cols-3">
          {PLATFORM_HIGHLIGHTS.map((item) => (
            <StaggerItem key={item.id} interactive>
              <article className="group flex h-full flex-col justify-between border border-border bg-card shadow-[var(--elevation-1)] transition-all duration-200 hover:border-primary/45 hover:shadow-[var(--elevation-2)]">
                <div>
                  <div className="relative aspect-[3/2] w-full overflow-hidden border-b border-border bg-[#11012b]">
                    <Image
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="space-y-3 p-6">
                    <Badge variant="gold">{item.badge}</Badge>
                    <h3 className="text-xl font-bold tracking-tight text-foreground">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="border-t border-border/60 px-6 py-4">
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                  >
                    <span>{item.ctaLabel}</span>
                    <ArrowRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
