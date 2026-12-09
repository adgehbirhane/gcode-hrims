export type IconName =
  | "Award"
  | "Briefcase"
  | "CalendarCheck"
  | "CheckCircle2"
  | "ClipboardCheck"
  | "FileCheck"
  | "Globe"
  | "IdCard"
  | "Landmark"
  | "Lock"
  | "Network"
  | "ScanFace"
  | "ShieldCheck"
  | "Users";

export interface NavLinkItem {
  label: string;
  href: string;
  description?: string;
}

export interface MegaMenuColumn {
  heading: string;
  items: NavLinkItem[];
}

export interface TopNavItem {
  id: string;
  label: string;
  href?: string;
  columns?: MegaMenuColumn[];
}

export interface StackSubFeature {
  id: string;
  title: string;
  description: string;
  previewBadge: string;
  previewMetric: string;
  imageSrc?: string;
  imageAlt?: string;
}

export interface PlatformStackPillar {
  id: string;
  title: string;
  summary: string;
  iconName: IconName;
  imageSrc: string;
  imageAlt: string;
  subFeatures: StackSubFeature[];
}

export interface RoiMetricCard {
  id: string;
  highlight: string;
  description: string;
  category: string;
  iconName: IconName;
}

export interface EcosystemNode {
  id: string;
  title: string;
  subtitle: string;
  iconName: IconName;
}

export interface RoleVoiceCard {
  id: string;
  role: string;
  department: string;
  quote: string;
  outcome: string;
  iconName: IconName;
}

export interface CompanyPillar {
  id: string;
  title: string;
  description: string;
  iconName: IconName;
}

export interface ImplementationPhase {
  phase: string;
  title: string;
  description: string;
}

export interface PricingFeatureGroup {
  category: string;
  items: { title: string; detail: string }[];
}

export interface PricingTier {
  id: string;
  name: string;
  scopeLabel: string;
  tagline: string;
  includesHeader: string;
  recommended?: boolean;
  ctaLabel: string;
  features: string[];
  groups: PricingFeatureGroup[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  bullets?: string[];
}

export interface BlogArticleSection {
  heading: string;
  paragraphs: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category:
    | "HR Operations"
    | "Biometrics & Time"
    | "Payroll & Compliance"
    | "Governance";
  publishedAt: string;
  readTime: string;
  author: string;
  imageSrc: string;
  imageAlt: string;
  highlights: string[];
  sections: BlogArticleSection[];
}

export type LifecycleIconName =
  | "UserPlus"
  | "IdCard"
  | "ScanFace"
  | "CalendarCheck"
  | "TrendingUp"
  | "ArrowLeftRight"
  | "UsersRound"
  | "Banknote"
  | "MessageSquareWarning"
  | "Scale"
  | "Wallet"
  | "ClipboardCheck"
  | "DoorOpen"
  | "Archive";

export interface LifecycleStage {
  step: number;
  id: string;
  title: string;
  phase:
    | "Talent Acquisition & Setup"
    | "Workforce Operations"
    | "Payroll, Care & Compliance"
    | "Exit & Closure";
  summary: string;
  iconName: LifecycleIconName;
  items: string[];
  analyticsFocus: string;
}
