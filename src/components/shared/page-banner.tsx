import { Reveal } from "@/components/shared/motion";
import { Badge } from "@/components/ui/badge";

interface PageBannerProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function PageBanner({ eyebrow, title, description }: PageBannerProps) {
  return (
    <section className="relative overflow-hidden bg-institutional-hero pt-28 pb-16 text-white sm:pt-32 lg:pt-36 lg:pb-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-blueprint-grid opacity-50"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal immediate y={14} className="max-w-3xl space-y-4">
          <Badge variant="gold">{eyebrow}</Badge>
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
            {title}
          </h1>
          <p className="text-base text-blue-100 leading-relaxed sm:text-lg">
            {description}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
