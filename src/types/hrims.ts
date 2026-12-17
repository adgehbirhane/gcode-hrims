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

export interface CapabilityItem {
  id: string;
  title: string;
  description: string;
  iconName: IconName;
}

export interface RoiMetricCard {
  id: string;
  highlight: string;
  description: string;
  category: string;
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
  image: string;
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
  coverImage: string;
  coverAlt: string;
  publishedAt: string;
  readTime: string;
  author: string;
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

export interface LifecycleStageFeature {
  title: string;
  description: string;
}

export interface LifecycleStageScreenshot {
  src: string;
  title: string;
}

export interface LifecycleStageDetails {
  overview: string;
  workflowSteps: string[];
  capabilities: LifecycleStageFeature[];
  governanceRules: string[];
  rolesAndApprovals: string[];
  outputsAndReports: string[];
}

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

export interface CustomerTestimonial {
  id: string;
  name: string;
  category: string;
  logoSrc: string;
  logoAlt: string;
  websiteUrl: string;
  websiteLabel: string;
  quote: string;
  attribution: string;
  impactMetric: string;
  summary: string;
}
