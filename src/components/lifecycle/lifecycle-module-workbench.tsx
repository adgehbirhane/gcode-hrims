"use client";

import { CheckIcon } from "lucide-react";

import { Reveal } from "@/components/shared/motion";
import { useT } from "@/i18n/client";
import type { LifecycleStageFeature } from "@/types/hrims";

interface LifecycleModuleWorkbenchProps {
  overview: string;
  workflowSteps: readonly string[];
  capabilities: readonly LifecycleStageFeature[];
  governanceRules: readonly string[];
  rolesAndApprovals: readonly string[];
  outputsAndReports: readonly string[];
  items: readonly string[];
}

export function LifecycleModuleWorkbench({
  overview,
  workflowSteps,
  capabilities,
  governanceRules,
  rolesAndApprovals,
  outputsAndReports,
  items,
}: LifecycleModuleWorkbenchProps) {
  const { t } = useT("lifecycle");

  return (
    <div className="space-y-10">
      {/* Overview + Included Sub-Modules Callout (Matches Blog Key Takeaways) */}
      <Reveal className="rounded-xl border border-brand-secondary/20 bg-surface-container-low p-6 dark:border-blue-300/20">
        <span id="overview" className="block scroll-mt-28" aria-hidden="true" />
        <h2 className="text-xs font-bold uppercase tracking-wider text-brand-ink">
          {t("ui.page.overviewHeading")}
        </h2>
        <p className="mt-3 text-base leading-relaxed text-foreground">
          {overview}
        </p>

        <div className="mt-5 border-t border-border/80 pt-4">
          <h3 className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
            {t("ui.page.subModulesHeading")}
          </h3>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {items.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm text-foreground"
              >
                <CheckIcon
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-brand-primary"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      {/* Editorial Reading Sections */}
      <div className="space-y-8">
        {/* End-to-End Process Flow */}
        <Reveal className="space-y-3">
          <h2
            id="workflow"
            className="scroll-mt-28 text-2xl font-bold tracking-tight text-foreground"
          >
            {t("ui.page.workflowHeading")}
          </h2>
          <ol className="grid gap-3 pt-1 sm:grid-cols-2 lg:grid-cols-4">
            {workflowSteps.map((stepLabel, idx) => (
              <li
                key={stepLabel}
                className="flex items-start gap-2.5 rounded-xl border border-border bg-card p-3.5"
              >
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-secondary font-mono text-[11px] font-bold text-brand-primary tabular-nums dark:bg-brand-primary dark:text-brand-secondary">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                    {t("ui.page.stepLabel", {
                      num: String(idx + 1).padStart(2, "0"),
                    })}
                  </span>
                  <span className="text-sm font-semibold leading-snug text-foreground">
                    {stepLabel}
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>

        {/* Core Capabilities */}
        <Reveal className="space-y-5">
          <h2
            id="capabilities"
            className="scroll-mt-28 text-2xl font-bold tracking-tight text-foreground"
          >
            {t("ui.page.capabilitiesHeading")}
          </h2>
          <div className="space-y-5">
            {capabilities.map((cap, idx) => (
              <div
                key={cap.title}
                className="space-y-1.5 border-l-2 border-brand-primary/70 pl-4"
              >
                <h3 className="text-lg font-bold tracking-tight text-foreground">
                  <span className="mr-2 font-mono text-xs font-bold text-brand-primary tabular-nums">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  {cap.title}
                </h3>
                <p className="text-base leading-relaxed text-muted-foreground">
                  {cap.description}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Institutional Policies & Safeguards */}
        <Reveal className="space-y-3">
          <h2
            id="policies"
            className="scroll-mt-28 text-2xl font-bold tracking-tight text-foreground"
          >
            {t("ui.page.governanceHeading")}
          </h2>
          <ul className="space-y-2.5 pt-1">
            {governanceRules.map((rule) => (
              <li
                key={rule}
                className="flex items-start gap-2.5 text-base leading-relaxed text-muted-foreground"
              >
                <CheckIcon
                  aria-hidden="true"
                  className="mt-1 size-4 shrink-0 text-brand-primary"
                />
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Roles & Approval Gates + Generated Outputs */}
        <Reveal className="grid gap-8 border-t border-border pt-6 sm:grid-cols-2">
          <div className="space-y-3">
            <h2
              id="roles"
              className="scroll-mt-28 text-xl font-bold tracking-tight text-foreground"
            >
              {t("ui.page.rolesHeading")}
            </h2>
            <ul className="space-y-2">
              {rolesAndApprovals.map((role) => (
                <li
                  key={role}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-secondary dark:bg-brand-primary"
                  />
                  <span>{role}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-bold tracking-tight text-foreground">
              {t("ui.page.outputsHeading")}
            </h2>
            <ul className="space-y-2">
              {outputsAndReports.map((output) => (
                <li
                  key={output}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-primary"
                  />
                  <span>{output}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
