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
        "-my-px pointer-events-none w-full overflow-hidden leading-none",
        flip && "rotate-180",
        className,
      )}
    >
      <svg
        viewBox="0 0 1440 110"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="block h-12 w-full scale-y-[1.02] sm:h-20 lg:h-28"
      >
        <title>Section divider curve</title>
        <path
          d="M-2,112 C420,98 960,52 1442,0 L1442,112 L-2,112 Z"
          className={fillClassName}
        />
      </svg>
    </div>
  );
}
