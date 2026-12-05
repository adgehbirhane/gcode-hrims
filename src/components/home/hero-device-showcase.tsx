"use client";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  AwardIcon,
  BanknoteIcon,
  BellIcon,
  BriefcaseIcon,
  Building2Icon,
  CalendarCheckIcon,
  ChartNoAxesCombinedIcon,
  CheckCircle2Icon,
  ClipboardCheckIcon,
  ClockIcon,
  EyeIcon,
  FileTextIcon,
  GlobeIcon,
  InboxIcon,
  LandmarkIcon,
  LayoutDashboardIcon,
  MenuIcon,
  NetworkIcon,
  ScanFaceIcon,
  SearchIcon,
  ShieldCheckIcon,
  UsersIcon,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { EASE_ORGANIC } from "@/components/shared/motion";
import { Button } from "@/components/ui/button";

import { cn } from "@/lib/utils";

export type WorkbenchTabId =
  | "workforce"
  | "attendance"
  | "approvals"
  | "payroll";

export interface WorkbenchTab {
  id: WorkbenchTabId;
  label: string;
  shortLabel: string;
  breadcrumb: string;
  icon: typeof UsersIcon;
  eyebrow: string;
  title: string;
}

export const WORKBENCH_TABS: WorkbenchTab[] = [
  {
    id: "workforce",
    label: "Workforce & Org",
    shortLabel: "Workforce",
    breadcrumb: "Dashboard / Employee Overview",
    icon: UsersIcon,
    eyebrow: "Unified Staff Registry",
    title: "Ministry & Regional Establishment Overview",
  },
  {
    id: "attendance",
    label: "Biometric Time",
    shortLabel: "Attendance",
    breadcrumb: "Dashboard / Attendance Overview",
    icon: ScanFaceIcon,
    eyebrow: "Live Presence Sync",
    title: "Gate & Shift Attendance Monitor",
  },
  {
    id: "approvals",
    label: "Approvals Desk",
    shortLabel: "Request Desk",
    breadcrumb: "Dashboard / Requests Overview",
    icon: ClipboardCheckIcon,
    eyebrow: "Paperless Workflows",
    title: "Multi-Level Request Queue",
  },
  {
    id: "payroll",
    label: "Payroll & Tax",
    shortLabel: "Payroll",
    breadcrumb: "Dashboard / Payroll Overview",
    icon: LandmarkIcon,
    eyebrow: "HR-to-Finance Bridge",
    title: "Monthly Salary & Statutory Run",
  },
];

interface HeroDeviceShowcaseProps {
  activeTab: WorkbenchTabId;
  onTabChange: (tab: WorkbenchTabId) => void;
}

const SIDEBAR_MODULES: {
  id?: WorkbenchTabId;
  label: string;
  icon: typeof UsersIcon;
}[] = [
  { id: "workforce", label: "Dashboard", icon: LayoutDashboardIcon },
  { label: "Employee Mgmt", icon: UsersIcon },
  { label: "Org Structure", icon: NetworkIcon },
  { id: "attendance", label: "Attendance", icon: CalendarCheckIcon },
  { id: "approvals", label: "Request Desk", icon: InboxIcon },
  { id: "payroll", label: "Payroll", icon: BanknoteIcon },
  { label: "Recruitment", icon: BriefcaseIcon },
  { label: "Performance", icon: AwardIcon },
  { label: "Reports", icon: ChartNoAxesCombinedIcon },
];

const ATTENDANCE_BARS = [
  { day: "Mon", pct: 95 },
  { day: "Tue", pct: 97 },
  { day: "Wed", pct: 94 },
  { day: "Thu", pct: 96 },
  { day: "Fri", pct: 92 },
];

