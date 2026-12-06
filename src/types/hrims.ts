export type IconName =
  | "Award"
  | "BarChart3"
  | "Briefcase"
  | "Building2"
  | "CalendarCheck"
  | "CheckCircle2"
  | "ClipboardCheck"
  | "Clock"
  | "FileCheck"
  | "Globe"
  | "GraduationCap"
  | "IdCard"
  | "Landmark"
  | "Layers"
  | "LayoutDashboard"
  | "Lock"
  | "MapPinned"
  | "Network"
  | "ScanFace"
  | "ShieldCheck"
  | "Sparkles"
  | "TrendingUp"
  | "Users";

export interface NavLinkItem {
  label: string;
  href: string;
  description?: string;
  badge?: string;
  icon?: IconName;
}

export interface MegaMenuColumn {
  heading: string;
  description?: string;
  href?: string;
  icon?: IconName;
  items: NavLinkItem[];
}

export interface TopNavItem {
  id: string;
  label: string;
  href?: string;
  layout?: "mega" | "compact";
  leftTitle?: string;
  leftItems?: NavLinkItem[];
  subSectionLabel?: string;
  columns?: MegaMenuColumn[];
}

export interface AnnouncementCard {
  id: string;
  badge: string;
  title: string;
  description: string;
  href: string;
  ctaLabel: string;
  imageSrc: string;
  imageAlt: string;
}

export interface StackSubFeature {
  id: string;
  title: string;
  navNote?: string;
  description: string;
  previewBadge: string;
  previewMetric: string;
}

export interface PlatformStackPillar {
  id: string;
  title: string;
  shortDescription?: string;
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
