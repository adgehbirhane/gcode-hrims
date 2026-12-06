import {
  AwardIcon,
  BriefcaseIcon,
  CalendarCheckIcon,
  CheckCircle2Icon,
  ClipboardCheckIcon,
  FileCheckIcon,
  GlobeIcon,
  IdCardIcon,
  LandmarkIcon,
  LockIcon,
  type LucideIcon,
  NetworkIcon,
  ScanFaceIcon,
  ShieldCheckIcon,
  UsersIcon,
} from "lucide-react";

import type { IconName } from "@/types/hrims";

const ICON_MAP: Record<IconName, LucideIcon> = {
  Award: AwardIcon,
  Briefcase: BriefcaseIcon,
  CalendarCheck: CalendarCheckIcon,
  CheckCircle2: CheckCircle2Icon,
  ClipboardCheck: ClipboardCheckIcon,
  FileCheck: FileCheckIcon,
  Globe: GlobeIcon,
  IdCard: IdCardIcon,
  Landmark: LandmarkIcon,
  Lock: LockIcon,
  Network: NetworkIcon,
  ScanFace: ScanFaceIcon,
  ShieldCheck: ShieldCheckIcon,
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
