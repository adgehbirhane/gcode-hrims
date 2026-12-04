import { ArrowRightIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Reveal, StaggerGrid, StaggerItem } from "@/components/shared/motion";

import { PLATFORM_HIGHLIGHTS } from "@/data/features";

export function HighlightsSection() {
  return (
    <section id="highlights" className="bg-background py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            GCode HRIMS highlights
          </h2>
        </Reveal>

        <StaggerGrid className="mt-10 grid gap-8 md:grid-cols-3">
          {PLATFORM_HIGHLIGHTS.map((item) => (
            <StaggerItem key={item.id} interactive>
              <article className="group flex h-full flex-col justify-between border border-border bg-card shadow-[var(--elevation-1)] transition-all duration-200 hover:border-primary/40 hover:shadow-[var(--elevation-2)]">
                <div>
                  <div className="relative aspect-[3/2] w-full overflow-hidden border-b border-border bg-surface-container">
                    <Image
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="p-6 space-y-2">
                    <h3 className="text-xl font-bold tracking-tight text-foreground">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6">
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
