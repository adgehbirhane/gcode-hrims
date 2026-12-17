"use client";

import {
  ArchiveIcon,
  ArrowLeftRightIcon,
  ArrowRightIcon,
  BanknoteIcon,
  CalendarCheckIcon,
  ClipboardCheckIcon,
  DoorOpenIcon,
  IdCardIcon,
  type LucideIcon,
  MessageSquareWarningIcon,
  ScaleIcon,
  ScanFaceIcon,
  TrendingUpIcon,
  UserPlusIcon,
  UsersRoundIcon,
  WalletIcon,
} from "lucide-react";

import { useDemoModal } from "@/components/shared/demo-modal-provider";
import { Reveal } from "@/components/shared/motion";
import { SectionHeader } from "@/components/shared/section-header";
import { Button } from "@/components/ui/button";

import { LIFECYCLE_STAGES } from "@/data/lifecycle";
import { useT } from "@/i18n/client";
import type { LifecycleIconName } from "@/types/hrims";

const LIFECYCLE_ICON_MAP: Record<LifecycleIconName, LucideIcon> = {
  UserPlus: UserPlusIcon,
  IdCard: IdCardIcon,
  ScanFace: ScanFaceIcon,
  CalendarCheck: CalendarCheckIcon,
  TrendingUp: TrendingUpIcon,
  ArrowLeftRight: ArrowLeftRightIcon,
  UsersRound: UsersRoundIcon,
  Banknote: BanknoteIcon,
  MessageSquareWarning: MessageSquareWarningIcon,
  Scale: ScaleIcon,
  Wallet: WalletIcon,
  ClipboardCheck: ClipboardCheckIcon,
  DoorOpen: DoorOpenIcon,
  Archive: ArchiveIcon,
};

export function LifecycleWorkflowSection() {
  const { t } = useT("home");
  const { openDemoModal } = useDemoModal();

  return (
    <section
      id="lifecycle-workflow"
      aria-label={t("lifecycle.ariaLabel")}
      className="bg-surface py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t("lifecycle.eyebrow")}
          title={t("lifecycle.title")}
          description={t("lifecycle.description", {
            count: LIFECYCLE_STAGES.length,
          })}
        />

        {/* Sharp-cornered cards with an even gutter */}
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {LIFECYCLE_STAGES.map((stage) => {
            const Icon = LIFECYCLE_ICON_MAP[stage.iconName];
            const items = t(`lifecycle.stages.${stage.id}.items`, {
              returnObjects: true,
            }) as string[];
            return (
              <Reveal
                key={stage.id}
                delay={((stage.step - 1) % 3) * 0.08}
                className="flex"
              >
                <article className="group relative flex flex-1 flex-col border border-border bg-card p-6 transition-[border-color,box-shadow] duration-300 hover:border-brand-primary/50 hover:shadow-[var(--elevation-3)]">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-brand-primary transition-transform duration-300 group-hover:scale-x-100"
                  />
                  <div className="flex items-center gap-3">
                    <span className="flex size-9 shrink-0 items-center justify-center bg-brand-secondary text-brand-primary dark:bg-brand-primary/15">
                      <Icon aria-hidden="true" className="size-4.5" />
                    </span>
                    <h3 className="flex-1 text-base font-bold leading-snug tracking-tight text-brand-secondary dark:text-white">
                      {t(`lifecycle.stages.${stage.id}.title`)}
                    </h3>
                    <span
                      aria-hidden="true"
                      className="text-xs font-semibold tabular-nums text-muted-foreground"
                    >
                      {String(stage.step).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="mt-4 text-[13px] leading-relaxed text-muted-foreground lg:min-h-16">
                    {t(`lifecycle.stages.${stage.id}.summary`)}
                  </p>
                  <ul className="mt-4 grid flex-1 grid-cols-2 content-start gap-x-4 gap-y-1.5 border-t border-border pt-4 text-xs leading-snug text-foreground">
                    {(Array.isArray(items) ? items : stage.items).map(
                      (item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-1.5 size-1 shrink-0 bg-brand-primary"
                          />
                          <span>{item}</span>
                        </li>
                      ),
                    )}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 sm:flex-row sm:items-center">
          <p className="text-lg font-semibold text-foreground">
            {t("lifecycle.footerPrompt")}
          </p>
          <Button
            type="button"
            size="lg"
            onClick={() =>
              openDemoModal([t("capabilities.walkthroughInterest")])
            }
          >
            {t("lifecycle.ctaLabel")}
            <ArrowRightIcon aria-hidden="true" className="size-4" />
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
