import {
  ArchiveIcon,
  ArrowLeftRightIcon,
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

import type { LifecycleIconName } from "@/types/hrims";

export const LIFECYCLE_ICON_MAP: Record<LifecycleIconName, LucideIcon> = {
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
