import { Eyebrow } from "@/components/shared/eyebrow";
import { Reveal } from "@/components/shared/motion";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  className?: string;
  onDark?: boolean;
}

/** Editorial section heading: title on the left, lead paragraph on the right. */
export function SectionHeader({
  eyebrow,
  title,
  description,
  className,
  onDark = false,
}: SectionHeaderProps) {
  return (
    <Reveal
      className={cn(
        "grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-8",
        className,
      )}
    >
      <div className="lg:col-span-7">
        <Eyebrow onDark={onDark}>{eyebrow}</Eyebrow>
        <h2
          className={cn(
            "mt-4 max-w-xl text-3xl font-bold tracking-tight text-balance sm:text-[2.6rem] sm:leading-[1.12]",
            onDark ? "text-white" : "text-brand-secondary dark:text-white",
          )}
        >
          {title}
        </h2>
      </div>
      <p
        className={cn(
          "max-w-md text-base leading-relaxed lg:col-span-5 lg:justify-self-end",
          onDark ? "text-white/75" : "text-muted-foreground",
        )}
      >
        {description}
      </p>
    </Reveal>
  );
}
