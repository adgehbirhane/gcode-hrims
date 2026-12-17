import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

import { LIFECYCLE_SCREENSHOTS, LIFECYCLE_STAGES } from "@/data/lifecycle";
import amLifecycle from "@/locales/am/lifecycle.json";
import enLifecycle from "@/locales/en/lifecycle.json";
import omLifecycle from "@/locales/om/lifecycle.json";
import tiLifecycle from "@/locales/ti/lifecycle.json";

const LOCALES = {
  en: enLifecycle,
  am: amLifecycle,
  om: omLifecycle,
  ti: tiLifecycle,
} as const;

const REQUIRED_COPY = [
  "overview",
  "workflowSteps",
  "capabilities",
  "governanceRules",
  "rolesAndApprovals",
  "outputsAndReports",
] as const;

describe("lifecycle detail pages", () => {
  it("has existing screenshots for every stage", () => {
    for (const stage of LIFECYCLE_STAGES) {
      const shots = LIFECYCLE_SCREENSHOTS[stage.id] ?? [];
      expect(shots.length, `${stage.id} screenshots`).toBeGreaterThan(0);
      for (const shot of shots) {
        expect(existsSync(join("public", shot.src)), `${shot.src} exists`).toBe(
          true,
        );
      }
    }
  });

  for (const [locale, copy] of Object.entries(LOCALES)) {
    it(`has complete stage copy in ${locale}`, () => {
      const stages = copy.stages as Record<string, Record<string, unknown>>;
      for (const stage of LIFECYCLE_STAGES) {
        for (const key of REQUIRED_COPY) {
          const value = stages[stage.id]?.[key];
          expect(value, `${locale}.${stage.id}.${key}`).toBeTruthy();
        }
      }
    });
  }

  it("keeps UI page labels in sync across locales", () => {
    const keys = (obj: object) => Object.keys(obj).sort();
    const reference = keys(enLifecycle.ui.page);
    for (const [locale, copy] of Object.entries(LOCALES)) {
      expect(keys(copy.ui.page), locale).toEqual(reference);
    }
  });
});
