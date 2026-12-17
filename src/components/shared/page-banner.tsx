import type * as React from "react";

import { Eyebrow } from "@/components/shared/eyebrow";
import { Reveal } from "@/components/shared/motion";

interface PageBannerProps {
  eyebrow: React.ReactNode;
  title: string;
  description: string;
}

export function PageBanner({ eyebrow, title, description }: PageBannerProps) {
  return (
    <section className="bg-brand-secondary pt-36 pb-16 text-white lg:pt-44 lg:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal
          immediate
          y={14}
          className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8"
        >
          <div className="lg:col-span-7">
            <Eyebrow onDark>{eyebrow}</Eyebrow>
            <h1 className="mt-5 text-3xl font-bold tracking-tight text-balance text-white sm:text-5xl sm:leading-[1.1]">
              {title}
            </h1>
          </div>
          <p className="text-base leading-relaxed text-white/80 lg:col-span-5 lg:text-lg">
            {description}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
