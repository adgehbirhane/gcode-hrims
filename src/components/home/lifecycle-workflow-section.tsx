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
  const { openDemoModal } = useDemoModal();

  return (
    <section
      id="lifecycle-workflow"
      aria-label="Employee Lifecycle Workflow from Recruitment to Exit"
      className="bg-surface py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="From hire to retire"
          title="Employee Lifecycle"
          description={`${LIFECYCLE_STAGES.length} connected stages on one employee record, so nothing is re-entered between recruitment and exit.`}
        />

        {/* Sharp-cornered cards with an even gutter */}
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {LIFECYCLE_STAGES.map((stage) => {
            const Icon = LIFECYCLE_ICON_MAP[stage.iconName];
            return (
              <Reveal
                key={stage.id}
                delay={((stage.step - 1) % 3) * 0.08}
                className="flex"
              >
                <article className="group relative flex flex-1 flex-col border border-border bg-card p-6 transition-[border-color,box-shadow] duration-300 hover:border-[#f27c22]/50 hover:shadow-[var(--elevation-3)]">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-[#f27c22] transition-transform duration-300 group-hover:scale-x-100"
                  />
                  <div className="flex items-center gap-3">
                    <span className="flex size-9 shrink-0 items-center justify-center bg-[#030359] text-[#f27c22] dark:bg-[#f27c22]/15">
                      <Icon aria-hidden="true" className="size-4.5" />
                    </span>
                    <h3 className="flex-1 text-base font-bold leading-snug tracking-tight text-[#030359] dark:text-white">
                      {stage.title}
                    </h3>
                    <span
                      aria-hidden="true"
                      className="text-xs font-semibold tabular-nums text-muted-foreground"
                    >
                      {String(stage.step).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="mt-4 text-[13px] leading-relaxed text-muted-foreground lg:min-h-16">
                    {stage.summary}
                  </p>
                  <ul className="mt-4 grid flex-1 grid-cols-2 content-start gap-x-4 gap-y-1.5 border-t border-border pt-4 text-xs leading-snug text-foreground">
                    {stage.items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 size-1 shrink-0 bg-[#f27c22]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 sm:flex-row sm:items-center">
          <p className="text-lg font-semibold text-foreground">
            See every stage running with your own approval rules.
          </p>
          <Button
            type="button"
            size="lg"
            onClick={() => openDemoModal(["Full Platform Walkthrough"])}
          >
            Request a Demo
            <ArrowRightIcon aria-hidden="true" className="size-4" />
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
