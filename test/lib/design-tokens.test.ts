import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const ROOTS = ["src/components", "src/app/[lng]"];
const BRAND_HEX = /#(f27c22|030359)\b/i;

function collect(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return collect(path);
    return path.endsWith(".tsx") ? [path] : [];
  });
}

describe("design tokens", () => {
  it("never hard-codes brand hex colors in components or pages", () => {
    const offenders = ROOTS.flatMap(collect).filter((file) =>
      BRAND_HEX.test(readFileSync(file, "utf8")),
    );

    // Use brand-primary / brand-secondary / brand-ink / brand-accent (see globals.css).
    expect(offenders).toEqual([]);
  });
});
