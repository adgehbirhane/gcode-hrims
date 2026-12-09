import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";

interface BrandMarkProps {
  className?: string;
  showTagline?: boolean;
  inverted?: boolean;
}

export function BrandMark({
  className,
  showTagline = false,
  inverted = false,
}: BrandMarkProps) {
  return (
    <Link
      href="/"
      className={cn(
        "inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap group",
        className,
      )}
    >
      <div className="relative flex shrink-0 items-center transition-transform duration-200 group-hover:scale-[1.02]">
        {inverted ? (
          <Image
            src="/logo-light.png"
            alt="gCODE HRIMS"
            width={136}
            height={68}
            className="h-9 w-auto object-contain sm:h-10"
            priority
          />
        ) : (
          <>
            <Image
              src="/logo.png"
              alt="gCODE HRIMS"
              width={136}
              height={68}
              className="h-9 w-auto object-contain dark:hidden sm:h-10"
              priority
            />
            <Image
              src="/logo-light.png"
              alt="gCODE HRIMS"
              width={136}
              height={68}
              className="hidden h-9 w-auto object-contain dark:block sm:h-10"
              priority
            />
          </>
        )}
      </div>

      {showTagline ? (
        <div className="flex flex-col leading-none">
          <span
            className={cn(
              "text-xs font-semibold tracking-widest transition-colors duration-200",
              inverted ? "text-white" : "text-foreground",
            )}
          >
            gCODE{" "}
            <span
              className={
                inverted
                  ? "text-[#f27c22]"
                  : "text-[#d15f0c] dark:text-[#f27c22]"
              }
            >
              HRIMS
            </span>
          </span>
          <span
            className={cn(
              "mt-1 text-[10px] font-medium tracking-wider uppercase transition-colors duration-200",
              inverted ? "text-blue-200" : "text-muted-foreground",
            )}
          >
            Human Resource Information Management System
          </span>
        </div>
      ) : null}
    </Link>
  );
}
