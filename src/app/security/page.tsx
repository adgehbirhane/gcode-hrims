import {
  CheckCircle2Icon,
  DatabaseIcon,
  FileCheckIcon,
  LockIcon,
  ServerIcon,
} from "lucide-react";
import type { Metadata } from "next";

import { CtaBanner } from "@/components/home/cta-banner";
import { Eyebrow } from "@/components/shared/eyebrow";
import {
  Reveal,
  ScrollSectionBand,
  StaggerGrid,
  StaggerItem,
} from "@/components/shared/motion";
import { PageBanner } from "@/components/shared/page-banner";
import { SectionHeader } from "@/components/shared/section-header";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Security & Data Sovereignty",
  description:
    "Explore how gCODE HRMS protects civil service and enterprise workforce data through on-premise sovereignty, jurisdictional isolation, RBAC, and complete audit logging.",
  path: "/security",
});

const SECURITY_CONTROLS = [
  {
    title: "On-Premise & Sovereign Cloud Control",
    description:
      "Deploy gCODE HRMS inside your own institutional data center or sovereign cloud environment so staff dossiers, biometric templates, and payroll ledgers never leave your jurisdiction.",
    icon: ServerIcon,
  },
  {
    title: "Multi-Tier Jurisdictional Isolation",
    description:
      "Enforce strict organizational scoping across Region, Zone, District, Campus, and Department boundaries so regional officers manage only authorized records.",
    icon: DatabaseIcon,
  },
  {
    title: "Role-Based Access & Approval Gates",
    description:
      "Granular permissions separate HR administration, line supervision, finance verification, and executive oversight across every workflow.",
    icon: LockIcon,
  },
  {
    title: "Immutable Audit Traceability",
    description:
      "Every dossier update, leave approval, disciplinary ruling, and payroll adjustment logs the acting user, timestamp, and reason for inspection readiness.",
    icon: FileCheckIcon,
  },
] as const;

const PROCUREMENT_GUARANTEES = [
  "Encrypted transport (TLS) and strict session/header hardening across web portals",
  "Automated backup scheduling and verified institutional recovery procedures",
  "Structured data export and zero vendor lock-in for employee & payroll archives",
  "Dedicated security calibration for biometric attendance hardware and local networks",
] as const;

export default function SecurityPage() {
  return (
    <>
      <PageBanner
        eyebrow="Security & Sovereignty"
        title="Engineered for Institutional Trust & Data Ownership"
        description="Built from the ground up for civil service commissions, ministries, universities, and multi-branch institutions that require strict governance and full data sovereignty."
      />

      <section className="bg-surface py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Core Architecture"
            title="Governance Built Into Every Layer"
            description="Four controls that keep workforce data scoped, traceable, and under your institution's ownership."
          />

          <StaggerGrid className="mt-12 grid gap-6 sm:grid-cols-2">
            {SECURITY_CONTROLS.map((control) => {
              const Icon = control.icon;
              return (
                <StaggerItem key={control.title} interactive>
                  <Card className="flex h-full flex-col justify-between p-7 transition-colors hover:border-[#030359]/45 dark:hover:border-[#f27c22]/50">
                    <div className="space-y-3.5">
                      <div className="flex size-11 items-center justify-center rounded-lg bg-[#030359]/10 text-[#030359] dark:bg-[#f27c22]/15 dark:text-[#f27c22]">
                        <Icon className="size-5" />
                      </div>
                      <CardTitle>{control.title}</CardTitle>
                      <CardDescription>{control.description}</CardDescription>
                    </div>
                  </Card>
                </StaggerItem>
              );
            })}
          </StaggerGrid>

          <Reveal className="mt-12 rounded-2xl border border-border bg-card p-7 shadow-[var(--elevation-1)] sm:p-9">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl space-y-2">
                <Eyebrow>IT &amp; Audit Readiness</Eyebrow>
                <h3 className="text-2xl font-bold tracking-tight text-foreground">
                  Prepared for Public-Sector Security Reviews
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Our engineering team works alongside your internal IT and
                  audit officers to validate network architecture, access
                  policies, and backup plans prior to go-live.
                </p>
              </div>
              <ul className="grid gap-2.5 sm:grid-cols-2 lg:max-w-xl">
                {PROCUREMENT_GUARANTEES.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-lg border border-border/80 bg-surface-container-low p-3 text-xs font-medium text-foreground"
                  >
                    <CheckCircle2Icon className="mt-0.5 size-4 shrink-0 text-[#f27c22]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <ScrollSectionBand>
        <CtaBanner />
      </ScrollSectionBand>
    </>
  );
}