export function HeroDeviceShowcase({
  activeTab,
  onTabChange,
}: HeroDeviceShowcaseProps) {
  const shouldReduceMotion = useReducedMotion();
  const [viewScreenshot, setViewScreenshot] = useState(false);
  const [localeLabel, setLocaleLabel] = useState<"EN" | "አማ">("EN");
  const [shiftMode, setShiftMode] = useState<"day" | "evening">("day");
  const [leaveApproved, setLeaveApproved] = useState(false);
  const [payrollVerified, setPayrollVerified] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { stiffness: 120, damping: 20, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const laptopX = useTransform(smoothX, [-1, 1], [-5, 5]);
  const laptopY = useTransform(smoothY, [-1, 1], [-3, 3]);
  const tabletX = useTransform(smoothX, [-1, 1], [-11, 11]);
  const tabletY = useTransform(smoothY, [-1, 1], [-6, 6]);
  const phoneX = useTransform(smoothX, [-1, 1], [12, -12]);
  const phoneY = useTransform(smoothY, [-1, 1], [-7, 7]);

  const currentTab =
    WORKBENCH_TABS.find((t) => t.id === activeTab) ?? WORKBENCH_TABS[0];

  useEffect(() => {
    const el = stageRef.current;
    if (!el || shouldReduceMotion) return;

    function handleMove(e: globalThis.MouseEvent) {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const normX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const normY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      mouseX.set(normX);
      mouseY.set(normY);
    }

    function handleLeave() {
      mouseX.set(0);
      mouseY.set(0);
    }

    el.addEventListener("mousemove", handleMove);
    el.addEventListener("mouseleave", handleLeave);
    return () => {
      el.removeEventListener("mousemove", handleMove);
      el.removeEventListener("mouseleave", handleLeave);
    };
  }, [mouseX, mouseY, shouldReduceMotion]);

  return (
    <div
      ref={stageRef}
      className="relative mx-auto w-full max-w-[780px] select-none pt-2 pb-4 sm:pb-10 lg:pb-12"
    >
      {/* Flowing SVG technical contour lines behind multi-device composition */}
      <svg
        aria-hidden="true"
        viewBox="0 0 680 460"
        fill="none"
        className="pointer-events-none absolute -top-8 -right-8 -left-12 h-[118%] w-[118%] opacity-35"
      >
        <motion.path
          d="M-40 310C80 260 150 380 290 340C430 300 500 120 710 150"
          stroke="currentColor"
          strokeWidth="1.2"
          className="text-secondary"
          initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease: EASE_ORGANIC }}
        />
        <motion.path
          d="M-30 345C110 295 190 405 335 355C480 305 530 150 720 185"
          stroke="currentColor"
          strokeWidth="1"
          className="text-blue-200"
          initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.75 }}
          transition={{ duration: 1.6, delay: 0.15, ease: EASE_ORGANIC }}
        />
        <motion.path
          d="M-20 380C140 330 230 430 380 370C530 310 560 180 730 220"
          stroke="currentColor"
          strokeWidth="0.9"
          className="text-blue-300"
          initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.55 }}
          transition={{ duration: 1.8, delay: 0.25, ease: EASE_ORGANIC }}
        />
      </svg>

      {/* ================================================================= */}
      {/* 1. CENTER-BACK HERO LAPTOP: Exact cs_hrm_client Shell & Dashboard  */}
      {/* ================================================================= */}
      <motion.div
        initial={
          shouldReduceMotion ? false : { opacity: 0, y: 26, scale: 0.96 }
        }
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55, delay: 0.08, ease: EASE_ORGANIC }}
        style={shouldReduceMotion ? undefined : { x: laptopX, y: laptopY }}
        className="relative z-10 w-full sm:ml-[9%] sm:w-[82%]"
      >
        <div className="border-[6px] border-slate-900 bg-slate-900 shadow-[0_28px_70px_-15px_rgba(6,19,34,0.65)] sm:border-[10px]">
          {/* Camera notch */}
          <div className="mx-auto mb-1 flex h-2 w-14 items-center justify-center bg-slate-950">
            <span className="size-1 bg-blue-400/70" />
          </div>

          <div className="overflow-hidden bg-surface-container-low text-foreground">
            {viewScreenshot ? (
              <div>
                {/* Minimal bar above full UI view screenshot */}
                <div className="flex items-center justify-between border-b border-border bg-card px-3 py-1.5">
                  <span className="text-[11px] font-bold text-primary">
                    GCode HRIMS · Production Workspace Preview
                  </span>
                  <button
                    type="button"
                    onClick={() => setViewScreenshot(false)}
                    className="inline-flex items-center gap-1 border border-border bg-surface-container-low px-2 py-0.5 text-[10px] font-semibold text-foreground hover:border-primary hover:text-primary"
                  >
                    <EyeIcon className="size-3" />
                    <span>Interactive Mode</span>
                  </button>
                </div>
                <div className="relative aspect-[16/10] w-full bg-surface-container-low">
                  <Image
                    src="/images/hero-hrims.jpg"
                    alt="GCode HRIMS unified human resource, attendance, and payroll dashboard"
                    fill
                    priority
                    className="object-cover object-top"
                  />
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-12">
                {/* LEFT SIDEBAR: Mirrors cs_hrm_client AppSidebar + UserLevelBadge */}
                <aside className="hidden flex-col justify-between border-r border-border bg-card sm:col-span-3 sm:flex">
                  <div>
                    {/* Brand Wordmark header matching Logo component */}
                    <div className="flex items-center gap-1.5 border-b border-border px-2 py-1.5">
                      <span className="flex shrink-0 items-center justify-center bg-white px-1 py-0.5">
                        <Image
                          src="/logo.png"
                          alt="GCode Technologies"
                          width={44}
                          height={14}
                          className="h-3.5 w-auto object-contain"
                        />
                      </span>
                      <span className="truncate text-[10px] font-bold tracking-wide">
                        <span className="text-primary">HRIMS</span>
                      </span>
                    </div>

                    {/* Sidebar Navigation Search box matching AppSidebar */}
                    <div className="border-b border-border px-2 py-1.5">
                      <div className="flex items-center gap-1.5 border border-border bg-surface-container-low px-2 py-1 text-[9px] text-muted-foreground">
                        <SearchIcon className="size-2.5 shrink-0" />
                        <span className="truncate">Search navigation...</span>
                      </div>
                    </div>

                    {/* Sharp nav items matching AppSidebar */}
                    <ul className="space-y-0.5 p-1.5">
                      {SIDEBAR_MODULES.map((mod) => {
                        const ModIcon = mod.icon;
                        const isActive = mod.id === activeTab;
                        return (
                          <li key={mod.label}>
                            <button
                              type="button"
                              onClick={() => mod.id && onTabChange(mod.id)}
                              className={cn(
                                "flex w-full items-center gap-1.5 px-2 py-1 text-left text-[10px] transition-colors",
                                isActive
                                  ? "bg-primary font-medium text-primary-foreground"
                                  : "text-muted-foreground hover:bg-secondary/15 hover:text-foreground",
                              )}
                            >
                              <ModIcon className="size-3 shrink-0" />
                              <span className="truncate">{mod.label}</span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  {/* Sidebar Footer: Mirrors UserLevelBadge */}
                  <div className="border-t border-border p-2">
                    <div className="flex items-center gap-2">
                      <div className="flex size-6 shrink-0 items-center justify-center border border-outline bg-transparent text-foreground">
                        <LandmarkIcon className="size-3" />
                      </div>
                      <div className="min-w-0 leading-tight">
                        <p className="truncate text-[10px] font-semibold text-foreground">
                          HQ / Ministry
                        </p>
                        <p className="truncate text-[8px] text-muted-foreground">
                          Access Scope
                        </p>
                      </div>
                    </div>
                  </div>
                </aside>

                {/* MAIN WORKSPACE: MainHeader + Underline Tabs + KPI/Chart Grid */}
                <div className="col-span-12 flex flex-col sm:col-span-9">
                  {/* MainHeader matching cs_hrm_client crisp white h-14 bar */}
                  <div className="flex items-center justify-between border-b border-border bg-card px-2.5 py-1.5">
                    <div className="min-w-0">
                      <p className="truncate text-[10px] font-medium text-muted-foreground">
                        {currentTab.breadcrumb}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setViewScreenshot(true)}
                        className="inline-flex items-center gap-1 border border-border bg-surface-container-low px-1.5 py-0.5 text-[9px] font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
                      >
                        <EyeIcon className="size-2.5" />
                        <span>Full UI View</span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setLocaleLabel((l) => (l === "EN" ? "አማ" : "EN"))
                        }
                        aria-label="Toggle preview language"
                        className="inline-flex items-center gap-0.5 border border-border px-1.5 py-0.5 text-[9px] font-bold text-primary hover:bg-surface-container-low"
                      >
                        <GlobeIcon className="size-2.5" />
                        <span>{localeLabel}</span>
                      </button>

                      <span className="relative hidden p-1 text-muted-foreground sm:inline-flex">
                        <BellIcon className="size-3" />
                        <span className="absolute top-0.5 right-0.5 size-1.5 rounded-full bg-destructive" />
                      </span>

                      {/* HeaderUser full-height divider + avatar */}
                      <div className="flex items-center gap-1.5 border-l border-border pl-2">
                        <span className="flex size-5 items-center justify-center rounded-full bg-primary text-[8px] font-bold text-primary-foreground">
                          ST
                        </span>
                        <div className="hidden leading-none md:block">
                          <p className="text-[9px] font-semibold text-foreground">
                            Selamawit T.
                          </p>
                          <p className="text-[8px] text-muted-foreground">
                            HR Director
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Underline Tab Bar mirroring dashboard-tab-bar in cs_hrm_client */}
                  <div className="p-2.5 sm:p-3">
                    <div
                      role="tablist"
                      aria-label="Interactive HRIMS preview"
                      className="grid grid-cols-2 border border-border bg-card px-1.5 pt-1 sm:grid-cols-4"
                    >
                      {WORKBENCH_TABS.map((tab) => {
                        const Icon = tab.icon;
                        const isActive = activeTab === tab.id;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            onClick={() => onTabChange(tab.id)}
                            className={cn(
                              "relative flex items-center justify-center gap-1 border-b-2 px-1.5 py-1.5 text-[10px] font-semibold transition-colors",
                              isActive
                                ? "border-primary text-primary"
                                : "border-transparent text-muted-foreground hover:text-foreground",
                            )}
                          >
                            <Icon className="size-3 shrink-0" />
                            <span className="truncate">{tab.label}</span>
                            {isActive ? (
                              <motion.span
                                layoutId="hero-workbench-tab"
                                transition={{
                                  duration: 0.2,
                                  ease: EASE_ORGANIC,
                                }}
                                className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-primary"
                              />
                            ) : null}
                          </button>
                        );
                      })}
                    </div>

                    {/* Active Dashboard View: KpiCards + ChartCards */}
                    <div className="mt-2.5">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={activeTab}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.16, ease: EASE_ORGANIC }}
                          className="space-y-2.5"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                              <p className="text-[9px] font-bold uppercase tracking-wider text-primary">
                                {currentTab.eyebrow}
                              </p>
                              <h2 className="text-xs font-bold text-foreground sm:text-sm">
                                {currentTab.title}
                              </h2>
                            </div>
                            <span className="border border-border bg-card px-2 py-0.5 text-[9px] font-semibold text-muted-foreground">
                              {localeLabel === "አማ"
                                ? "የ2018 ዓ.ም · Dual Cal"
                                : "FY 2018 E.C. · Dual Cal"}
                            </span>
                          </div>

                          {activeTab === "workforce" ? (
                            <div className="space-y-2">
                              {/* KpiGrid mirroring kpi-card.tsx */}
                              <div className="grid grid-cols-3 gap-2">
                                <div className="border border-border bg-card p-2.5">
                                  <div className="flex items-start justify-between">
                                    <p className="text-[9px] font-medium text-muted-foreground">
                                      Active Employees
                                    </p>
                                    <UsersIcon className="size-3 text-muted-foreground" />
                                  </div>
                                  <p className="mt-1 text-base font-semibold tabular-nums text-foreground">
                                    2,480
                                  </p>
                                  <div className="mt-1.5 h-1 w-full bg-muted">
                                    <div className="h-full w-[94%] bg-primary" />
                                  </div>
                                </div>
                                <div className="border border-border bg-card p-2.5">
                                  <div className="flex items-start justify-between">
                                    <p className="text-[9px] font-medium text-muted-foreground">
                                      Directorates
                                    </p>
                                    <Building2Icon className="size-3 text-muted-foreground" />
                                  </div>
                                  <p className="mt-1 text-base font-semibold tabular-nums text-foreground">
                                    24
                                  </p>
                                  <div className="mt-1.5 h-1 w-full bg-muted">
                                    <div className="h-full w-[78%] bg-secondary" />
                                  </div>
                                </div>
                                <div className="border border-border bg-card p-2.5">
                                  <div className="flex items-start justify-between">
                                    <p className="text-[9px] font-medium text-muted-foreground">
                                      ID Cards Issued
                                    </p>
                                    <ShieldCheckIcon className="size-3 text-muted-foreground" />
                                  </div>
                                  <p className="mt-1 text-base font-semibold tabular-nums text-foreground">
                                    100%
                                  </p>
                                  <div className="mt-1.5 h-1 w-full bg-muted">
                                    <div className="h-full w-full bg-primary" />
                                  </div>
                                </div>
                              </div>

                              {/* ChartCard BarList mirroring employee-overview.tsx */}
                              <div className="border border-border bg-card p-2.5 text-[10px]">
                                <p className="mb-1.5 font-semibold text-foreground">
                                  Workforce Distribution by Sector
                                </p>
                                <div className="space-y-1.5">
                                  <div className="flex items-center justify-between text-[9px]">
                                    <span>HQ &amp; Federal Directorates</span>
                                    <span className="font-semibold tabular-nums text-primary">
                                      1,120 (45.2%)
                                    </span>
                                  </div>
                                  <div className="h-1.5 w-full bg-muted">
                                    <div className="h-full w-[78%] bg-primary" />
                                  </div>
                                  <div className="flex items-center justify-between pt-0.5 text-[9px]">
                                    <span>Regional &amp; Zonal Bureaus</span>
                                    <span className="font-semibold tabular-nums text-foreground">
                                      1,360 (54.8%)
                                    </span>
                                  </div>
                                  <div className="h-1.5 w-full bg-muted">
                                    <div className="h-full w-[88%] bg-secondary" />
                                  </div>
                                </div>
                              </div>
                            </div>
                          ) : null}

                          {activeTab === "attendance" ? (
                            <div className="space-y-2">
                              <div className="flex items-center justify-between border border-border bg-card p-2">
                                <span className="text-[10px] font-semibold text-foreground">
                                  Biometric Gate Shift
                                </span>
                                <div className="flex gap-1">
                                  <button
                                    type="button"
                                    onClick={() => setShiftMode("day")}
                                    className={cn(
                                      "border px-2 py-0.5 text-[9px] font-semibold transition-colors",
                                      shiftMode === "day"
                                        ? "border-primary bg-primary text-primary-foreground"
                                        : "border-border bg-surface-container-low text-muted-foreground",
                                    )}
                                  >
                                    Day Shift
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setShiftMode("evening")}
                                    className={cn(
                                      "border px-2 py-0.5 text-[9px] font-semibold transition-colors",
                                      shiftMode === "evening"
                                        ? "border-primary bg-primary text-primary-foreground"
                                        : "border-border bg-surface-container-low text-muted-foreground",
                                    )}
                                  >
                                    Evening Shift
                                  </button>
                                </div>
                              </div>

                              <div className="grid grid-cols-3 gap-2">
                                <div className="border border-border bg-card p-2">
                                  <p className="text-[9px] text-muted-foreground">
                                    Attendance Rate
                                  </p>
                                  <p className="mt-0.5 text-base font-semibold tabular-nums text-primary">
                                    {shiftMode === "day" ? "96.4%" : "94.8%"}
                                  </p>
                                </div>
                                <div className="border border-border bg-card p-2">
                                  <p className="text-[9px] text-muted-foreground">
                                    Checked In
                                  </p>
                                  <p className="mt-0.5 text-base font-semibold tabular-nums text-foreground">
                                    {shiftMode === "day" ? "1,842" : "514"}
                                  </p>
                                </div>
                                <div className="border border-border bg-card p-2">
                                  <p className="text-[9px] text-muted-foreground">
                                    Gate Sync
                                  </p>
                                  <p className="mt-0.5 text-base font-semibold text-success">
                                    Online
                                  </p>
                                </div>
                              </div>

                              {/* Mini bar chart matching attendance-overview.tsx */}
                              <div className="border border-border bg-card p-2">
                                <p className="mb-1.5 text-[9px] font-semibold text-foreground">
                                  Weekly Gate Punch Trend
                                </p>
                                <div className="grid grid-cols-5 items-end gap-2 h-10">
                                  {ATTENDANCE_BARS.map((bar) => (
                                    <div
                                      key={bar.day}
                                      className="flex flex-col items-center gap-0.5"
                                    >
                                      <div className="w-full bg-muted h-6 flex items-end">
                                        <div
                                          style={{ height: `${bar.pct}%` }}
                                          className="w-full bg-primary"
                                        />
                                      </div>
                                      <span className="text-[8px] text-muted-foreground">
                                        {bar.day}
                                      </span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>
                          ) : null}

                          {activeTab === "approvals" ? (
                            <div className="space-y-2">
                              <div className="flex flex-wrap items-center justify-between gap-2 border border-border bg-card p-2.5">
                                <div>
                                  <p className="text-[10px] font-bold text-foreground">
                                    Dawit Bekele — Annual Leave (10 Working
                                    Days)
                                  </p>
                                  <p className="mt-0.5 text-[9px] text-muted-foreground">
                                    Request Desk · Balance verified &amp; Dept
                                    Head signed
                                  </p>
                                </div>
                                <Button
                                  type="button"
                                  size="sm"
                                  className="h-7 px-2.5 text-[10px]"
                                  variant={
                                    leaveApproved ? "secondary" : "default"
                                  }
                                  onClick={() =>
                                    setLeaveApproved((prev) => !prev)
                                  }
                                >
                                  {leaveApproved
                                    ? "Approved & Synced ✓"
                                    : "Approve Request"}
                                </Button>
                              </div>

                              <div className="grid grid-cols-3 gap-2 text-[9px]">
                                <div className="border border-border bg-card p-2">
                                  <p className="font-bold text-success">
                                    1. Submitted
                                  </p>
                                  <p className="mt-0.5 text-muted-foreground">
                                    Civil rules validated
                                  </p>
                                </div>
                                <div className="border border-border bg-card p-2">
                                  <p className="font-bold text-success">
                                    2. Dept Head
                                  </p>
                                  <p className="mt-0.5 text-muted-foreground">
                                    Delegation cleared
                                  </p>
                                </div>
                                <div className="border border-border bg-card p-2">
                                  <p
                                    className={cn(
                                      "font-bold",
                                      leaveApproved
                                        ? "text-success"
                                        : "text-primary",
                                    )}
                                  >
                                    3. HR Finalize
                                  </p>
                                  <p className="mt-0.5 text-muted-foreground">
                                    {leaveApproved
                                      ? "Synced to payroll"
                                      : "Awaiting confirmation"}
                                  </p>
                                </div>
                              </div>
                            </div>
                          ) : null}

                          {activeTab === "payroll" ? (
                            <div className="space-y-2">
                              <div className="flex flex-wrap items-center justify-between gap-2 border border-border bg-card p-2.5">
                                <div>
                                  <p className="text-[10px] font-bold text-foreground">
                                    Monthly Payroll Batch — 2,480 Employees
                                  </p>
                                  <p className="mt-0.5 text-[9px] text-muted-foreground">
                                    Net Pay: 14,820,400 ETB · Tax &amp; pension
                                    calculated
                                  </p>
                                </div>
                                <Button
                                  type="button"
                                  size="sm"
                                  className="h-7 px-2.5 text-[10px]"
                                  variant={
                                    payrollVerified ? "secondary" : "default"
                                  }
                                  onClick={() =>
                                    setPayrollVerified((prev) => !prev)
                                  }
                                >
                                  {payrollVerified
                                    ? "Bank File Ready ✓"
                                    : "Verify Payroll Batch"}
                                </Button>
                              </div>

                              <div className="grid grid-cols-2 gap-2 text-[9px]">
                                <div className="flex items-center gap-1.5 border border-border bg-card p-2">
                                  <CheckCircle2Icon className="size-3.5 shrink-0 text-primary" />
                                  <span>
                                    Income tax &amp; 11%/7% pension ledgers
                                    synced
                                  </span>
                                </div>
                                <div className="flex items-center gap-1.5 border border-border bg-card p-2">
                                  <CheckCircle2Icon className="size-3.5 shrink-0 text-success" />
                                  <span>
                                    {payrollVerified
                                      ? "Batch PAID · CBE transfer exported"
                                      : "Awaiting batch sign-off"}
                                  </span>
                                </div>
                              </div>
                            </div>
                          ) : null}
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Aluminum Laptop Lower Deck Lip */}
        <div className="mx-auto h-3 w-[104%] -ml-[2%] border-t border-slate-500/40 bg-gradient-to-b from-slate-300 via-slate-400 to-slate-500 shadow-lg dark:from-slate-600 dark:via-slate-700 dark:to-slate-800">
          <div className="mx-auto h-1.5 w-16 bg-slate-500/70" />
        </div>
      </motion.div>

      {/* ================================================================= */}
      {/* 2. LEFT-FOREGROUND TABLET: cs_hrm_client Collapsed Rail + Views   */}
      {/* ================================================================= */}
      <motion.div
        aria-hidden="true"
        initial={
          shouldReduceMotion ? false : { opacity: 0, x: -34, y: 28, rotate: -3 }
        }
        animate={{ opacity: 1, x: 0, y: 0, rotate: -1.5 }}
        whileHover={shouldReduceMotion ? undefined : { y: -6, rotate: 0 }}
        transition={{ duration: 0.65, delay: 0.22, ease: EASE_ORGANIC }}
        style={
          shouldReduceMotion
            ? undefined
            : {
                x: tabletX,
                y: tabletY,
                transformPerspective: 1100,
                rotateY: 8,
              }
        }
        className="relative z-20 mt-4 hidden sm:mt-0 sm:block sm:absolute sm:bottom-0 sm:left-0 sm:w-[43%] lg:w-[42%]"
      >
        <div className="relative flex items-end">
          <div className="-mr-2 mb-3 h-28 w-4 -skew-x-12 bg-slate-900/90 shadow-md" />

          <div className="w-full border-[5px] border-slate-900 bg-slate-900 shadow-[0_24px_50px_-10px_rgba(6,19,34,0.75)]">
            <div className="overflow-hidden bg-surface-container-low text-foreground">
              {/* Crisp white header mirroring cs_hrm_client tablet viewport */}
              <div className="flex items-center justify-between border-b border-border bg-card px-2 py-1.5 text-[9px]">
                <span className="font-bold text-foreground">
                  GCode HRIMS · Tablet
                </span>
                <span className="bg-secondary px-1 py-0.5 text-[8px] font-bold text-brand-gold-foreground">
                  {currentTab.shortLabel}
                </span>
              </div>

              <div className="flex">
                {/* Collapsed icon rail matching Sidebar state="collapsed" in cs_hrm_client */}
                <div className="flex flex-col items-center gap-1.5 border-r border-border bg-card px-1.5 py-2">
                  <span className="bg-primary p-1 text-primary-foreground">
                    <LayoutDashboardIcon className="size-2.5" />
                  </span>
                  <UsersIcon className="size-2.5 text-muted-foreground" />
                  <InboxIcon className="size-2.5 text-muted-foreground" />
                  <CalendarCheckIcon className="size-2.5 text-muted-foreground" />
                  <BanknoteIcon className="size-2.5 text-muted-foreground" />
                </div>

                {/* Synced Data Table & Approval Snapshot */}
                <div className="flex-1 space-y-1.5 p-2 text-[8.5px]">
                  <div className="flex items-center justify-between border border-border bg-card px-2 py-1">
                    <span className="font-semibold text-foreground">
                      Bureau Queue · {localeLabel}
                    </span>
                    <span
                      className={cn(
                        "font-bold",
                        leaveApproved ? "text-success" : "text-primary",
                      )}
                    >
                      {leaveApproved ? "0 Pending" : "1 Pending"}
                    </span>
                  </div>

                  <div className="border border-border bg-card">
                    <div className="flex items-center justify-between border-b border-border bg-surface-container-low px-2 py-1 font-semibold text-muted-foreground">
                      <span>Employee</span>
                      <span>Status</span>
                    </div>
                    <div className="flex items-center justify-between border-b border-border px-2 py-1">
                      <span className="font-medium">Dawit B. (Leave)</span>
                      <span
                        className={cn(
                          "font-semibold",
                          leaveApproved ? "text-success" : "text-primary",
                        )}
                      >
                        {leaveApproved ? "Approved" : "In Review"}
                      </span>
                    </div>
                    <div className="flex items-center justify-between px-2 py-1">
                      <span className="font-medium">Tigist M. (Payroll)</span>
                      <span className="font-semibold text-success">
                        {payrollVerified ? "Paid ✓" : "Calculated"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-1.5 ml-10 h-1.5 w-[55%] bg-gradient-to-r from-slate-800 via-slate-600 to-slate-900 shadow-md" />
      </motion.div>

      {/* ================================================================= */}
      {/* 3. RIGHT-FOREGROUND SMARTPHONE: GCode HRIMS Mobile Self-Service   */}
      {/* ================================================================= */}
      <motion.div
        aria-hidden="true"
        initial={shouldReduceMotion ? false : { opacity: 0, x: 32, y: 36 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        whileHover={shouldReduceMotion ? undefined : { y: -8, scale: 1.02 }}
        transition={{ duration: 0.65, delay: 0.34, ease: EASE_ORGANIC }}
        style={shouldReduceMotion ? undefined : { x: phoneX, y: phoneY }}
        className="relative z-30 mx-auto mt-5 w-[64%] sm:mx-0 sm:mt-0 sm:absolute sm:right-0 sm:bottom-0 sm:w-[25%]"
      >
        <motion.div
          animate={shouldReduceMotion ? undefined : { y: [0, -5, 0] }}
          transition={
            shouldReduceMotion
              ? undefined
              : {
                  duration: 5.2,
                  repeat: Number.POSITIVE_INFINITY,
                  repeatType: "mirror",
                  ease: "easeInOut",
                }
          }
          className="border-[5px] border-slate-950 bg-slate-950 shadow-[0_28px_60px_-10px_rgba(6,19,34,0.85)]"
        >
          <div className="mx-auto mb-0.5 flex h-2 w-10 items-center justify-center bg-slate-950">
            <span className="h-0.5 w-5 bg-slate-700" />
          </div>

          <div className="overflow-hidden bg-surface-container-low text-foreground">
            {/* Mobile MainHeader mirroring SidebarTrigger + Logo + HeaderUser */}
            <div className="flex items-center justify-between border-b border-border bg-card px-2 py-1.5">
              <div className="flex items-center gap-1.5">
                <MenuIcon className="size-3 text-muted-foreground" />
                <span className="flex shrink-0 items-center bg-white px-0.5">
                  <Image
                    src="/logo.png"
                    alt="GCode Technologies"
                    width={32}
                    height={10}
                    className="h-2.5 w-auto object-contain"
                  />
                </span>
                <span className="text-[10px] font-bold text-foreground">
                  GCode Mobile
                </span>
              </div>
              <span className="flex size-4 items-center justify-center rounded-full bg-primary text-[7px] font-bold text-primary-foreground">
                ST
              </span>
            </div>

            <div className="space-y-2 p-2 text-[9px]">
              {/* Live Biometric Gate Check */}
              <div className="border border-border bg-card p-2">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-bold text-foreground">
                      Biometric Checked In
                    </p>
                    <p className="text-[8px] text-muted-foreground">
                      {shiftMode === "day"
                        ? "08:12 AM · HQ Gate 2"
                        : "02:05 PM · Gate 4"}
                    </p>
                  </div>
                  <ClockIcon className="size-3.5 text-success" />
                </div>
              </div>

              {/* Leave Balance Counters (Synced to interactive approval) */}
              <div>
                <p className="mb-1 text-[8px] font-bold uppercase tracking-wider text-muted-foreground">
                  Leave &amp; Request Desk
                </p>
                <div className="grid grid-cols-3 gap-1 text-center">
                  <div className="bg-primary px-1 py-1.5 text-primary-foreground">
                    <p className="text-[11px] font-bold tabular-nums leading-none">
                      {leaveApproved ? "10" : "20"}
                    </p>
                    <p className="mt-0.5 text-[7px] uppercase opacity-90">
                      Annual
                    </p>
                  </div>
                  <div className="bg-secondary px-1 py-1.5 text-brand-gold-foreground">
                    <p className="text-[11px] font-bold tabular-nums leading-none">
                      6
                    </p>
                    <p className="mt-0.5 text-[7px] font-semibold uppercase">
                      Medical
                    </p>
                  </div>
                  <div className="border border-border bg-card px-1 py-1.5">
                    <p className="text-[11px] font-bold tabular-nums leading-none text-foreground">
                      {leaveApproved ? "0" : "1"}
                    </p>
                    <p className="mt-0.5 text-[7px] uppercase text-muted-foreground">
                      Pending
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick Self-Service Desks */}
              <div className="space-y-1">
                <div className="flex items-center justify-between border border-border bg-card px-2 py-1">
                  <span className="flex items-center gap-1 font-semibold text-foreground">
                    <CalendarCheckIcon className="size-2.5 text-primary" />
                    Request Desk
                  </span>
                  <span className="text-[8px] font-bold text-primary">
                    {leaveApproved ? "Synced ✓" : "Open"}
                  </span>
                </div>
                <div className="flex items-center justify-between border border-border bg-card px-2 py-1">
                  <span className="flex items-center gap-1 font-semibold text-foreground">
                    <FileTextIcon className="size-2.5 text-primary" />
                    ETB Payslip
                  </span>
                  <span className="text-[8px] font-bold text-success">
                    {payrollVerified ? "Paid ✓" : "Ready"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
