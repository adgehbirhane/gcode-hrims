import { cn } from "@/lib/utils";

interface SectionCurveProps {
  className?: string;
  fillClassName?: string;
  flip?: boolean;
}

/**
 * Sweeping organic SVG wave divider mirroring BambooHR's curved section caps.
 */
export function SectionCurve({
  className,
  fillClassName = "fill-card",
  flip = false,
}: SectionCurveProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none w-full overflow-hidden leading-none",
        flip && "rotate-180",
        className,
      )}
    >
      <svg
        viewBox="0 0 1440 110"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="block h-12 w-full sm:h-20 lg:h-28"
      >
        <title>Section divider curve</title>
        <path
          d="M0,110 C420,98 960,52 1440,0 L1440,110 L0,110 Z"
          className={fillClassName}
        />
      </svg>
    </div>
  );
}
