import {
  AwardIcon,
  BarChart3Icon,
  BriefcaseIcon,
  Building2Icon,
  CalendarCheckIcon,
  CheckCircle2Icon,
  ClipboardCheckIcon,
  ClockIcon,
  FileCheckIcon,
  GlobeIcon,
  GraduationCapIcon,
  IdCardIcon,
  LandmarkIcon,
  LayersIcon,
  LayoutDashboardIcon,
  LockIcon,
  type LucideIcon,
  MapPinnedIcon,
  NetworkIcon,
  ScanFaceIcon,
  ShieldCheckIcon,
  SparklesIcon,
  TrendingUpIcon,
  UsersIcon,
} from "lucide-react";

import type { IconName } from "@/types/hrims";

const ICON_MAP: Record<IconName, LucideIcon> = {
  Award: AwardIcon,
  BarChart3: BarChart3Icon,
  Briefcase: BriefcaseIcon,
  Building2: Building2Icon,
  CalendarCheck: CalendarCheckIcon,
  CheckCircle2: CheckCircle2Icon,
  ClipboardCheck: ClipboardCheckIcon,
  Clock: ClockIcon,
  FileCheck: FileCheckIcon,
  Globe: GlobeIcon,
  GraduationCap: GraduationCapIcon,
  IdCard: IdCardIcon,
  Landmark: LandmarkIcon,
  Layers: LayersIcon,
  LayoutDashboard: LayoutDashboardIcon,
  Lock: LockIcon,
  MapPinned: MapPinnedIcon,
  Network: NetworkIcon,
  ScanFace: ScanFaceIcon,
  ShieldCheck: ShieldCheckIcon,
  Sparkles: SparklesIcon,
  TrendingUp: TrendingUpIcon,
  Users: UsersIcon,
};

interface ModuleIconProps {
  name: IconName;
  className?: string;
}

export function ModuleIcon({ name, className }: ModuleIconProps) {
  const Icon = ICON_MAP[name];
  return <Icon className={className} aria-hidden="true" />;
}
