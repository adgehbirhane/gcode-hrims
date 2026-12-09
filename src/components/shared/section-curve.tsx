import { cn } from "@/lib/utils";

interface SectionCurveProps {
  className?: string;
  fillClassName?: string;
  flip?: boolean;
}

/**
 * Sweeping organic SVG wave divider between page sections.
 * Draws dedicated top (`flip=true`) and bottom (`flip=false`) paths with slight
 * vertical bleed instead of CSS rotate-180 so fractional DPI scaling never
 * exposes a 1px horizontal seam along section boundaries.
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
        "-my-[2px] pointer-events-none relative w-full overflow-hidden leading-none",
        className,
      )}
    >
      <svg
        viewBox="0 0 1440 110"
        preserveAspectRatio="none"
        shapeRendering="geometricPrecision"
        aria-hidden="true"
        className="block h-12 w-full sm:h-20 lg:h-28"
      >
        <title>Section divider curve</title>
        <path
          d={
            flip
              ? "M-4,-4 L1444,-4 L1444,2 C1020,12 480,58 -4,112 Z"
              : "M-4,114 C420,98 960,52 1444,-2 L1444,114 L-4,114 Z"
          }
          className={fillClassName}
        />
      </svg>
    </div>
  );
}
